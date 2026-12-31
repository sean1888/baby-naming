import { QUICK_SURNAMES, lookupSurname } from '../data/surnames.js';
import { CURATED_NAMES, STYLE_META } from '../data/names.js';
import { evaluateName, buildCustomEntry, renderToneSvg } from './evaluator.js';
import { calcBazi, getConstellation } from './metaphysics.js';

const STORAGE_KEY = 'chujian_baby_naming_state_v2';

const defaultState = {
  surname: '杜',
  birthDate: '2026-12-31',
  shichen: -1,
  style: 'all',
  tabooChars: '',
  generationChar: '',
  wuxing: 'all',
  avoidPopular: true,
  preferTone: false,
  keyword: '',
  activeView: 'explore',
  orderSeed: 0,
  shortlist: {},
  compareIds: []
};

let state = loadState();
let activeDrawerEntryId = null;
let toastTimer = null;

// ==================== 状态持久化与微信 URL 协同分享 ====================
function loadState() {
  let saved = {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) saved = JSON.parse(raw);
  } catch {
    saved = {};
  }
  const merged = { ...defaultState, ...saved, shortlist: { ...(saved.shortlist || {}) }, compareIds: [] };

  if (window.location.hash && window.location.hash.startsWith('#share=')) {
    try {
      const encoded = window.location.hash.slice(7);
      const jsonStr = decodeURIComponent(escape(atob(encoded)));
      const shared = JSON.parse(jsonStr);
      if (shared && typeof shared === 'object') {
        if (shared.surname) merged.surname = shared.surname;
        if (shared.birthDate) merged.birthDate = shared.birthDate;
        if (typeof shared.shichen === 'number') merged.shichen = shared.shichen;
        if (typeof shared.tabooChars === 'string') merged.tabooChars = shared.tabooChars;
        if (typeof shared.generationChar === 'string') merged.generationChar = shared.generationChar;
        if (Array.isArray(shared.items)) {
          for (const item of shared.items) {
            if (item && item.id && item.givenName) {
              merged.shortlist[item.id] = {
                id: item.id,
                givenName: item.givenName,
                isCustom: Boolean(item.isCustom),
                vote: item.vote || 'both',
                note: item.note || ''
              };
            }
          }
          merged.activeView = 'shortlist';
          merged._importedFromShare = shared.items.length;
        }
      }
    } catch {
      // 忽略无效 hash
    }
  }
  return merged;
}

function saveState() {
  try {
    const toSave = {
      surname: state.surname,
      birthDate: state.birthDate,
      shichen: state.shichen,
      style: state.style,
      tabooChars: state.tabooChars,
      generationChar: state.generationChar,
      wuxing: state.wuxing,
      avoidPopular: state.avoidPopular,
      preferTone: state.preferTone,
      shortlist: state.shortlist
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch {
    // 忽略隐私模式限制
  }
}

function buildShareUrl() {
  const items = Object.values(state.shortlist).map(item => ({
    id: item.id,
    givenName: item.givenName,
    isCustom: item.isCustom,
    vote: item.vote,
    note: item.note
  }));
  const payload = {
    surname: state.surname,
    birthDate: state.birthDate,
    shichen: state.shichen,
    tabooChars: state.tabooChars,
    generationChar: state.generationChar,
    items
  };
  const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
  const baseUrl = window.location.href.split('#')[0];
  return `${baseUrl}#share=${encoded}`;
}

function getEvalOptions() {
  return {
    tabooChars: state.tabooChars,
    generationChar: state.generationChar,
    birthDate: state.birthDate,
    shichen: Number(state.shichen)
  };
}

// ==================== 语音朗读试听 (Web Speech API) ====================
function speakName(fullName, btnEl) {
  if (!('speechSynthesis' in window)) {
    showToast(`当前浏览器不支持语音合成，请直接朗读「${fullName}」或点击右上角在系统浏览器打开试听。`);
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(fullName);
    utter.lang = 'zh-CN';
    utter.rate = 0.86;
    utter.pitch = 1.02;

    if (btnEl) btnEl.classList.add('is-speaking');
    utter.onend = () => {
      if (btnEl) btnEl.classList.remove('is-speaking');
    };
    utter.onerror = () => {
      if (btnEl) btnEl.classList.remove('is-speaking');
      showToast(`已触发朗读「${fullName}」（如微信内静音，建议在系统浏览器打开试听）`);
    };
    window.speechSynthesis.speak(utter);
  } catch {
    showToast(`请大声试读「${fullName}」，感受普通话与方言的顺口度。`);
  }
}

// ==================== 工具函数 ====================
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 2800);
}

async function copyToClipboard(text, successMsg) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
      return;
    }
  } catch {
    // fallback below
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(successMsg);
  } catch {
    showToast('复制失败，请手动长按选中复制。');
  }
  document.body.removeChild(ta);
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function highlightCharsInText(text, chars) {
  let safe = escapeHtml(text);
  const uniqueChars = [...new Set(chars.map(c => c.char))];
  for (const ch of uniqueChars) {
    if (!ch) continue;
    safe = safe.split(ch).join(`<mark class="poem-hl">${ch}</mark>`);
  }
  return safe;
}

function getEntryById(id, fallbackGivenName) {
  const curated = CURATED_NAMES.find(n => n.id === id);
  if (curated) return curated;
  if (fallbackGivenName) return buildCustomEntry(fallbackGivenName);
  if (id && id.startsWith('custom_')) return buildCustomEntry(id.slice(7));
  return null;
}

// ==================== 筛选与排序逻辑 ====================
function getFilteredNames() {
  const kw = (state.keyword || '').trim().toLowerCase();
  const genChar = (state.generationChar || '').trim().slice(0, 1);
  const evalOpts = getEvalOptions();

  let list = CURATED_NAMES.map(entry => ({
    entry,
    evalRes: evaluateName(state.surname, entry, evalOpts)
  }));

  if (state.style !== 'all') {
    list = list.filter(x => x.entry.style === state.style);
  }
  if (state.avoidPopular) {
    list = list.filter(x => !x.entry.isPopular && x.evalRes.hitPopularChars.length === 0);
  }
  if (state.tabooChars.trim()) {
    list = list.filter(x => x.evalRes.exactTabooHits.length === 0 && x.evalRes.homophoneTabooHits.length === 0);
  }
  if (genChar) {
    list = list.filter(x => x.entry.givenName.includes(genChar));
  }
  if (state.wuxing !== 'all') {
    list = list.filter(x => x.evalRes.wuxingList.includes(state.wuxing));
  }
  if (kw) {
    list = list.filter(x => {
      const hay = `${x.evalRes.fullName} ${x.entry.givenName} ${x.entry.sourceTitle} ${x.entry.sourceQuote} ${x.entry.interpretation} ${x.entry.nicknames.join(' ')}`.toLowerCase();
      return hay.includes(kw);
    });
  }

  if (state.orderSeed > 0) {
    list = list
      .map((item, idx) => ({
        item,
        rank: ((idx + 1) * 2654435761 + state.orderSeed * 97) % 1000
      }))
      .sort((a, b) => a.rank - b.rank)
      .map(x => x.item);
  } else {
    // 默认按综合评分由高到低轻度排序，方便优中选优
    list.sort((a, b) => b.evalRes.overallScore - a.evalRes.overallScore);
  }

  if (state.preferTone) {
    const scoreMap = { good: 0, neutral: 1, warn: 2 };
    list.sort((a, b) => scoreMap[a.evalRes.toneStatus] - scoreMap[b.evalRes.toneStatus]);
  }

  return list;
}

// ==================== 渲染：探索画廊 ====================
function renderExplore() {
  const surnameInfo = lookupSurname(state.surname);
  const metaEl = document.getElementById('surnameMeta');
  if (metaEl) {
    const toneName = ['', '阴平', '阳平', '上声', '去声'][surnameInfo.tone] || '自定义';
    metaEl.textContent = surnameInfo.known
      ? `${surnameInfo.pinyin} · ${toneName} · ${surnameInfo.strokes}画`
      : `自定义姓氏 · 约 ${surnameInfo.strokes} 画`;
  }

  const customSurnameEl = document.getElementById('customSurnameDisplay');
  if (customSurnameEl) customSurnameEl.textContent = surnameInfo.char;

  const hasAdvanced = Boolean(
    state.tabooChars.trim() ||
    state.generationChar.trim() ||
    state.wuxing !== 'all' ||
    !state.avoidPopular ||
    state.preferTone
  );
  const dot = document.getElementById('activeFilterDot');
  if (dot) dot.hidden = !hasAdvanced;

  document.querySelectorAll('.quick-surname-btn').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.surname === surnameInfo.char);
  });

  const filtered = getFilteredNames();
  const grid = document.getElementById('namesGrid');
  const empty = document.getElementById('exploreEmpty');
  const summary = document.getElementById('resultsSummary');

  const styleLabel = STYLE_META[state.style]?.label || '全部风格';
  const bazi = calcBazi(state.birthDate, Number(state.shichen));
  const star = getConstellation(state.birthDate);
  const birthSummary = bazi ? `${bazi.yearPillar}${bazi.zodiac}年 · ${star.name}` : '未设生辰';
  summary.textContent = `当前「${surnameInfo.char}」姓 · ${birthSummary} · ${styleLabel}共 ${filtered.length} 个精选方案`;

  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  grid.innerHTML = filtered.map(({ entry, evalRes }) => {
    const isSaved = Boolean(state.shortlist[entry.id]);
    const toneClass = evalRes.toneStatus === 'good' ? 'meta-status-good' : evalRes.toneStatus === 'warn' ? 'meta-status-warn' : '';
    const rarityClass = evalRes.rarityStatus === 'warn' ? 'meta-status-warn' : 'meta-status-good';
    return `
      <article class="name-card" data-id="${escapeHtml(entry.id)}">
        <div>
          <div class="card-top">
            <div class="name-identity">
              <div class="full-name-row">
                <h3 class="full-name">${escapeHtml(evalRes.fullName)}</h3>
                <span class="card-score-num">${evalRes.overallScore}分</span>
              </div>
              <p class="pinyin-line">${escapeHtml(evalRes.allPinyin)} · ${escapeHtml(evalRes.pingze)}</p>
            </div>
            <div class="card-controls">
              <button
                type="button"
                class="icon-action-btn js-speak-btn"
                data-fullname="${escapeHtml(evalRes.fullName)}"
                title="语音试听朗读"
                aria-label="试听 ${escapeHtml(evalRes.fullName)}"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                </svg>
              </button>
              <button
                type="button"
                class="seal-fav-btn js-fav-btn ${isSaved ? 'is-saved' : ''}"
                data-id="${escapeHtml(entry.id)}"
                data-given="${escapeHtml(entry.givenName)}"
                title="${isSaved ? '移出心动清单' : '加入心动清单'}"
                aria-pressed="${isSaved}"
              >${isSaved ? '定' : '选'}</button>
            </div>
          </div>

          <blockquote class="card-quote" style="margin-top: 14px;">
            「${highlightCharsInText(entry.sourceQuote, entry.chars)}」
            <span class="card-quote-source">${escapeHtml(entry.sourceTitle)}</span>
          </blockquote>

          <p class="card-meaning" style="margin-top: 12px;">${escapeHtml(entry.interpretation)}</p>
        </div>

        <div>
          <div class="card-meta-line">
            <span class="${toneClass}">音律：${escapeHtml(evalRes.toneScore)}</span>
            <span>${evalRes.zhouyi.symbol}${escapeHtml(evalRes.zhouyi.name)}</span>
            <span class="${rarityClass}">${escapeHtml(evalRes.rarityLabel)}</span>
          </div>
          <div class="card-footer" style="margin-top: 10px;">
            <span class="nickname-text">小名：${escapeHtml(entry.nicknames.join(' / '))}</span>
            <button type="button" class="detail-trigger js-detail-btn" data-id="${escapeHtml(entry.id)}">米字格与依据详情 →</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// ==================== 渲染：米字格 + 六维进度条 + 真实依据完整详卡 ====================
function buildReportHtml(entry, evalRes) {
  const isSaved = Boolean(state.shortlist[entry.id]);
  const surnameInfo = evalRes.surname;

  // 1. 米字格逐字拆解（姓 + 名）
  const miChars = [
    { char: surnameInfo.char, strokes: surnameInfo.strokes, wuxing: surnameInfo.wuxing, pinyin: surnameInfo.pinyin },
    ...entry.chars.map(c => ({ char: c.char, strokes: c.strokes, wuxing: c.wuxing, pinyin: c.pinyin }))
  ];

  const miGridHtml = miChars.map(c => `
    <div class="mi-char-unit">
      <div class="mi-box"><span class="mi-glyph">${escapeHtml(c.char)}</span></div>
      <div class="mi-props">
        <span><b>笔画：</b>${c.strokes}画</span>
        <span><b>五行：</b>${escapeHtml(c.wuxing)}</span>
        <span><b>拼音：</b>${escapeHtml(c.pinyin)}</span>
      </div>
    </div>
  `).join('');

  // 2. 六维进度条网格
  const sixBarsHtml = evalRes.sixMetrics.map(m => `
    <div class="metric-row">
      <span class="metric-label">${escapeHtml(m.label)}</span>
      <div class="metric-track" aria-hidden="true">
        <div class="metric-fill" style="width: ${m.score}%; background-color: ${m.color};"></div>
      </div>
      <span class="metric-score">${m.score}分</span>
    </div>
  `).join('');

  // 3. 字义分析（逐字）
  const meaningLinesHtml = entry.chars.map(c => `
    <p class="poem-item"><b>${escapeHtml(c.char)}：</b>${escapeHtml(c.meaning)}（${escapeHtml(c.pinyin)}，${c.strokes}画，五行属${escapeHtml(c.wuxing)}）。</p>
  `).join('');

  // 4. 意蕴内涵（真实古诗词出处 + 关键字朱砂高亮）
  const poemsHtml = evalRes.poems.map(p => `
    <p class="poem-item">来自 ${escapeHtml(p.source)}：「${highlightCharsInText(p.quote, entry.chars)}」</p>
  `).join('');

  // 5. 五格数理明细表
  const wugeRowsHtml = evalRes.wuge.grids.map(g => `
    <tr>
      <th>${g.name}（${g.num}）</th>
      <td>${g.formula} = ${g.num}</td>
      <td><b>${g.level}</b></td>
      <td>${escapeHtml(g.desc)}</td>
    </tr>
  `).join('');

  // 6. 六维真实依据明细
  const basisItemsHtml = evalRes.sixMetrics.map(m => {
    let extra = '';
    if (m.key === 'wuge') {
      extra = `
        <table class="wuge-mini-table">
          <tbody>${wugeRowsHtml}</tbody>
        </table>
      `;
    } else if (m.key === 'zhouyi') {
      extra = `<p class="basis-item-summary" style="margin-top: 4px;">卦辞原文：「${escapeHtml(evalRes.zhouyi.quote)}」</p>`;
    }
    return `
      <div class="basis-item">
        <div class="basis-item-head">
          <span class="basis-item-title">${escapeHtml(m.label)}</span>
          <span class="basis-item-score">${m.score}分</span>
        </div>
        <p class="basis-item-summary">${escapeHtml(m.summary)}</p>
        <p class="basis-item-source">计算依据：${escapeHtml(m.basis)}</p>
        ${extra}
      </div>
    `;
  }).join('');

  const homophoneWarnHtml = evalRes.homophoneWarnings.length > 0
    ? `<ul class="warn-list">${evalRes.homophoneWarnings.map(w => `<li>${escapeHtml(w)}</li>`).join('')}</ul>`
    : '';

  return `
    <!-- 顶部：米字格拆解 + 右上角综合评分 -->
    <div class="mi-header-row">
      <div class="mi-chars-strip">${miGridHtml}</div>
      <div class="overall-score-badge" aria-label="综合评分 ${evalRes.overallScore} 分">
        <span class="overall-score-label">综合<br>评分</span>
        <span class="overall-score-val">${evalRes.overallScore}<span class="overall-score-unit">分</span></span>
      </div>
    </div>

    <div class="report-toolbar">
      <span style="font-size: var(--text-sm); color: var(--ink-muted);">
        ${escapeHtml(evalRes.allPinyin)} · ${escapeHtml(evalRes.toneLabels)} · 共 ${evalRes.totalStrokes} 画
      </span>
      <div class="report-hero-actions">
        <button type="button" class="ghost-btn js-speak-btn" data-fullname="${escapeHtml(evalRes.fullName)}">朗读试听</button>
        <button
          type="button"
          class="primary-btn js-fav-btn"
          data-id="${escapeHtml(entry.id)}"
          data-given="${escapeHtml(entry.givenName)}"
          data-custom="${entry.style === 'custom' ? '1' : '0'}"
        >${isSaved ? '已在心动清单' : '加入心动清单'}</button>
      </div>
    </div>

    <!-- 六维进度条打分 -->
    <div class="metrics-six-grid">${sixBarsHtml}</div>

    <!-- 用字分析 / 字义分析 / 意蕴内涵 -->
    <div class="report-block">
      <div class="report-block-head">
        <h4 class="report-block-title">用字分析与字义解析</h4>
        <span class="report-status is-neutral">用字：${escapeHtml(entry.chars.map(c => c.char).join(' '))}</span>
      </div>
      ${meaningLinesHtml}
      <p class="poem-item" style="margin-top: 8px;"><b>整体寓意：</b>${escapeHtml(entry.interpretation)}</p>
    </div>

    <div class="report-block">
      <div class="report-block-head">
        <h4 class="report-block-title">意蕴内涵与真实古诗词出处</h4>
        <span class="report-status is-good">真实典籍可查</span>
      </div>
      ${poemsHtml}
    </div>

    <!-- 各项评分计算依据（完全透明可核验） -->
    <div class="report-block">
      <div class="report-block-head">
        <h4 class="report-block-title">六维评分依据明细</h4>
        <span class="report-status is-good">公式与典籍透明可查</span>
      </div>
      <div class="basis-grid">${basisItemsHtml}</div>
    </div>

    <!-- 现代实用核验：音律谐音、重名率、家庭对齐、成长适配与小名 -->
    <div class="report-block">
      <div class="report-block-head">
        <h4 class="report-block-title">现代实用自查（谐音 / 重名 / 避讳 / 小名）</h4>
        <span class="report-status is-${evalRes.rarityStatus}">${escapeHtml(evalRes.rarityLabel)}</span>
      </div>
      <div class="tone-visual-row">
        ${renderToneSvg(evalRes.tones)}
        <p style="color: var(--ink-secondary); font-size: var(--text-sm);">${escapeHtml(entry.homophoneNote)}</p>
      </div>
      ${homophoneWarnHtml}
      <p class="poem-item"><b>家庭对齐：</b>${escapeHtml(evalRes.familySummary)}</p>
      <p class="poem-item"><b>推荐小名（乳名）：</b>${escapeHtml(entry.nicknames.join('、'))}</p>
      <div class="stage-list">
        ${evalRes.lifeStages.map(s => `<span><b>${s.stage}：</b>${escapeHtml(s.sample)}</span>`).join('')}
      </div>
    </div>
  `;
}

function openDetailDrawer(entryId, customGivenName) {
  const entry = getEntryById(entryId, customGivenName);
  if (!entry) return;
  activeDrawerEntryId = entry.id;
  const evalRes = evaluateName(state.surname, entry, getEvalOptions());
  document.getElementById('drawerTitle').textContent = `${evalRes.fullName} · 起名分析与依据`;
  document.getElementById('drawerBody').innerHTML = buildReportHtml(entry, evalRes);
  document.getElementById('drawerBackdrop').hidden = false;
  document.getElementById('detailDrawer').hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeDetailDrawer() {
  activeDrawerEntryId = null;
  document.getElementById('drawerBackdrop').hidden = true;
  document.getElementById('detailDrawer').hidden = true;
  document.body.style.overflow = '';
}

// ==================== 渲染：自由试评 ====================
function runCustomEvaluation(givenNameInput) {
  const clean = (givenNameInput || '').replace(/[^\u4e00-\u9fa5]/g, '').slice(0, 2);
  const container = document.getElementById('customResultContainer');
  if (!clean) {
    showToast('请输入 1 到 2 个中文汉字进行试评');
    return;
  }
  const entry = buildCustomEntry(clean);
  const evalRes = evaluateName(state.surname, entry, getEvalOptions());
  container.innerHTML = buildReportHtml(entry, evalRes);
}

// ==================== 渲染：心动清单 & 横向对比 ====================
function updateShortlistCounts() {
  const count = Object.keys(state.shortlist).length;
  const navCount = document.getElementById('navShortlistCount');
  const mobCount = document.getElementById('mobileShortlistCount');
  if (navCount) navCount.textContent = String(count);
  if (mobCount) mobCount.textContent = String(count);
}

function renderShortlist() {
  updateShortlistCounts();
  const items = Object.values(state.shortlist);
  const grid = document.getElementById('shortlistGrid');
  const empty = document.getElementById('shortlistEmpty');
  const actions = document.getElementById('shortlistActions');

  state.compareIds = state.compareIds.filter(id => Boolean(state.shortlist[id]));
  const compareBtn = document.getElementById('compareBtn');
  if (compareBtn) {
    const cLen = state.compareIds.length;
    compareBtn.disabled = cLen < 2;
    compareBtn.textContent = cLen >= 2 ? `并排对比（已选 ${cLen} 个）` : '并排对比（选 2-4 个）';
  }

  if (items.length === 0) {
    grid.innerHTML = '';
    empty.hidden = false;
    actions.style.display = 'none';
    document.getElementById('comparePanel').hidden = true;
    return;
  }

  empty.hidden = true;
  actions.style.display = 'flex';
  const evalOpts = getEvalOptions();

  grid.innerHTML = items.map(saved => {
    const entry = getEntryById(saved.id, saved.givenName);
    if (!entry) return '';
    const evalRes = evaluateName(state.surname, entry, evalOpts);
    const isChecked = state.compareIds.includes(saved.id);
    const vote = saved.vote || 'both';

    return `
      <article class="shortlist-card ${isChecked ? 'is-selected' : ''}" data-id="${escapeHtml(saved.id)}">
        <div class="shortlist-top">
          <label class="compare-check-label">
            <input
              type="checkbox"
              class="compare-checkbox js-compare-check"
              data-id="${escapeHtml(saved.id)}"
              ${isChecked ? 'checked' : ''}
            />
            <div>
              <div class="full-name-row">
                <h3 class="full-name" style="font-size: 1.45rem;">${escapeHtml(evalRes.fullName)}</h3>
                <span class="card-score-num">${evalRes.overallScore}分</span>
              </div>
              <p class="pinyin-line">${escapeHtml(evalRes.allPinyin)} · ${evalRes.totalStrokes}画 · ${evalRes.zhouyi.symbol}${escapeHtml(evalRes.zhouyi.name)}</p>
            </div>
          </label>

          <div class="card-controls">
            <button type="button" class="icon-action-btn js-speak-btn" data-fullname="${escapeHtml(evalRes.fullName)}" title="朗读试听">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              </svg>
            </button>
            <button type="button" class="text-btn js-detail-btn" data-id="${escapeHtml(saved.id)}" data-given="${escapeHtml(saved.givenName)}">依据详情</button>
            <button type="button" class="text-btn js-remove-shortlist" data-id="${escapeHtml(saved.id)}" style="color: var(--ink-muted);">移除</button>
          </div>
        </div>

        <p style="font-size: var(--text-sm); color: var(--ink-secondary);">${escapeHtml(entry.sourceTitle)} · ${escapeHtml(entry.interpretation)}</p>

        <div class="vote-row">
          <span style="font-size: var(--text-sm); color: var(--ink-muted);">谁的心动：</span>
          <div class="vote-segmented" role="group" aria-label="父母投票标记">
            <button type="button" class="vote-btn js-vote-btn ${vote === 'dad' ? 'is-active' : ''}" data-id="${escapeHtml(saved.id)}" data-vote="dad">爸爸心动</button>
            <button type="button" class="vote-btn js-vote-btn ${vote === 'mom' ? 'is-active' : ''}" data-id="${escapeHtml(saved.id)}" data-vote="mom">妈妈心动</button>
            <button type="button" class="vote-btn js-vote-btn ${vote === 'both' ? 'is-active' : ''}" data-id="${escapeHtml(saved.id)}" data-vote="both">共同心动</button>
          </div>
        </div>

        <div>
          <label class="sr-only" for="note-${escapeHtml(saved.id)}">家人备注</label>
          <textarea
            id="note-${escapeHtml(saved.id)}"
            class="note-input js-note-input"
            data-id="${escapeHtml(saved.id)}"
            placeholder="写下爸爸妈妈或长辈的看法，例如：奶奶说这个顺口、留作前三..."
          >${escapeHtml(saved.note || '')}</textarea>
        </div>
      </article>
    `;
  }).join('');
}

function renderCompareTable() {
  const panel = document.getElementById('comparePanel');
  const wrap = document.getElementById('compareTableWrap');
  const evalOpts = getEvalOptions();
  const targets = state.compareIds
    .map(id => {
      const saved = state.shortlist[id];
      if (!saved) return null;
      const entry = getEntryById(saved.id, saved.givenName);
      if (!entry) return null;
      return { saved, entry, evalRes: evaluateName(state.surname, entry, evalOpts) };
    })
    .filter(Boolean);

  if (targets.length < 2) {
    panel.hidden = true;
    return;
  }

  const voteText = { dad: '爸爸心动', mom: '妈妈心动', both: '共同心动' };

  wrap.innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>
          <th>对比维度</th>
          ${targets.map(t => `<td class="compare-name-cell">${escapeHtml(t.evalRes.fullName)}（${t.evalRes.overallScore}分）</td>`).join('')}
        </tr>
      </thead>
      <tbody>
        <tr>
          <th>拼音与平仄</th>
          ${targets.map(t => `<td>${escapeHtml(t.evalRes.allPinyin)}<br>${escapeHtml(t.evalRes.pingze)}（${escapeHtml(t.evalRes.toneScore)}）</td>`).join('')}
        </tr>
        <tr>
          <th>八字与五行</th>
          ${targets.map(t => `<td>${t.evalRes.sixMetrics[1].score}分 · 名含${escapeHtml(t.evalRes.wuxingList.join('、'))}</td>`).join('')}
        </tr>
        <tr>
          <th>五格与周易</th>
          ${targets.map(t => `<td>五格 ${t.evalRes.wuge.score}分<br>${t.evalRes.zhouyi.symbol} ${escapeHtml(t.evalRes.zhouyi.name)}（${escapeHtml(t.evalRes.zhouyi.level)}）</td>`).join('')}
        </tr>
        <tr>
          <th>生肖与星座</th>
          ${targets.map(t => `<td>属${escapeHtml(t.evalRes.zodiac.zodiac)} ${t.evalRes.zodiac.score}分 · ${escapeHtml(t.evalRes.constellation.name)} ${t.evalRes.constellation.score}分</td>`).join('')}
        </tr>
        <tr>
          <th>重名率</th>
          ${targets.map(t => `<td>${escapeHtml(t.evalRes.rarityLabel)}</td>`).join('')}
        </tr>
        <tr>
          <th>出处与小名</th>
          ${targets.map(t => `<td>${escapeHtml(t.entry.sourceTitle)}<br>小名：${escapeHtml(t.entry.nicknames.join(' / '))}</td>`).join('')}
        </tr>
        <tr>
          <th>投票与备注</th>
          ${targets.map(t => `<td>${voteText[t.saved.vote || 'both']}<br>${escapeHtml(t.saved.note || '暂无备注')}</td>`).join('')}
        </tr>
      </tbody>
    </table>
  `;
  panel.hidden = false;
  panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function toggleShortlist(id, givenName, isCustom = false) {
  if (state.shortlist[id]) {
    delete state.shortlist[id];
    state.compareIds = state.compareIds.filter(x => x !== id);
    showToast(`已从心动清单移除「${state.surname}${givenName}」`);
  } else {
    state.shortlist[id] = {
      id,
      givenName,
      isCustom,
      vote: 'both',
      note: ''
    };
    showToast(`已收藏「${state.surname}${givenName}」到心动清单`);
  }
  saveState();
  renderExplore();
  renderShortlist();
  if (activeDrawerEntryId === id) {
    openDetailDrawer(id, givenName);
  }
  const customInput = document.getElementById('customNameInput');
  if (state.activeView === 'custom' && customInput && customInput.value.trim()) {
    runCustomEvaluation(customInput.value);
  }
}

function buildWeChatTextSummary() {
  const items = Object.values(state.shortlist);
  const voteText = { dad: '爸爸心动', mom: '妈妈心动', both: '共同心动' };
  const evalOpts = getEvalOptions();
  const lines = [
    `【${state.surname}家女宝宝候选名字清单】`,
    state.birthDate ? `生辰参考：${state.birthDate}` : '',
    state.tabooChars ? `已设避讳字：${state.tabooChars}` : '',
    ''
  ].filter(Boolean);

  items.forEach((saved, idx) => {
    const entry = getEntryById(saved.id, saved.givenName);
    if (!entry) return;
    const evalRes = evaluateName(state.surname, entry, evalOpts);
    lines.push(`${idx + 1}. ${evalRes.fullName}（${evalRes.allPinyin}）· 综合${evalRes.overallScore}分 · ${voteText[saved.vote || 'both']}`);
    lines.push(`   六维：好听${evalRes.sixMetrics[0].score} / 八字${evalRes.sixMetrics[1].score} / 生肖${evalRes.sixMetrics[2].score} / 星座${evalRes.sixMetrics[3].score} / 五格${evalRes.sixMetrics[4].score} / 周易${evalRes.sixMetrics[5].score}（${evalRes.zhouyi.name}）`);
    lines.push(`   出处：${entry.sourceTitle}「${entry.sourceQuote}」`);
    lines.push(`   小名建议：${entry.nicknames.join(' / ')}`);
    if (saved.note && saved.note.trim()) {
      lines.push(`   备注：${saved.note.trim()}`);
    }
    lines.push('');
  });

  return lines.join('\n').trim();
}

// ==================== 视图切换 ====================
function switchView(viewName) {
  state.activeView = viewName;
  document.querySelectorAll('.view-section').forEach(sec => {
    const active = sec.id === `view-${viewName}`;
    sec.hidden = !active;
    sec.classList.toggle('is-active', active);
  });
  document.querySelectorAll('[data-view]').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.view === viewName);
  });
  if (viewName === 'shortlist') {
    renderShortlist();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== 事件绑定与初始化 ====================
function init() {
  const quickWrap = document.getElementById('quickSurnames');
  quickWrap.innerHTML = QUICK_SURNAMES.map(s =>
    `<button type="button" class="quick-surname-btn" data-surname="${s}">${s}</button>`
  ).join('');

  document.getElementById('surnameInput').value = state.surname;
  document.getElementById('birthDateInput').value = state.birthDate;
  document.getElementById('shichenSelect').value = String(state.shichen);
  document.getElementById('tabooInput').value = state.tabooChars;
  document.getElementById('generationInput').value = state.generationChar;
  document.getElementById('wuxingSelect').value = state.wuxing;
  document.getElementById('avoidPopularToggle').checked = state.avoidPopular;
  document.getElementById('preferToneToggle').checked = state.preferTone;

  document.querySelectorAll('#styleSegmented .seg-item').forEach(btn => {
    const isAct = btn.dataset.style === state.style;
    btn.classList.toggle('is-active', isAct);
    btn.setAttribute('aria-selected', String(isAct));
  });

  if (state._importedFromShare !== undefined) {
    const banner = document.getElementById('shareBanner');
    const text = document.getElementById('shareBannerText');
    text.textContent = `已载入家人分享的「${state.surname}」姓选名方案（共 ${state._importedFromShare} 个心动候选），你可以继续投票、写备注或再发回微信群。`;
    banner.hidden = false;
  }

  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }, { passive: true });

  document.querySelectorAll('[data-view]').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });
  document.getElementById('brandLink').addEventListener('click', e => {
    e.preventDefault();
    switchView('explore');
  });

  const refreshAllViews = () => {
    saveState();
    renderExplore();
    renderShortlist();
    if (activeDrawerEntryId) {
      openDetailDrawer(activeDrawerEntryId);
    }
    const customInput = document.getElementById('customNameInput');
    if (state.activeView === 'custom' && customInput && customInput.value.trim()) {
      runCustomEvaluation(customInput.value);
    }
  };

  document.getElementById('surnameInput').addEventListener('input', e => {
    const val = e.target.value.replace(/[^\u4e00-\u9fa5]/g, '').slice(0, 2);
    state.surname = val || '杜';
    refreshAllViews();
  });

  document.getElementById('birthDateInput').addEventListener('change', e => {
    state.birthDate = e.target.value;
    refreshAllViews();
  });

  document.getElementById('shichenSelect').addEventListener('change', e => {
    state.shichen = Number(e.target.value);
    refreshAllViews();
  });

  quickWrap.addEventListener('click', e => {
    const btn = e.target.closest('.quick-surname-btn');
    if (!btn) return;
    state.surname = btn.dataset.surname;
    document.getElementById('surnameInput').value = state.surname;
    refreshAllViews();
  });

  document.getElementById('styleSegmented').addEventListener('click', e => {
    const btn = e.target.closest('.seg-item');
    if (!btn) return;
    state.style = btn.dataset.style;
    document.querySelectorAll('#styleSegmented .seg-item').forEach(b => {
      const act = b === btn;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-selected', String(act));
    });
    saveState();
    renderExplore();
  });

  const advBtn = document.getElementById('toggleAdvancedBtn');
  const advPanel = document.getElementById('advancedPanel');
  advBtn.addEventListener('click', () => {
    const nextOpen = advPanel.hidden;
    advPanel.hidden = !nextOpen;
    advBtn.setAttribute('aria-expanded', String(nextOpen));
  });

  document.getElementById('tabooInput').addEventListener('input', e => {
    state.tabooChars = e.target.value;
    saveState();
    renderExplore();
  });
  document.getElementById('generationInput').addEventListener('input', e => {
    state.generationChar = e.target.value.replace(/[^\u4e00-\u9fa5]/g, '').slice(0, 1);
    e.target.value = state.generationChar;
    saveState();
    renderExplore();
  });
  document.getElementById('wuxingSelect').addEventListener('change', e => {
    state.wuxing = e.target.value;
    saveState();
    renderExplore();
  });
  document.getElementById('avoidPopularToggle').addEventListener('change', e => {
    state.avoidPopular = e.target.checked;
    saveState();
    renderExplore();
  });
  document.getElementById('preferToneToggle').addEventListener('change', e => {
    state.preferTone = e.target.checked;
    saveState();
    renderExplore();
  });
  document.getElementById('keywordInput').addEventListener('input', e => {
    state.keyword = e.target.value;
    renderExplore();
  });

  document.getElementById('shuffleBtn').addEventListener('click', () => {
    state.orderSeed += 1;
    renderExplore();
    showToast('已重新排列灵感顺序');
  });

  document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    state.style = 'all';
    state.tabooChars = '';
    state.generationChar = '';
    state.wuxing = 'all';
    state.avoidPopular = true;
    state.preferTone = false;
    state.keyword = '';
    document.getElementById('tabooInput').value = '';
    document.getElementById('generationInput').value = '';
    document.getElementById('wuxingSelect').value = 'all';
    document.getElementById('avoidPopularToggle').checked = true;
    document.getElementById('preferToneToggle').checked = false;
    document.getElementById('keywordInput').value = '';
    document.querySelectorAll('#styleSegmented .seg-item').forEach(b => {
      const act = b.dataset.style === 'all';
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-selected', String(act));
    });
    saveState();
    renderExplore();
  });

  document.getElementById('goCustomFromEmptyBtn').addEventListener('click', () => switchView('custom'));
  document.getElementById('goExploreFromShortlist').addEventListener('click', () => switchView('explore'));
  document.getElementById('dismissShareBanner').addEventListener('click', () => {
    document.getElementById('shareBanner').hidden = true;
  });

  // 自由试评事件
  const customInput = document.getElementById('customNameInput');
  document.getElementById('runCustomEvalBtn').addEventListener('click', () => {
    runCustomEvaluation(customInput.value);
  });
  customInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') runCustomEvaluation(customInput.value);
  });
  document.querySelectorAll('.custom-sample').forEach(btn => {
    btn.addEventListener('click', () => {
      customInput.value = btn.dataset.sample;
      runCustomEvaluation(btn.dataset.sample);
    });
  });

  // 心动清单顶部操作
  document.getElementById('compareBtn').addEventListener('click', renderCompareTable);
  document.getElementById('closeCompareBtn').addEventListener('click', () => {
    document.getElementById('comparePanel').hidden = true;
  });
  document.getElementById('copyTextBtn').addEventListener('click', () => {
    const text = buildWeChatTextSummary();
    copyToClipboard(text, '已复制微信排版文字清单，可直接粘贴到家庭群');
  });
  document.getElementById('shareLinkBtn').addEventListener('click', () => {
    const url = buildShareUrl();
    copyToClipboard(url, '已复制协同选名链接，发给家人打开即可看到你的心动清单与备注');
  });

  document.getElementById('closeDrawerBtn').addEventListener('click', closeDetailDrawer);
  document.getElementById('drawerBackdrop').addEventListener('click', closeDetailDrawer);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && activeDrawerEntryId) closeDetailDrawer();
  });

  document.body.addEventListener('click', e => {
    const speakBtn = e.target.closest('.js-speak-btn');
    if (speakBtn) {
      speakName(speakBtn.dataset.fullname, speakBtn);
      return;
    }

    const favBtn = e.target.closest('.js-fav-btn');
    if (favBtn) {
      toggleShortlist(favBtn.dataset.id, favBtn.dataset.given, favBtn.dataset.custom === '1');
      return;
    }

    const detailBtn = e.target.closest('.js-detail-btn');
    if (detailBtn) {
      openDetailDrawer(detailBtn.dataset.id, detailBtn.dataset.given);
      return;
    }

    const removeBtn = e.target.closest('.js-remove-shortlist');
    if (removeBtn) {
      const id = removeBtn.dataset.id;
      const item = state.shortlist[id];
      if (item) toggleShortlist(id, item.givenName, item.isCustom);
      return;
    }

    const voteBtn = e.target.closest('.js-vote-btn');
    if (voteBtn) {
      const id = voteBtn.dataset.id;
      if (state.shortlist[id]) {
        state.shortlist[id].vote = voteBtn.dataset.vote;
        saveState();
        renderShortlist();
        if (!document.getElementById('comparePanel').hidden) renderCompareTable();
      }
      return;
    }
  });

  document.body.addEventListener('change', e => {
    const check = e.target.closest('.js-compare-check');
    if (check) {
      const id = check.dataset.id;
      if (check.checked) {
        if (state.compareIds.length >= 4) {
          check.checked = false;
          showToast('一次最多并排对比 4 个名字');
          return;
        }
        state.compareIds.push(id);
      } else {
        state.compareIds = state.compareIds.filter(x => x !== id);
      }
      renderShortlist();
      if (!document.getElementById('comparePanel').hidden) renderCompareTable();
    }
  });

  document.body.addEventListener('input', e => {
    const noteEl = e.target.closest('.js-note-input');
    if (noteEl) {
      const id = noteEl.dataset.id;
      if (state.shortlist[id]) {
        state.shortlist[id].note = noteEl.value;
        saveState();
      }
    }
  });

  renderExplore();
  renderShortlist();
  switchView(state.activeView);

  // 支持 URL 查询参数 ?inspect=zhiwei 方便直接预览详情卡
  const params = new URLSearchParams(window.location.search);
  const inspectId = params.get('inspect');
  if (inspectId) {
    openDetailDrawer(inspectId);
  }
}

init();

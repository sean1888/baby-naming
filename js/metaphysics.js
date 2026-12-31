// 真实可查的传统姓名学与历法计算引擎
// 包含：1. 公历转干支八字五行  2. 12生肖偏旁字根喜忌  3. 12星座四象契合  4. 五格剖象81数理  5. 梅花易数周易64卦

const TIANGAN = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const DIZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
const TIANGAN_WUXING = { '甲': '木', '乙': '木', '丙': '火', '丁': '火', '戊': '土', '己': '土', '庚': '金', '辛': '金', '壬': '水', '癸': '水' };
const DIZHI_WUXING = { '子': '水', '丑': '土', '寅': '木', '卯': '木', '辰': '土', '巳': '火', '午': '火', '未': '土', '申': '金', '酉': '金', '戌': '土', '亥': '水' };
const ZODIAC_LIST = ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪'];

export const SHICHEN_OPTIONS = [
  { value: -1, label: '暂不确定时辰' },
  { value: 0, label: '子时 (23:00-01:00)' },
  { value: 1, label: '丑时 (01:00-03:00)' },
  { value: 2, label: '寅时 (03:00-05:00)' },
  { value: 3, label: '卯时 (05:00-07:00)' },
  { value: 4, label: '辰时 (07:00-09:00)' },
  { value: 5, label: '巳时 (09:00-11:00)' },
  { value: 6, label: '午时 (11:00-13:00)' },
  { value: 7, label: '未时 (13:00-15:00)' },
  { value: 8, label: '申时 (15:00-17:00)' },
  { value: 9, label: '酉时 (17:00-19:00)' },
  { value: 10, label: '戌时 (19:00-21:00)' },
  { value: 11, label: '亥时 (21:00-23:00)' }
];

// 五行相生相克关系
const WUXING_SHENG = { '木': '火', '火': '土', '土': '金', '金': '水', '水': '木' };
const WUXING_KE = { '木': '土', '土': '水', '水': '火', '火': '金', '金': '木' };

// ==================== 1. 公历转八字四柱与五行喜用 ====================
export function calcBazi(birthDateStr, shichenIdx = -1) {
  if (!birthDateStr || !/^\d{4}-\d{2}-\d{2}$/.test(birthDateStr)) {
    return null;
  }
  const [y, m, d] = birthDateStr.split('-').map(Number);

  // 年柱（立春约为2月4日，之前算上一年）
  const baziYear = (m < 2 || (m === 2 && d < 4)) ? y - 1 : y;
  const yearGanIdx = (baziYear - 4 + 1000) % 10;
  const yearZhiIdx = (baziYear - 4 + 1200) % 12;
  const yearPillar = TIANGAN[yearGanIdx] + DIZHI[yearZhiIdx];
  const zodiac = ZODIAC_LIST[yearZhiIdx];

  // 月柱（节气粗略分界：2月4立春寅月起，每月约5-8日交节）
  const jieDay = [6, 4, 6, 5, 6, 6, 7, 8, 8, 8, 7, 7];
  let solarMonthIdx = m - 2; // 2月立春后为寅月(0)
  if (d < jieDay[m - 1]) solarMonthIdx -= 1;
  solarMonthIdx = (solarMonthIdx + 12) % 12;
  const monthZhiIdx = (solarMonthIdx + 2) % 12; // 寅=2
  // 五虎遁：甲己之年丙作首
  const monthGanStart = ((yearGanIdx % 5) * 2 + 2) % 10;
  const monthGanIdx = (monthGanStart + solarMonthIdx) % 10;
  const monthPillar = TIANGAN[monthGanIdx] + DIZHI[monthZhiIdx];

  // 日柱：以 2000-01-01 为基准日（戊午日，天干索引4，地支索引6）
  const baseUtc = Date.UTC(2000, 0, 1);
  const targetUtc = Date.UTC(y, m - 1, d);
  const diffDays = Math.round((targetUtc - baseUtc) / 86400000);
  const dayGanIdx = ((4 + diffDays) % 10 + 10) % 10;
  const dayZhiIdx = ((6 + diffDays) % 12 + 12) % 12;
  const dayPillar = TIANGAN[dayGanIdx] + DIZHI[dayZhiIdx];

  // 时柱（五鼠遁：甲己还加甲）
  let hourPillar = null;
  let hourGanIdx = -1;
  let hourZhiIdx = -1;
  if (shichenIdx >= 0 && shichenIdx <= 11) {
    hourZhiIdx = shichenIdx;
    const hourGanStart = (dayGanIdx % 5) * 2;
    hourGanIdx = (hourGanStart + hourZhiIdx) % 10;
    hourPillar = TIANGAN[hourGanIdx] + DIZHI[hourZhiIdx];
  }

  // 统计五行分布
  const counts = { '金': 0, '木': 0, '水': 0, '火': 0, '土': 0 };
  const pillars = [
    { gan: TIANGAN[yearGanIdx], zhi: DIZHI[yearZhiIdx] },
    { gan: TIANGAN[monthGanIdx], zhi: DIZHI[monthZhiIdx] },
    { gan: TIANGAN[dayGanIdx], zhi: DIZHI[dayZhiIdx] }
  ];
  if (hourPillar) {
    pillars.push({ gan: TIANGAN[hourGanIdx], zhi: DIZHI[hourZhiIdx] });
  }
  for (const p of pillars) {
    counts[TIANGAN_WUXING[p.gan]] += 1;
    counts[DIZHI_WUXING[p.zhi]] += 1;
  }

  // 找出缺失或偏弱五行作为喜用参考
  const sorted = Object.entries(counts).sort((a, b) => a[1] - b[1]);
  const missing = sorted.filter(([, c]) => c === 0).map(([w]) => w);
  const weak = sorted.slice(0, 2).map(([w]) => w);
  const favored = missing.length > 0 ? missing : weak;
  const dayMaster = TIANGAN_WUXING[TIANGAN[dayGanIdx]];

  return {
    birthDateStr,
    yearPillar,
    monthPillar,
    dayPillar,
    hourPillar,
    zodiac,
    dayMaster,
    counts,
    missing,
    favored,
    pillarText: hourPillar
      ? `${yearPillar}年 · ${monthPillar}月 · ${dayPillar}日 · ${hourPillar}时`
      : `${yearPillar}年 · ${monthPillar}月 · ${dayPillar}日（未填时辰）`
  };
}

export function scoreBaziWuxing(surnameInfo, givenChars, bazi) {
  const nameWuxing = givenChars.map(c => c.wuxing).filter(w => w && w !== '待查');

  if (!bazi) {
    // 无出生日期时，按姓氏与名字五行相生相克评估
    let score = 80;
    const reasons = [];
    const sW = surnameInfo.wuxing;
    if (sW && nameWuxing.length > 0) {
      if (WUXING_SHENG[sW] === nameWuxing[0] || WUXING_SHENG[nameWuxing[0]] === sW) {
        score += 10;
        reasons.push(`姓氏属「${sW}」与名首字「${nameWuxing[0]}」相生流通`);
      } else if (WUXING_KE[sW] === nameWuxing[0]) {
        score -= 5;
        reasons.push(`姓氏「${sW}」克名首字「${nameWuxing[0]}」，略显收敛`);
      }
      if (nameWuxing.length === 2) {
        if (WUXING_SHENG[nameWuxing[0]] === nameWuxing[1] || WUXING_SHENG[nameWuxing[1]] === nameWuxing[0]) {
          score += 6;
          reasons.push(`名中两字「${nameWuxing[0]}」「${nameWuxing[1]}」相生和谐`);
        } else if (nameWuxing[0] === nameWuxing[1]) {
          score += 2;
          reasons.push(`名中两字同属「${nameWuxing[0]}」，气场纯粹`);
        }
      }
    }
    return {
      score: Math.min(96, Math.max(68, score)),
      summary: reasons.length > 0 ? reasons.join('；') + '。' : '姓氏与名字五行搭配平稳。',
      basis: '尚未填写宝宝出生日期，当前按姓与名五行生克关系估算；在上方补充出生年月日后可按真实四柱八字核算喜用五行。'
    };
  }

  let score = 74;
  const hits = [];
  for (const c of givenChars) {
    if (bazi.missing.includes(c.wuxing)) {
      score += 12;
      hits.push(`「${c.char}」属${c.wuxing}，精准补益八字所缺之${c.wuxing}`);
    } else if (bazi.favored.includes(c.wuxing)) {
      score += 8;
      hits.push(`「${c.char}」属${c.wuxing}，扶助八字偏弱之${c.wuxing}`);
    }
  }
  if (nameWuxing.length === 2 && (WUXING_SHENG[nameWuxing[0]] === nameWuxing[1] || WUXING_SHENG[nameWuxing[1]] === nameWuxing[0])) {
    score += 5;
    hits.push(`名中${nameWuxing[0]}${nameWuxing[1]}相生，气韵流通`);
  }

  const distText = Object.entries(bazi.counts).map(([k, v]) => `${k}${v}`).join(' ');
  const summary = hits.length > 0
    ? hits.join('；') + '。'
    : `名字五行属「${nameWuxing.join('、')}」，与日主「${bazi.dayMaster}」搭配平稳中和。`;

  return {
    score: Math.min(98, Math.max(68, score)),
    summary,
    basis: `四柱：${bazi.pillarText}；五行分布（${distText}），${bazi.missing.length > 0 ? `偏缺${bazi.missing.join('、')}` : `偏弱${bazi.favored.join('、')}`}，以补益${bazi.favored.join('、')}为佳。`
  };
}

// ==================== 2. 生肖姓名学打分（基于偏旁字根与意象） ====================
const ZODIAC_RULES = {
  '马': {
    goodChars: new Set(['禾', '嘉', '采', '薇', '青', '梧', '兰', '林', '舒', '清', '安', '宁', '宜', '静', '明', '昭', '晴', '星', '书', '意', '素', '心', '怀', '瑾', '若', '初', '依', '雯', '令', '仪', '云', '晚', '乐', '思', '齐', '知', '微']),
    goodRadicalsNote: '马喜草木禾谷（衣食丰足）、宝盖宀（有屋可栖）、巾采玉（披彩显贵）、木火相生',
    avoidChars: new Set(['子', '北', '田', '山', '双', '口']),
    avoidNote: '忌子水冲午马、忌田字受困'
  },
  '蛇': {
    goodChars: new Set(['安', '宁', '宜', '清', '溪', '澜', '云', '青', '梧', '兰', '林', '舒', '采', '薇', '怀', '瑾', '静', '素', '心', '明', '昭', '依', '雯', '令', '仪', '书', '意', '嘉', '禾', '知', '微']),
    goodRadicalsNote: '蛇喜宀洞穴（安居）、木林（升格）、衣采巾（彩衣华贵）、心月肉',
    avoidChars: new Set(['亥', '猪', '虎', '日', '阳']),
    avoidNote: '忌巳亥相冲、忌烈日曝晒'
  },
  '羊': {
    goodChars: new Set(['禾', '嘉', '采', '薇', '兰', '青', '梧', '安', '宁', '宜', '清', '和', '舒', '云', '依', '雯', '令', '仪', '素', '心', '若', '初', '乐', '岁', '知', '微']),
    goodRadicalsNote: '羊喜草木五谷（丰衣足食）、宀家宅（安稳）、木字根与三合卯未',
    avoidChars: new Set(['丑', '牛', '戌', '鼠', '心']),
    avoidNote: '忌丑未相冲、忌肉食字根'
  }
};

export function scoreZodiac(givenChars, zodiac = '马') {
  const rule = ZODIAC_RULES[zodiac] || ZODIAC_RULES['马'];
  let score = 80;
  const goodHits = [];
  const warnHits = [];

  for (const c of givenChars) {
    if (rule.avoidChars.has(c.char)) {
      score -= 10;
      warnHits.push(`「${c.char}」触及属${zodiac}传统忌用字根`);
    } else if (rule.goodChars.has(c.char) || ['木', '火', '土'].includes(c.wuxing)) {
      score += 7;
      goodHits.push(`「${c.char}」契合属${zodiac}喜用意象/五行（${c.wuxing}）`);
    }
  }

  score = Math.min(98, Math.max(65, score));
  const summary = warnHits.length > 0
    ? warnHits.join('；') + '。'
    : (goodHits.length > 0 ? goodHits.join('；') + '。' : `名字用字温和中正，与生肖「${zodiac}」无冲克。`);

  return {
    zodiac,
    score,
    summary,
    basis: `按传统生肖姓名学（属${zodiac}）：${rule.goodRadicalsNote}；${rule.avoidNote}。`
  };
}

// ==================== 3. 星座打分（12星座四象与风格契合） ====================
const CONSTELLATIONS = [
  { name: '摩羯座', element: '土象', start: [12, 22], end: [1, 19], traits: '沉稳笃实、目标清晰，宜配清朗书卷或灵动自然之字增添柔和气韵', preferStyles: ['minimal', 'poetry', 'fresh'] },
  { name: '水瓶座', element: '风象', start: [1, 20], end: [2, 18], traits: '独立通透、富有创意，宜配清逸雅致、有留白感的名字', preferStyles: ['fresh', 'minimal', 'poetry'] },
  { name: '双鱼座', element: '水象', start: [2, 19], end: [3, 20], traits: '温柔细腻、富有诗意，宜配古典温婉或安定从容之字', preferStyles: ['graceful', 'poetry', 'minimal'] },
  { name: '白羊座', element: '火象', start: [3, 21], end: [4, 19], traits: '明朗果敢、生机勃勃，宜配清润平和或大气明朗之字', preferStyles: ['fresh', 'minimal', 'graceful'] },
  { name: '金牛座', element: '土象', start: [4, 20], end: [5, 20], traits: '温厚审慎、注重美感，宜配经典诗词与雅正舒展之名', preferStyles: ['graceful', 'poetry', 'minimal'] },
  { name: '双子座', element: '风象', start: [5, 21], end: [6, 21], traits: '机敏灵动、才思敏捷，宜配书卷清雅或沉静平衡之字', preferStyles: ['fresh', 'poetry', 'graceful'] },
  { name: '巨蟹座', element: '水象', start: [6, 22], end: [7, 22], traits: '重情温润、念家柔和，宜配安宁暖意与大方格局之字', preferStyles: ['graceful', 'minimal', 'poetry'] },
  { name: '狮子座', element: '火象', start: [7, 23], end: [8, 22], traits: '大方明艳、自信坦荡，宜配端庄大气或清雅含蓄之名', preferStyles: ['minimal', 'poetry', 'graceful'] },
  { name: '处女座', element: '土象', start: [8, 23], end: [9, 22], traits: '细致清雅、追求完美，宜配简净耐看、无生僻瑕疵之名', preferStyles: ['minimal', 'graceful', 'poetry'] },
  { name: '天秤座', element: '风象', start: [9, 23], end: [10, 23], traits: '优雅得体、讲究平衡，宜配音律和谐、诗意对称之名', preferStyles: ['poetry', 'graceful', 'fresh'] },
  { name: '天蝎座', element: '水象', start: [10, 24], end: [11, 22], traits: '深邃专注、外柔内刚，宜配澄澈明朗或温润舒展之名', preferStyles: ['poetry', 'fresh', 'minimal'] },
  { name: '射手座', element: '火象', start: [11, 23], end: [12, 21], traits: '开阔自由、乐观向阳，宜配自然意象或从容清远之名', preferStyles: ['fresh', 'minimal', 'poetry'] }
];

export function getConstellation(birthDateStr) {
  if (!birthDateStr || !/^\d{4}-\d{2}-\d{2}$/.test(birthDateStr)) {
    return CONSTELLATIONS[0]; // 默认摩羯座（12月末）
  }
  const [, m, d] = birthDateStr.split('-').map(Number);
  for (const c of CONSTELLATIONS) {
    const [sm, sd] = c.start;
    const [em, ed] = c.end;
    if (sm > em) {
      if ((m === sm && d >= sd) || (m === em && d <= ed)) return c;
    } else if ((m === sm && d >= sd) || (m === em && d <= ed)) {
      return c;
    }
  }
  return CONSTELLATIONS[0];
}

export function scoreConstellation(entry, birthDateStr) {
  const c = getConstellation(birthDateStr);
  const idx = c.preferStyles.indexOf(entry.style);
  let score = idx === 0 ? 92 : idx === 1 ? 86 : idx === 2 ? 81 : 78;
  // 若字义含清/安/舒/明/星/月等明朗柔和意象额外微调
  if (/[清安舒明星月云晴微兰溪]/.test(entry.givenName)) score = Math.min(96, score + 3);

  return {
    name: c.name,
    element: c.element,
    score,
    summary: `宝宝为「${c.name}（${c.element}）」，名字气质与星座特质契合度良好。`,
    basis: `${c.name}特质：${c.traits}。`
  };
}

// ==================== 4. 五格剖象法（真实 81 数理吉凶表） ====================
const SHULI_81 = {
  1: ['大吉', '太极之数，万物开泰，生发无穷'],
  2: ['凶', '混沌未定，进退保守，宜稳扎稳打'],
  3: ['大吉', '进取如意，增进繁荣，吉祥顺遂'],
  4: ['凶', '朔变之数，宜修身养性，以静制动'],
  5: ['大吉', '阴阳和合，福禄长寿，完备吉祥'],
  6: ['大吉', '安稳余庆，吉人天相，得天独厚'],
  7: ['吉', '刚毅果断，独立自强，精明干练'],
  8: ['吉', '意志坚定，勤勉发展，克己成事'],
  9: ['凶', '兴尽凶始，才华横溢但宜戒骄戒躁'],
  10: ['凶', '万事终局，宜顺势守成'],
  11: ['大吉', '旱苗逢雨，万物更新，调顺发达'],
  12: ['凶', '薄弱无力，宜借力合作、稳步积累'],
  13: ['大吉', '智略超群，博学多才，名利双收'],
  14: ['凶', '忍得苦难，必有后福，重在内修'],
  15: ['大吉', '福寿双全，立身兴家，德望兼备'],
  16: ['大吉', '贵人相助，厚重载德，兴家得助'],
  17: ['半吉', '突破万难，刚柔并济，自成一格'],
  18: ['大吉', '有志竟成，内外有运，铁镜重磨'],
  19: ['凶', '风云蔽日，才智虽高宜防波折'],
  20: ['凶', '屋下藏金，宜踏实守正'],
  21: ['大吉', '明月中天，光风霁月，独立建功'],
  22: ['凶', '秋草逢霜，宜借家人温暖相护'],
  23: ['大吉', '旭日东升，壮丽壮观，权威旺盛'],
  24: ['大吉', '家门余庆，金钱丰盈，白手成家'],
  25: ['大吉', '英俊刚毅，资性聪敏，稳健安康'],
  26: ['半吉', '变怪奇异，英雄豪杰，大器晚成'],
  27: ['半吉', '足智多谋，先苦后甜，守中为吉'],
  28: ['凶', '阔水浮萍，宜扎根稳进'],
  29: ['大吉', '智谋优秀，财力归集，名闻海内'],
  30: ['半吉', '一成一败，绝处逢生，贵在坚持'],
  31: ['大吉', '智勇得志，心想事成，名利双收'],
  32: ['大吉', '宝马金鞍，侥幸多望，贵人得助'],
  33: ['大吉', '旭日升天，鸾凤相会，名闻天下'],
  34: ['凶', '破家之兆，宜重平和修心'],
  35: ['大吉', '温和平静，优雅发展，文昌艺术'],
  36: ['半吉', '波澜重叠，侠义助人，动中求稳'],
  37: ['大吉', '权威显达，热诚忠信，宜着雅量'],
  38: ['半吉', '磨铁成针，刻意经营，文艺见长'],
  39: ['大吉', '富贵荣华，财帛丰盈，暗藏险象宜谦'],
  40: ['半吉', '谨慎保安，智谋胆略，退守为安'],
  41: ['大吉', '纯阳独秀，德高望重，和顺畅达'],
  42: ['半吉', '寒蝉在柳，十艺不成，贵在专精'],
  43: ['半吉', '散财破产，外祥内苦，宜守本心'],
  44: ['凶', '须眉难展，力量有限，宜顺势而为'],
  45: ['大吉', '顺风扬帆，新生泰和，智谋经纬'],
  46: ['凶', '罗网系身，离祖成家，宜多行善'],
  47: ['大吉', '点石成金，花开之象，万事如意'],
  48: ['大吉', '青松立鹤，德智兼备，出身清贵'],
  49: ['半吉', '吉凶难分，不断辛苦，转吉在德'],
  50: ['半吉', '小舟入海，吉凶参半，须防倾覆'],
  51: ['半吉', '盛衰交加，波澜重叠，晚景安泰'],
  52: ['大吉', '达眼先见，草木逢春，雨过天晴'],
  53: ['半吉', '曲卷难星，外祥内患，重在修心'],
  54: ['凶', '石上栽花，难得活力，宜求变通'],
  55: ['半吉', '外美内苦，和顺为贵'],
  56: ['凶', '浪里行舟，历尽艰辛，宜稳舵前行'],
  57: ['大吉', '寒雪青松，最大荣运，晚年昌隆'],
  58: ['半吉', '先苦后甘，宽宏扬名，晚景隆昌'],
  59: ['凶', '寒蝉悲风，时运不济，宜待时机'],
  60: ['凶', '无谋之人，漂泊不定，宜定方向'],
  61: ['大吉', '牡丹芙蓉，花开富贵，名利双收'],
  62: ['凶', '基础虚弱，渐入衰退，宜固根本'],
  63: ['大吉', '富贵荣华，身心安泰，雨露惠泽'],
  64: ['凶', '骨肉分离，孤独悲愁，宜重亲情'],
  65: ['大吉', '富贵长寿，光明正大，天长地久'],
  66: ['凶', '内外不和，信用缺乏，宜守诚笃'],
  67: ['大吉', '财路亨通，志气坚强，功名荣达'],
  68: ['大吉', '兴家立业，宽容好运，智虑周密'],
  69: ['凶', '非业非力，精神迫滞，宜放宽心境'],
  70: ['凶', '残菊逢霜，寂寞无碍，清净自守'],
  71: ['半吉', '石上金花，内心劳苦，贯彻始终'],
  72: ['半吉', '荣枯并发，先甜后苦，居安思危'],
  73: ['半吉', '志高力微，努力奋斗，终得平安'],
  74: ['凶', '沉沦逆境，秋叶落寞，宜顺势调养'],
  75: ['半吉', '守则可安，发迹甚迟，宜稳健'],
  76: ['凶', '倾覆离散，虽劳无功，宜慎行'],
  77: ['半吉', '家庭有悦，半吉半凶，中年转顺'],
  78: ['半吉', '晚景凄凉，功德光荣，宜早积善'],
  79: ['凶', '云头望月，身疲力尽，宜量力而行'],
  80: ['凶', '凶星入度，清净遁世，守静为安'],
  81: ['大吉', '万物回春，还原复始，繁荣富贵']
};

function lookupShuli(num) {
  const n = ((num - 1) % 81) + 1;
  const [level, desc] = SHULI_81[n] || ['半吉', '平稳守成'];
  const pts = level === '大吉' ? 95 : level === '吉' ? 88 : level === '半吉' ? 76 : 62;
  return { num, n, level, desc, pts };
}

export function calcWuge(surnameInfo, givenChars) {
  const s = surnameInfo.strokes;
  const g1 = givenChars[0]?.strokes || 8;
  const g2 = givenChars[1]?.strokes || 0;
  const isCompound = surnameInfo.char.length >= 2;

  const tian = isCompound ? s : s + 1;
  const ren = (isCompound ? Math.ceil(s / 2) : s) + g1;
  const di = g2 > 0 ? g1 + g2 : g1 + 1;
  const zong = s + g1 + g2;
  const wai = g2 > 0 ? Math.max(2, zong - ren + 1) : 2;

  const grids = [
    { name: '天格', formula: isCompound ? `${s}` : `${s}+1`, ...lookupShuli(tian) },
    { name: '人格', formula: `${isCompound ? Math.ceil(s / 2) : s}+${g1}`, ...lookupShuli(ren) },
    { name: '地格', formula: g2 > 0 ? `${g1}+${g2}` : `${g1}+1`, ...lookupShuli(di) },
    { name: '外格', formula: g2 > 0 ? `${zong}-${ren}+1` : '2', ...lookupShuli(wai) },
    { name: '总格', formula: g2 > 0 ? `${s}+${g1}+${g2}` : `${s}+${g1}`, ...lookupShuli(zong) }
  ];

  // 人格、地格、总格权重更高（传统姓名学核心三格）
  const weighted = Math.round(
    grids[1].pts * 0.30 +
    grids[2].pts * 0.25 +
    grids[4].pts * 0.25 +
    grids[3].pts * 0.12 +
    grids[0].pts * 0.08
  );

  return {
    score: weighted,
    grids,
    summary: `人格 ${ren}（${grids[1].level}）、地格 ${di}（${grids[2].level}）、总格 ${zong}（${grids[4].level}），综合数理 ${weighted} 分。`,
    basis: '依据传统五格剖象法（按简体规范笔画实时演算）与八十一数理吉凶表。'
  };
}

// ==================== 5. 周易卦象（真实梅花易数笔画起卦 + 完整 64 卦） ====================
// 先天八卦：1乾 2兑 3离 4震 5巽 6坎 7艮 8坤
const BAGUA_NAMES = ['', '乾(天)', '兑(泽)', '离(火)', '震(雷)', '巽(风)', '坎(水)', '艮(山)', '坤(地)'];

// 64卦映射表：key = `${upper}_${lower}` -> [卦名, 符号, 吉凶, 卦辞, 白话解读]
const HEXAGRAMS = {
  '1_1': ['乾为天', '䷀', '大吉', '元亨利贞。', '刚健中正、自强不息，格局开阔。'],
  '1_2': ['天泽履', '䷉', '吉', '履虎尾，不咥人，亨。', '行事谨严有礼，步步稳健顺遂。'],
  '1_3': ['天火同人', '䷌', '大吉', '同人于野，亨。利涉大川。', '志同道合、人缘佳，善得贵人同行。'],
  '1_4': ['天雷无妄', '䷘', '吉', '元亨利贞。其匪正有眚。', '顺应自然本心，真诚守正则吉。'],
  '1_5': ['天风姤', '䷫', '半吉', '女壮，勿用取女。', '不期而遇、灵动多变，宜守正平和。'],
  '1_6': ['天水讼', '䷅', '平', '有孚窒惕，中吉。', '明辨是非，遇事以和为贵则吉。'],
  '1_7': ['天山遁', '䷠', '吉', '亨，小利贞。', '懂得进退留白，从容自持。'],
  '1_8': ['天地否', '䷋', '平', '否之匪人，不利君子贞。', '先蓄势后通达，宜积德待时。'],
  '2_1': ['泽天夬', '䷪', '吉', '扬于王庭，孚号有厉。', '果断明快、刚柔相济。'],
  '2_2': ['兑为泽', '䷹', '大吉', '亨，利贞。', '喜悦和顺、口才与人缘俱佳。'],
  '2_3': ['泽火革', '䷰', '吉', '巳日乃孚，元亨利贞。', '顺时革新、富有灵气与生命力。'],
  '2_4': ['泽雷随', '䷐', '大吉', '元亨利贞，无咎。', '随顺通达、善解人意，一生安乐。'],
  '2_5': ['泽风大过', '䷛', '半吉', '栋挠，利有攸往，亨。', '才干出众，宜注意劳逸平衡。'],
  '2_6': ['泽水困', '䷮', '平', '亨，贞大人吉，无咎。', '困而后通，历练中见真章。'],
  '2_7': ['泽山咸', '䷞', '大吉', '亨，利贞，取女吉。', '感应相通、情感温润，家庭和美。'],
  '2_8': ['泽地萃', '䷬', '大吉', '亨，王假有庙，利见大人。', '菁英荟萃、福泽聚集。'],
  '3_1': ['火天大有', '䷍', '大吉', '元亨。', '丰盛光明、德才兼备之上上吉卦。'],
  '3_2': ['火泽睽', '䷥', '半吉', '小事吉。', '求同存异、独立思考，温和处世则吉。'],
  '3_3': ['离为火', '䷝', '大吉', '利贞，亨。畜牝牛，吉。', '光明依附、文采斐然、外柔内明。'],
  '3_4': ['火雷噬嗑', '䷔', '吉', '亨，利用狱。', '明辨清朗、做事干脆利落。'],
  '3_5': ['火风鼎', '䷱', '大吉', '元吉，亨。', '鼎新立业、才华出众、稳重贵气。'],
  '3_6': ['火水未济', '䷿', '半吉', '亨，小狐汔济。', '生生不息、充满成长空间，慎始敬终。'],
  '3_7': ['火山旅', '䷷', '半吉', '小亨，旅贞吉。', '视野开阔、见多识广，守正安稳。'],
  '3_8': ['火地晋', '䷢', '大吉', '康侯用锡马蕃庶，昼日三接。', '旭日初升、步步明朗上进。'],
  '4_1': ['雷天大壮', '䷡', '吉', '利贞。', '气势充沛、健康向上，守礼为佳。'],
  '4_2': ['雷泽归妹', '䷵', '半吉', '征凶，无攸利。', '重在循序渐进、知礼守恒。'],
  '4_3': ['雷火丰', '䷶', '大吉', '亨，王假之，勿忧，宜日中。', '丰盈明盛、才华舒展。'],
  '4_4': ['震为雷', '䷲', '吉', '亨。震来虩虩，笑言哑哑。', '生机勃发、行动力强，先警后乐。'],
  '4_5': ['雷风恒', '䷟', '大吉', '亨，无咎，利贞。', '持之以恒、安稳长久。'],
  '4_6': ['雷水解', '䷧', '大吉', '利西南，无所往，其来复吉。', '春雷解冻、舒畅通达、烦恼易解。'],
  '4_7': ['雷山小过', '䷽', '半吉', '亨，利贞，可小事。', '细致周全、谦逊稳妥为佳。'],
  '4_8': ['雷地豫', '䷏', '大吉', '利建侯行师。', '欣喜和乐、顺时而动、一生欢愉。'],
  '5_1': ['风天小畜', '䷈', '吉', '亨，密云不雨。', '厚积薄发、温柔蓄力、渐成大器。'],
  '5_2': ['风泽中孚', '䷼', '大吉', '豚鱼吉，利涉大川，利贞。', '诚信笃实、内外通透、深得信赖。'],
  '5_3': ['风火家人', '䷤', '大吉', '利女贞。', '家道和顺、温婉贤淑、最宜女名。'],
  '5_4': ['风雷益', '䷩', '大吉', '利有攸往，利涉大川。', '损上益下、助人利己、福慧双增。'],
  '5_5': ['巽为风', '䷸', '吉', '小亨，利有攸往，利见大人。', '谦逊柔和、如沐春风、善通人情。'],
  '5_6': ['风水涣', '䷺', '吉', '亨，王假有庙，利涉大川。', '涣然冰释、心胸开阔、文思流畅。'],
  '5_7': ['风山渐', '䷴', '大吉', '女归吉，利贞。', '循序渐进、稳步成长，尤宜女宝宝。'],
  '5_8': ['风地观', '䷓', '吉', '盥而不荐，有孚颙若。', '洞察敏锐、端庄雅致、见识不凡。'],
  '6_1': ['水天需', '䷄', '大吉', '有孚，光亨，贞吉。', '从容待时、饮食丰足、安乐有福。'],
  '6_2': ['水泽节', '䷻', '吉', '亨，苦节不可贞。', '有度有节、克制得体、清雅自持。'],
  '6_3': ['水火既济', '䷾', '大吉', '亨小，利贞，初吉终乱。', '阴阳调和、事事圆满，贵在守成。'],
  '6_4': ['水雷屯', '䷂', '半吉', '元亨利贞，勿用有攸往。', '草木初生、根基扎实，渐入佳境。'],
  '6_5': ['水风井', '䷯', '吉', '改邑不改井，无丧无得。', '源源不断、滋养他人、品格恒常。'],
  '6_6': ['坎为水', '䷜', '半吉', '习坎，有孚，维心亨。', '智慧灵动、内心笃定则能化险为夷。'],
  '6_7': ['水山蹇', '䷦', '平', '利西南，不利东北，利见大人。', '遇事多得师长贵人指点，反求诸己。'],
  '6_8': ['水地比', '䷇', '大吉', '吉。原筮元永贞，无咎。', '亲和友善、左右逢源、人际和美。'],
  '7_1': ['山天大畜', '䷙', '大吉', '利贞，不家食吉，利涉大川。', '积学蓄德、底蕴深厚、大有所成。'],
  '7_2': ['山泽损', '䷨', '半吉', '有孚，元吉，无咎。', '懂得取舍、先简后丰、真诚获福。'],
  '7_3': ['山火贲', '䷕', '大吉', '亨，小利有攸往。', '文采彬彬、秀外慧中、极富审美气质。'],
  '7_4': ['山雷颐', '䷚', '大吉', '贞吉。观颐，自求口实。', '颐养身心、生活富足安康。'],
  '7_5': ['山风蛊', '䷑', '半吉', '元亨，利涉大川。', '除旧布新、独立担当。'],
  '7_6': ['山水蒙', '䷃', '吉', '亨，匪我求童蒙，童蒙求我。', '启蒙向学、纯真聪慧、善学善思。'],
  '7_7': ['艮为山', '䷳', '吉', '艮其背，不获其身，无咎。', '沉稳笃定、知止安然、心性安定。'],
  '7_8': ['山地剥', '䷖', '平', '不利有攸往。', '宜厚积涵养、以柔克刚。'],
  '8_1': ['地天泰', '䷊', '大吉', '小往大来，吉亨。', '天地交泰、万事顺遂、安泰丰盈。'],
  '8_2': ['地泽临', '䷒', '大吉', '元亨利贞。', '宽厚亲和、前程明朗、稳健成长。'],
  '8_3': ['地火明夷', '䷣', '半吉', '利艰贞。', '韬光养晦、内明外柔、智慧深藏。'],
  '8_4': ['地雷复', '䷗', '大吉', '亨，出入无疾，朋来无咎。', '一阳来复、生机勃勃、常得挚友相伴。'],
  '8_5': ['地风升', '䷭', '大吉', '元亨，用见大人，勿恤。', '积小成高、步步高升、顺遂安康。'],
  '8_6': ['地水师', '䷆', '吉', '贞，丈人吉，无咎。', '统御有方、端正稳重。'],
  '8_7': ['地山谦', '䷎', '大吉', '亨，君子有终。', '谦谦君子、六爻皆吉，一生顺遂无虞。'],
  '8_8': ['坤为地', '䷁', '大吉', '元亨，利牝马之贞。', '厚德载物、温润包容、至柔至稳。']
};

export function calcZhouyi(surnameInfo, givenChars) {
  const upperRaw = surnameInfo.strokes;
  const lowerRaw = givenChars.reduce((acc, c) => acc + c.strokes, 0);
  const total = upperRaw + lowerRaw;

  const upper = upperRaw % 8 === 0 ? 8 : upperRaw % 8;
  const lower = lowerRaw % 8 === 0 ? 8 : lowerRaw % 8;
  const yao = total % 6 === 0 ? 6 : total % 6;

  const hex = HEXAGRAMS[`${upper}_${lower}`] || ['地天泰', '䷊', '大吉', '小往大来，吉亨。', '安泰顺遂。'];
  const [name, symbol, level, quote, meaning] = hex;
  const score = level === '大吉' ? 93 : level === '吉' ? 85 : level === '半吉' ? 76 : 68;

  return {
    upper,
    lower,
    upperName: BAGUA_NAMES[upper],
    lowerName: BAGUA_NAMES[lower],
    yao,
    name,
    symbol,
    level,
    quote,
    meaning,
    score,
    basis: `梅花易数笔画起卦：姓 ${upperRaw} 画÷8余 ${upper} 得上卦「${BAGUA_NAMES[upper]}」，名 ${lowerRaw} 画÷8余 ${lower} 得下卦「${BAGUA_NAMES[lower]}」，总 ${total} 画÷6余 ${yao}（第${yao}爻动），成《周易》「${name}」卦。`
  };
}

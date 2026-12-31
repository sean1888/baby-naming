// 精选女宝宝名字库
// 收录 44 组高品质、有真实诗词/典籍出处或现代极简美学的名字
// 外加 4 组近年高频爆款对照款（isPopular: true），方便开启/关闭「避开高频爆款字」时直观对比

export const POPULAR_CHARS = new Set([
  '梓', '萱', '涵', '桐', '沐', '汐', '诺', '语', '欣', '怡', '可', '馨', '晨', '熙', '玥', '嫣', '婉', '彤', '轩', '睿'
]);

export const STYLE_META = {
  all: { id: 'all', label: '全部风格' },
  poetry: { id: 'poetry', label: '诗词典故' },
  minimal: { id: 'minimal', label: '简约大气' },
  graceful: { id: 'graceful', label: '温婉雅致' },
  fresh: { id: 'fresh', label: '灵动清新' }
};

export const CURATED_NAMES = [
  // ============ 诗词典故 (poetry) ============
  {
    id: 'zhiwei',
    givenName: '知微',
    style: 'poetry',
    chars: [
      { char: '知', pinyin: 'zhī', base: 'zhi', tone: 1, strokes: 8, wuxing: '火', meaning: '通达事理、敏锐洞见' },
      { char: '微', pinyin: 'wēi', base: 'wei', tone: 1, strokes: 13, wuxing: '水', meaning: '精深细微、谦和克制' }
    ],
    sourceTitle: '《韩非子·说林上》',
    sourceQuote: '圣人见微以知萌，见端以知末。',
    interpretation: '见微知著，既含洞察力与定力，又不显张扬。幼时乖巧，成年后在学术或职场中尤为从容大气。',
    nicknames: ['微微', '小知', '知豆'],
    isPopular: false,
    homophoneNote: '声韵干净利落，无不良谐音；与去声姓氏（如杜、赵、宋）搭配尤显清亮。'
  },
  {
    id: 'qingyan',
    givenName: '清晏',
    style: 'poetry',
    chars: [
      { char: '清', pinyin: 'qīng', base: 'qing', tone: 1, strokes: 11, wuxing: '水', meaning: '澄澈明净、风骨清朗' },
      { char: '晏', pinyin: 'yàn', base: 'yan', tone: 4, strokes: 10, wuxing: '火', meaning: '天朗气清、安宁平和' }
    ],
    sourceTitle: '唐·郑锡《日中有王字赋》',
    sourceQuote: '河清海晏，时和岁丰。',
    interpretation: '取“海晏河清”之意，祝愿一生安稳顺遂、内心澄明。一平一仄收尾沉稳，极耐回味。',
    nicknames: ['晏晏', '清清', '小晏'],
    isPopular: false,
    homophoneNote: '注意“清晏”在部分南方方言中与“清淡”声韵略近，建议用家里方言多读几遍。'
  },
  {
    id: 'shuyao',
    givenName: '舒窈',
    style: 'poetry',
    chars: [
      { char: '舒', pinyin: 'shū', base: 'shu', tone: 1, strokes: 12, wuxing: '金', meaning: '从容舒展、心境开阔' },
      { char: '窈', pinyin: 'yǎo', base: 'yao', tone: 3, strokes: 10, wuxing: '火', meaning: '娴静深远、仪态美好' }
    ],
    sourceTitle: '《诗经·陈风·月出》',
    sourceQuote: '月出皎兮，佼人僚兮，舒窈纠兮。',
    interpretation: '月光下的从容与娴雅，自带古典书卷气；且“舒”字现代感强，不会显得陈旧。',
    nicknames: ['舒舒', '窈窈', '小月'],
    isPopular: false,
    homophoneNote: '“窈”字上声柔和，注意个别地区可能误读为 yōu，但本身是《诗经》高频美字，辨识度高。'
  },
  {
    id: 'wangshu',
    givenName: '望舒',
    style: 'poetry',
    chars: [
      { char: '望', pinyin: 'wàng', base: 'wang', tone: 4, strokes: 11, wuxing: '水', meaning: '仰望高远、心怀期许' },
      { char: '舒', pinyin: 'shū', base: 'shu', tone: 1, strokes: 12, wuxing: '金', meaning: '舒卷自在、温润宽和' }
    ],
    sourceTitle: '《楚辞·离骚》',
    sourceQuote: '前望舒使先驱兮，后飞廉使奔属。',
    interpretation: '望舒为中国神话中替月亮驾车的神明，象征光明、雅致与浪漫，极具辨识度且不落俗套。',
    nicknames: ['舒舒', '小月亮', '望望'],
    isPopular: false,
    homophoneNote: '声调去声转阴平，抑扬分明；无明显不良谐音。'
  },
  {
    id: 'lingyi',
    givenName: '令仪',
    style: 'poetry',
    chars: [
      { char: '令', pinyin: 'lìng', base: 'ling', tone: 4, strokes: 5, wuxing: '火', meaning: '美好善意、端方雅正' },
      { char: '仪', pinyin: 'yí', base: 'yi', tone: 2, strokes: 5, wuxing: '木', meaning: '仪态万方、知书达理' }
    ],
    sourceTitle: '《诗经·小雅·湛露》',
    sourceQuote: '岂弟君子，莫不令仪。',
    interpretation: '《诗经》正统吉语，笔画各仅 5 画，简净利落、写起来极轻松，长大后气质端庄大方。',
    nicknames: ['仪宝', '令令', '小仪'],
    isPopular: false,
    homophoneNote: '发音清脆，注意与部分姓氏连读时避免与“另一”混淆。'
  },
  {
    id: 'caiwei',
    givenName: '采薇',
    style: 'poetry',
    chars: [
      { char: '采', pinyin: 'cǎi', base: 'cai', tone: 3, strokes: 8, wuxing: '火', meaning: '神采飞扬、丰盈生机' },
      { char: '薇', pinyin: 'wēi', base: 'wei', tone: 1, strokes: 16, wuxing: '木', meaning: '蔷薇清芬、坚韧柔美' }
    ],
    sourceTitle: '《诗经·小雅·采薇》',
    sourceQuote: '昔我往矣，杨柳依依。今我来思，雨雪霏霏。',
    interpretation: '草木有情、诗意流转，既有田园清气，又含生命韧性。上声接阴平，读起来轻盈悦耳。',
    nicknames: ['薇薇', '小薇', '采采'],
    isPopular: false,
    homophoneNote: '“薇”字 16 画稍繁，搭配简画姓氏时疏密错落更好看。'
  },
  {
    id: 'huaijin',
    givenName: '怀瑾',
    style: 'poetry',
    chars: [
      { char: '怀', pinyin: 'huái', base: 'huai', tone: 2, strokes: 7, wuxing: '水', meaning: '胸怀宽广、心存善念' },
      { char: '瑾', pinyin: 'jǐn', base: 'jin', tone: 3, strokes: 15, wuxing: '火', meaning: '美玉温润、德才兼备' }
    ],
    sourceTitle: '《楚辞·九章·怀沙》',
    sourceQuote: '怀瑾握瑜兮，穷不知所示。',
    interpretation: '心怀美玉、珍重自爱。中性偏雅的书卷名，不甜腻，极适合陪伴一生。',
    nicknames: ['瑾宝', '小瑾', '怀怀'],
    isPopular: false,
    homophoneNote: '阳平接上声，尾音柔和；无明显不良谐音。'
  },
  {
    id: 'jingshu',
    givenName: '静姝',
    style: 'poetry',
    chars: [
      { char: '静', pinyin: 'jìng', base: 'jing', tone: 4, strokes: 14, wuxing: '金', meaning: '宁静致远、内心笃定' },
      { char: '姝', pinyin: 'shū', base: 'shu', tone: 1, strokes: 9, wuxing: '金', meaning: '美好柔婉、温润如玉' }
    ],
    sourceTitle: '《诗经·邶风·静女》',
    sourceQuote: '静女其姝，俟我于城隅。',
    interpretation: '娴静美好，经典但不烂大街。既有古典温婉，又有沉静自持的力量感。',
    nicknames: ['姝姝', '小静', '静宝'],
    isPopular: false,
    homophoneNote: '发音雅正，注意不要与“净书”混淆，日常读音很顺口。'
  },
  {
    id: 'siqi',
    givenName: '思齐',
    style: 'poetry',
    chars: [
      { char: '思', pinyin: 'sī', base: 'si', tone: 1, strokes: 9, wuxing: '金', meaning: '善思明辨、细腻通透' },
      { char: '齐', pinyin: 'qí', base: 'qi', tone: 2, strokes: 6, wuxing: '金', meaning: '见贤思齐、端庄齐整' }
    ],
    sourceTitle: '《论语·里仁》 / 《诗经·大雅》',
    sourceQuote: '见贤思齐焉；思齐大任，文王之母。',
    interpretation: '既出自《诗经》赞美贤德女性，又含《论语》向上生长之意，笔画简明、落落大方。',
    nicknames: ['齐齐', '思思', '小齐'],
    isPopular: false,
    homophoneNote: '平声相连但一阴一阳，清朗顺畅。'
  },
  {
    id: 'wanqing',
    givenName: '晚晴',
    style: 'poetry',
    chars: [
      { char: '晚', pinyin: 'wǎn', base: 'wan', tone: 3, strokes: 11, wuxing: '火', meaning: '从容不迫、温柔暮色' },
      { char: '晴', pinyin: 'qíng', base: 'qing', tone: 2, strokes: 12, wuxing: '火', meaning: '雨过天晴、明朗乐观' }
    ],
    sourceTitle: '唐·李商隐《晚晴》',
    sourceQuote: '天意怜幽草，人间重晚晴。',
    interpretation: '雨后初晴的霞光意境，画面感极强，温柔中带着明朗与治愈感。',
    nicknames: ['晴晴', '小晴', '晚晚'],
    isPopular: false,
    homophoneNote: '上声接阳平，起承自然，普通话和多数方言都很动听。'
  },
  {
    id: 'shuying',
    givenName: '疏影',
    style: 'poetry',
    chars: [
      { char: '疏', pinyin: 'shū', base: 'shu', tone: 1, strokes: 12, wuxing: '金', meaning: '疏朗通透、自在清逸' },
      { char: '影', pinyin: 'yǐng', base: 'ying', tone: 3, strokes: 15, wuxing: '土', meaning: '光影翩跹、诗画意韵' }
    ],
    sourceTitle: '宋·林逋《山园小梅》',
    sourceQuote: '疏影横斜水清浅，暗香浮动月黄昏。',
    interpretation: '千古咏梅名句，气质清绝疏朗，自带高级留白感。',
    nicknames: ['小影', '疏疏', '梅子'],
    isPopular: false,
    homophoneNote: '意象偏清冷文艺，部分长辈可能觉得“疏”字略带距离感，建议家庭内部先对齐偏好。'
  },
  {
    id: 'xinghui',
    givenName: '星回',
    style: 'poetry',
    chars: [
      { char: '星', pinyin: 'xīng', base: 'xing', tone: 1, strokes: 9, wuxing: '火', meaning: '星辰璀璨、心怀光亮' },
      { char: '回', pinyin: 'huí', base: 'hui', tone: 2, strokes: 6, wuxing: '水', meaning: '岁序更新、生生不息' }
    ],
    sourceTitle: '《礼记·月令》',
    sourceQuote: '日穷于次，月穷于纪，星回于天。',
    interpretation: '星辰流转、万象更新，很适合年底或岁首出生的女宝宝，既宏大又清雅，笔画简洁。',
    nicknames: ['星星', '小回', '星宝'],
    isPopular: false,
    homophoneNote: '发音清越，无不良谐音，极少重名。'
  },

  // ============ 简约大气 (minimal) ============
  {
    id: 'anlan',
    givenName: '安澜',
    style: 'minimal',
    chars: [
      { char: '安', pinyin: 'ān', base: 'an', tone: 1, strokes: 6, wuxing: '土', meaning: '安稳泰然、岁岁平安' },
      { char: '澜', pinyin: 'lán', base: 'lan', tone: 2, strokes: 15, wuxing: '水', meaning: '波澜壮阔、气度从容' }
    ],
    sourceTitle: '南朝·王融《曲水诗序》',
    sourceQuote: '河海安澜，天地清宁。',
    interpretation: '既有“平安顺遂”的质朴祝福，又有“水波安澜”的开阔格局，大方耐看，毫无幼态感。',
    nicknames: ['安安', '澜澜', '小安'],
    isPopular: false,
    homophoneNote: '注意姓氏若为“杜”，“杜安澜”读起来非常开阔响亮；避免与“暗蓝”混读。'
  },
  {
    id: 'mingzhao',
    givenName: '明昭',
    style: 'minimal',
    chars: [
      { char: '明', pinyin: 'míng', base: 'ming', tone: 2, strokes: 8, wuxing: '火', meaning: '明朗通透、慧心明辨' },
      { char: '昭', pinyin: 'zhāo', base: 'zhao', tone: 1, strokes: 9, wuxing: '火', meaning: '光明昭著、坦荡大方' }
    ],
    sourceTitle: '《诗经·大雅·云汉》',
    sourceQuote: '昭回于天，明德惟馨。',
    interpretation: '阳光坦荡、明亮大方，字形方正对称（8画+9画），自带现代独立女性的从容气场。',
    nicknames: ['昭昭', '明明', '小昭'],
    isPopular: false,
    homophoneNote: '阳平转阴平，开口度大、声音响亮，无不良谐音。'
  },
  {
    id: 'jiahe',
    givenName: '嘉禾',
    style: 'minimal',
    chars: [
      { char: '嘉', pinyin: 'jiā', base: 'jia', tone: 1, strokes: 14, wuxing: '木', meaning: '嘉美良善、赞誉有加' },
      { char: '禾', pinyin: 'hé', base: 'he', tone: 2, strokes: 5, wuxing: '木', meaning: '禾苗丰茂、衣食丰足' }
    ],
    sourceTitle: '《尚书·微子之命》',
    sourceQuote: '唐叔得禾，异亩同颖，献诸天子，名之曰嘉禾。',
    interpretation: '古人以“嘉禾”为吉祥丰收之瑞，朴素而大气，繁简搭配（14画+5画）书写极有韵律。',
    nicknames: ['禾禾', '嘉嘉', '小禾苗'],
    isPopular: false,
    homophoneNote: '与“家和”谐音，寓意“家和万事兴”，是难得的正向好谐音。'
  },
  {
    id: 'shuyun',
    givenName: '书昀',
    style: 'minimal',
    chars: [
      { char: '书', pinyin: 'shū', base: 'shu', tone: 1, strokes: 4, wuxing: '金', meaning: '知书达理、温润沉静' },
      { char: '昀', pinyin: 'yún', base: 'yun', tone: 2, strokes: 8, wuxing: '火', meaning: '日光和煦、温暖明朗' }
    ],
    sourceTitle: '《玉篇》',
    sourceQuote: '昀，日光也。',
    interpretation: '笔画极简（4画+8画），书香伴日光，既有知识分子的清爽感，又温暖好记。',
    nicknames: ['昀昀', '书书', '小昀'],
    isPopular: false,
    homophoneNote: '注意“昀”字读 yún（阳平），并非生僻字但偶有人不确认读音，可提前和家人确认。'
  },
  {
    id: 'yian',
    givenName: '亦安',
    style: 'minimal',
    chars: [
      { char: '亦', pinyin: 'yì', base: 'yi', tone: 4, strokes: 6, wuxing: '土', meaning: '不凡亦从容、留白自在' },
      { char: '安', pinyin: 'ān', base: 'an', tone: 1, strokes: 6, wuxing: '土', meaning: '岁岁平安、心安之处' }
    ],
    sourceTitle: '现代极简审美 · 宋词化用',
    sourceQuote: '此心安处是吾乡。',
    interpretation: '两字各 6 画，极简克制却极有力量，不论写在校牌、简历还是名片上都非常高级。',
    nicknames: ['安安', '小亦', '安宝'],
    isPopular: false,
    homophoneNote: '若姓氏也是去声（如杜亦安 dù yì ān），连着两个去声后接阴平，读起来干脆利落。'
  },
  {
    id: 'changning',
    givenName: '长宁',
    style: 'minimal',
    chars: [
      { char: '长', pinyin: 'cháng', base: 'chang', tone: 2, strokes: 4, wuxing: '火', meaning: '长久绵延、细水长流' },
      { char: '宁', pinyin: 'níng', base: 'ning', tone: 2, strokes: 5, wuxing: '火', meaning: '宁静致远、安康顺遂' }
    ],
    sourceTitle: '《汉书·礼乐志》',
    sourceQuote: '四海长宁，万物咸熙。',
    interpretation: '仅 4 画 + 5 画，大气古朴、不扭捏。祝福孩子一生安宁长乐，长辈和年轻人都会很喜欢。',
    nicknames: ['宁宁', '小宁', '安宁'],
    isPopular: false,
    homophoneNote: '注意“长”为多音字（cháng/zhǎng），但在“长宁”中固定读 cháng，且与上海长宁区同名。'
  },
  {
    id: 'suian',
    givenName: '岁安',
    style: 'minimal',
    chars: [
      { char: '岁', pinyin: 'suì', base: 'sui', tone: 4, strokes: 6, wuxing: '土', meaning: '岁序更迭、年华丰盈' },
      { char: '安', pinyin: 'ān', base: 'an', tone: 1, strokes: 6, wuxing: '土', meaning: '平安喜乐、稳妥顺心' }
    ],
    sourceTitle: '古吉语',
    sourceQuote: '岁岁常欢愉，年年皆胜意。',
    interpretation: '干净温暖的现代极简名，特别适合年末岁初诞生的宝宝，纪念感与祝福感并存。',
    nicknames: ['岁岁', '安安', '小岁'],
    isPopular: false,
    homophoneNote: '发音明快，去声接阴平收尾自然。'
  },
  {
    id: 'shiyi',
    givenName: '时宜',
    style: 'minimal',
    chars: [
      { char: '时', pinyin: 'shí', base: 'shi', tone: 2, strokes: 7, wuxing: '火', meaning: '顺应天时、不疾不徐' },
      { char: '宜', pinyin: 'yí', base: 'yi', tone: 2, strokes: 8, wuxing: '木', meaning: '恰如其分、万事皆宜' }
    ],
    sourceTitle: '《礼记·中庸》',
    sourceQuote: '时措之宜也。',
    interpretation: '“一切恰逢其时，万事皆宜”，字形简洁端正，既有现代高级感，又藏着温柔的祝福。',
    nicknames: ['宜宝', '一一', '小时'],
    isPopular: false,
    homophoneNote: '因热门影视剧角色知名度略高，若介意撞名可优先考虑「颂宜」或「令仪」。'
  },
  {
    id: 'zhixu',
    givenName: '知许',
    style: 'minimal',
    chars: [
      { char: '知', pinyin: 'zhī', base: 'zhi', tone: 1, strokes: 8, wuxing: '火', meaning: '知书明理、通透清醒' },
      { char: '许', pinyin: 'xǔ', base: 'xu', tone: 3, strokes: 6, wuxing: '木', meaning: '期许美好、言出必行' }
    ],
    sourceTitle: '《说文解字》 · 现代雅词',
    sourceQuote: '知其所行，许以嘉期。',
    interpretation: '理性与温柔兼具，笔画简净（8画+6画），阴平接上声读起来很有呼吸感。',
    nicknames: ['许许', '小知', '知知'],
    isPopular: false,
    homophoneNote: '若姓氏为“许”则不建议重复；搭配其他姓氏非常清雅。'
  },
  {
    id: 'yuan',
    givenName: '予安',
    style: 'minimal',
    chars: [
      { char: '予', pinyin: 'yǔ', base: 'yu', tone: 3, strokes: 4, wuxing: '土', meaning: '赐予善意、大方宽和' },
      { char: '安', pinyin: 'ān', base: 'an', tone: 1, strokes: 6, wuxing: '土', meaning: '心安自足、一生平安' }
    ],
    sourceTitle: '古雅祝福语',
    sourceQuote: '予你一世安澜。',
    interpretation: '4画+6画极简耐写，音韵如轻风拂过，长大后自带沉静可靠的个人气质。',
    nicknames: ['安安', '予宝', '小安'],
    isPopular: false,
    homophoneNote: '注意“予”在人名中多读 yǔ（上声），简洁好听。'
  },
  {
    id: 'qinghe',
    givenName: '清和',
    style: 'minimal',
    chars: [
      { char: '清', pinyin: 'qīng', base: 'qing', tone: 1, strokes: 11, wuxing: '水', meaning: '清澈坦荡、不染尘埃' },
      { char: '和', pinyin: 'hé', base: 'he', tone: 2, strokes: 8, wuxing: '水', meaning: '温润平和、和气致祥' }
    ],
    sourceTitle: '南朝·谢灵运《游赤石进帆海》',
    sourceQuote: '首夏犹清和，芳草亦未歇。',
    interpretation: '清朗而平和，不偏激不柔弱，老少咸宜的经典大方之选。',
    nicknames: ['和和', '清清', '小和'],
    isPopular: false,
    homophoneNote: '无不良谐音，注意“清河”为常见地名，谐音清爽无碍。'
  },

  // ============ 温婉雅致 (graceful) ============
  {
    id: 'suxin',
    givenName: '素心',
    style: 'graceful',
    chars: [
      { char: '素', pinyin: 'sù', base: 'su', tone: 4, strokes: 10, wuxing: '金', meaning: '质朴纯粹、本色清雅' },
      { char: '心', pinyin: 'xīn', base: 'xin', tone: 1, strokes: 4, wuxing: '金', meaning: '澄澈初心、细腻温柔' }
    ],
    sourceTitle: '晋·陶渊明《移居》',
    sourceQuote: '闻多素心人，乐与数晨夕。',
    interpretation: '陶渊明笔下“素心人”指心地纯洁质朴的知己，静雅如兰，一生守得住本心。',
    nicknames: ['心心', '素素', '小心肝'],
    isPopular: false,
    homophoneNote: '去声接阴平，干净纯粹；无不良谐音。'
  },
  {
    id: 'yunshu',
    givenName: '云舒',
    style: 'graceful',
    chars: [
      { char: '云', pinyin: 'yún', base: 'yun', tone: 2, strokes: 4, wuxing: '水', meaning: '轻盈自在、高远从容' },
      { char: '舒', pinyin: 'shū', base: 'shu', tone: 1, strokes: 12, wuxing: '金', meaning: '舒展坦然、无忧无虑' }
    ],
    sourceTitle: '明·洪应明《菜根谭》',
    sourceQuote: '宠辱不惊，闲看庭前花开花落；去留无意，漫随天外云卷云舒。',
    interpretation: '自带松弛感与好心态的祝福，读来如云朵般舒展温柔。',
    nicknames: ['云朵', '舒舒', '小云'],
    isPopular: false,
    homophoneNote: '阳平接阴平，非常顺口，男女老少都易读易记。'
  },
  {
    id: 'songyi',
    givenName: '颂宜',
    style: 'graceful',
    chars: [
      { char: '颂', pinyin: 'sòng', base: 'song', tone: 4, strokes: 10, wuxing: '木', meaning: '雅正歌颂、温厚有礼' },
      { char: '宜', pinyin: 'yí', base: 'yi', tone: 2, strokes: 8, wuxing: '木', meaning: '宜室宜家、安适妥帖' }
    ],
    sourceTitle: '《诗经·大雅·烝民》',
    sourceQuote: '吉甫作诵，穆如清风。',
    interpretation: '端庄温润又有古意，去声转阳平抑扬得当，重名率极低。',
    nicknames: ['宜宜', '颂宝', '小宜'],
    isPopular: false,
    homophoneNote: '发音清晰稳重，不易撞名。'
  },
  {
    id: 'yanci',
    givenName: '砚辞',
    style: 'graceful',
    chars: [
      { char: '砚', pinyin: 'yàn', base: 'yan', tone: 4, strokes: 9, wuxing: '土', meaning: '笔墨书香、沉稳有度' },
      { char: '辞', pinyin: 'cí', base: 'ci', tone: 2, strokes: 13, wuxing: '金', meaning: '文采斐然、言辞优雅' }
    ],
    sourceTitle: '宋·苏轼《次韵子由书李伯时所藏韩干马》',
    sourceQuote: '少陵翰墨无形画，韩干丹青不语诗。',
    interpretation: '浓厚而不晦涩的书卷气，雅致克制，成年后极显品味与底蕴。',
    nicknames: ['辞宝', '小砚', '砚砚'],
    isPopular: false,
    homophoneNote: '与“言辞”谐音，正向儒雅。'
  },
  {
    id: 'shuyi',
    givenName: '书意',
    style: 'graceful',
    chars: [
      { char: '书', pinyin: 'shū', base: 'shu', tone: 1, strokes: 4, wuxing: '金', meaning: '诗书传家、温雅知礼' },
      { char: '意', pinyin: 'yì', base: 'yi', tone: 4, strokes: 13, wuxing: '土', meaning: '意趣盎然、称心如意' }
    ],
    sourceTitle: '宋·陆游《冬夜读书示子聿》',
    sourceQuote: '纸上得来终觉浅，绝知此事要躬行。',
    interpretation: '既有书卷意趣，又含“顺心如意”的吉祥寓意，4画+13画对比优美。',
    nicknames: ['意宝', '一一', '小书'],
    isPopular: false,
    homophoneNote: '阴平接去声，尾音落得稳当，无不良谐音。'
  },
  {
    id: 'ruzhuo',
    givenName: '如琢',
    style: 'graceful',
    chars: [
      { char: '如', pinyin: 'rú', base: 'ru', tone: 2, strokes: 6, wuxing: '金', meaning: '温婉如玉、从心所欲' },
      { char: '琢', pinyin: 'zhuó', base: 'zhuo', tone: 2, strokes: 12, wuxing: '火', meaning: '精雕细琢、玉汝于成' }
    ],
    sourceTitle: '《诗经·卫风·淇奥》',
    sourceQuote: '有匪君子，如切如磋，如琢如磨。',
    interpretation: '出自《诗经》名篇，寓意如美玉般细细雕琢成器，温雅之中带着笃实。',
    nicknames: ['琢宝', '如如', '小玉'],
    isPopular: false,
    homophoneNote: '“琢”在成语与人名中读 zhuó，注意与北方口语“琢磨(zuó)”区分。'
  },
  {
    id: 'xiangwan',
    givenName: '向晚',
    style: 'graceful',
    chars: [
      { char: '向', pinyin: 'xiàng', base: 'xiang', tone: 4, strokes: 6, wuxing: '水', meaning: '心向光明、志趣高洁' },
      { char: '晚', pinyin: 'wǎn', base: 'wan', tone: 3, strokes: 11, wuxing: '火', meaning: '暮色温柔、宁静惬意' }
    ],
    sourceTitle: '唐·李商隐《乐游原》',
    sourceQuote: '向晚意不适，驱车登古原。夕阳无限好，只是近黄昏。',
    interpretation: '极具画面感与温柔底色，读起来轻柔舒缓，很有江南书香感。',
    nicknames: ['晚晚', '向向', '小晚'],
    isPopular: false,
    homophoneNote: '注意部分长辈可能会联想原诗后半句，若家里介意诗句情绪可优先选「晚晴」。'
  },
  {
    id: 'ciying',
    givenName: '辞盈',
    style: 'graceful',
    chars: [
      { char: '辞', pinyin: 'cí', base: 'ci', tone: 2, strokes: 13, wuxing: '金', meaning: '清辞丽句、才情出众' },
      { char: '盈', pinyin: 'yíng', base: 'ying', tone: 2, strokes: 9, wuxing: '水', meaning: '丰盈满月、笑意盈盈' }
    ],
    sourceTitle: '汉·《古诗十九首》',
    sourceQuote: '盈盈一水间，脉脉不得语。',
    interpretation: '才华与丰盈并具，温柔而不柔弱，极少撞名。',
    nicknames: ['盈盈', '小盈', '辞辞'],
    isPopular: false,
    homophoneNote: '阳平相连，声调舒缓柔和。'
  },
  {
    id: 'lanting',
    givenName: '兰亭',
    style: 'graceful',
    chars: [
      { char: '兰', pinyin: 'lán', base: 'lan', tone: 2, strokes: 5, wuxing: '木', meaning: '空谷幽兰、高洁芬芳' },
      { char: '亭', pinyin: 'tíng', base: 'ting', tone: 2, strokes: 9, wuxing: '火', meaning: '亭亭玉立、端庄清秀' }
    ],
    sourceTitle: '晋·王羲之《兰亭集序》',
    sourceQuote: '此地有崇山峻岭，茂林修竹，又有清流激湍，映带左右。',
    interpretation: '兼具幽兰之芳与名帖之雅，字形简秀（5画+9画），清丽大方。',
    nicknames: ['亭亭', '兰宝', '小亭'],
    isPopular: false,
    homophoneNote: '文化辨识度高，读音清亮悦耳。'
  },
  {
    id: 'qichi',
    givenName: '栖迟',
    style: 'graceful',
    chars: [
      { char: '栖', pinyin: 'qī', base: 'qi', tone: 1, strokes: 10, wuxing: '木', meaning: '良禽择木、安然栖居' },
      { char: '迟', pinyin: 'chí', base: 'chi', tone: 2, strokes: 7, wuxing: '金', meaning: '春日迟迟、不慌不忙' }
    ],
    sourceTitle: '《诗经·陈风·衡门》',
    sourceQuote: '衡门之下，可以栖迟。',
    interpretation: '祝愿孩子不必焦虑内卷，拥有从容游息、自在生活的人生底气。',
    nicknames: ['迟迟', '栖宝', '小迟'],
    isPopular: false,
    homophoneNote: '发音清雅独特，注意部分长辈可能对“迟”字有“迟到”联想，可先沟通。'
  },

  // ============ 灵动清新 (fresh) ============
  {
    id: 'wenxi',
    givenName: '闻溪',
    style: 'fresh',
    chars: [
      { char: '闻', pinyin: 'wén', base: 'wen', tone: 2, strokes: 9, wuxing: '水', meaning: '博闻明辨、声誉清美' },
      { char: '溪', pinyin: 'xī', base: 'xi', tone: 1, strokes: 13, wuxing: '水', meaning: '清溪潺潺、灵动澄澈' }
    ],
    sourceTitle: '唐·王维《青溪》',
    sourceQuote: '言入黄花川，每逐青溪水。',
    interpretation: '听见山间清溪流淌，既有自然灵气，又有听觉上的清脆美感，比常见“汐”字更高级耐看。',
    nicknames: ['溪溪', '小溪', '闻宝'],
    isPopular: false,
    homophoneNote: '阳平转阴平，清脆灵动；无不良谐音。'
  },
  {
    id: 'chuji',
    givenName: '初霁',
    style: 'fresh',
    chars: [
      { char: '初', pinyin: 'chū', base: 'chu', tone: 1, strokes: 7, wuxing: '金', meaning: '初心如雪、万物伊始' },
      { char: '霁', pinyin: 'jì', base: 'ji', tone: 4, strokes: 14, wuxing: '水', meaning: '雨雪初晴、光风霁月' }
    ],
    sourceTitle: '唐·王维《积雨辋川庄作》',
    sourceQuote: '雨中草色绿堪染，水上桃花红欲然。',
    interpretation: '雨后或雪后初晴的清透空气感，寓意新生带来明朗希望，清冷又明快。',
    nicknames: ['初初', '小霁', '霁宝'],
    isPopular: false,
    homophoneNote: '“霁”读 jì（去声），近年审美极佳且重名率远低于“汐/涵”。'
  },
  {
    id: 'nanxing',
    givenName: '南星',
    style: 'fresh',
    chars: [
      { char: '南', pinyin: 'nán', base: 'nan', tone: 2, strokes: 9, wuxing: '火', meaning: '向阳温暖、和风南来' },
      { char: '星', pinyin: 'xīng', base: 'xing', tone: 1, strokes: 9, wuxing: '火', meaning: '星光闪耀、明亮灵动' }
    ],
    sourceTitle: '宋·朱熹《春日》意象化用',
    sourceQuote: '南风熏兮，星汉灿烂。',
    interpretation: '温暖的南风与清亮的星辰，笔画工整（9画+9画），明媚生动、朗朗上口。',
    nicknames: ['星星', '南南', '小南'],
    isPopular: false,
    homophoneNote: '阳平接阴平，声调明朗上扬；注意“天南星”为中药名，日常极少引起误解。'
  },
  {
    id: 'qingwu',
    givenName: '青梧',
    style: 'fresh',
    chars: [
      { char: '青', pinyin: 'qīng', base: 'qing', tone: 1, strokes: 8, wuxing: '金', meaning: '青翠长青、生机盎然' },
      { char: '梧', pinyin: 'wú', base: 'wu', tone: 2, strokes: 11, wuxing: '木', meaning: '凤栖梧桐、高洁挺拔' }
    ],
    sourceTitle: '《诗经·大雅·卷阿》',
    sourceQuote: '凤凰鸣矣，于彼高冈。梧桐生矣，于彼朝阳。',
    interpretation: '避开高频“桐”字，用“梧”取凤栖梧桐之吉意，搭配“青”字更显清新挺拔。',
    nicknames: ['梧宝', '青青', '小梧'],
    isPopular: false,
    homophoneNote: '阴平转阳平，干净清朗，无不良谐音。'
  },
  {
    id: 'tinglan',
    givenName: '听澜',
    style: 'fresh',
    chars: [
      { char: '听', pinyin: 'tīng', base: 'ting', tone: 1, strokes: 7, wuxing: '火', meaning: '善听知音、通透敏锐' },
      { char: '澜', pinyin: 'lán', base: 'lan', tone: 2, strokes: 15, wuxing: '水', meaning: '清波微澜、生机流转' }
    ],
    sourceTitle: '宋·范仲淹《岳阳楼记》意境',
    sourceQuote: '上下天光，一碧万顷，微澜不惊。',
    interpretation: '动静结合，既有听风观水的好奇与灵气，又有宽广沉静的胸怀。',
    nicknames: ['澜澜', '听听', '小澜'],
    isPopular: false,
    homophoneNote: '7画+15画，繁简有致，读音清亮。'
  },
  {
    id: 'zhaoxue',
    givenName: '照雪',
    style: 'fresh',
    chars: [
      { char: '照', pinyin: 'zhào', base: 'zhao', tone: 4, strokes: 13, wuxing: '火', meaning: '映照光明、温暖澄明' },
      { char: '雪', pinyin: 'xuě', base: 'xue', tone: 3, strokes: 11, wuxing: '水', meaning: '冰清玉洁、纯粹灵秀' }
    ],
    sourceTitle: '唐·祖咏《终南望余雪》',
    sourceQuote: '林表明霁色，城中增暮寒。',
    interpretation: '阳光照在初雪上，既洁净又温暖，尤其适合秋冬出生的女宝宝，清甜而不腻。',
    nicknames: ['雪宝', '小雪', '照照'],
    isPopular: false,
    homophoneNote: '去声接上声，抑扬清晰；若宝宝生于冬季更具纪念意义。'
  },
  {
    id: 'zhenxi',
    givenName: '枕溪',
    style: 'fresh',
    chars: [
      { char: '枕', pinyin: 'zhěn', base: 'zhen', tone: 3, strokes: 8, wuxing: '木', meaning: '安然惬意、诗意栖居' },
      { char: '溪', pinyin: 'xī', base: 'xi', tone: 1, strokes: 13, wuxing: '水', meaning: '清泉溪流、灵秀自在' }
    ],
    sourceTitle: '唐·白居易《池上》意境',
    sourceQuote: '山僧对棋坐，局上竹阴清；枕石漱清流。',
    interpretation: '枕水听溪，松弛又清灵，极富画面感，且几乎零撞名。',
    nicknames: ['溪宝', '小溪', '枕枕'],
    isPopular: false,
    homophoneNote: '上声接阴平，声调柔和轻盈。'
  },
  {
    id: 'lean',
    givenName: '乐安',
    style: 'fresh',
    chars: [
      { char: '乐', pinyin: 'lè', base: 'le', tone: 4, strokes: 5, wuxing: '火', meaning: '喜乐明朗、心境豁达' },
      { char: '安', pinyin: 'ān', base: 'an', tone: 1, strokes: 6, wuxing: '土', meaning: '安康顺遂、无忧无虑' }
    ],
    sourceTitle: '《汉乐府》吉语',
    sourceQuote: '长乐未央，岁岁安康。',
    interpretation: '最直接美好的祝福：快乐与平安。5画+6画极为清爽，明快阳光。',
    nicknames: ['乐乐', '安安', '小乐'],
    isPopular: false,
    homophoneNote: '注意“乐”为多音字（lè/yuè），在“乐安”中读 lè，简单明快。'
  },
  {
    id: 'jianwei',
    givenName: '见微',
    style: 'fresh',
    chars: [
      { char: '见', pinyin: 'jiàn', base: 'jian', tone: 4, strokes: 4, wuxing: '木', meaning: '远见卓识、明眸善睐' },
      { char: '微', pinyin: 'wēi', base: 'wei', tone: 1, strokes: 13, wuxing: '水', meaning: '细微之处、清风微澜' }
    ],
    sourceTitle: '《吕氏春秋》',
    sourceQuote: '见微以知萌，见端以知末。',
    interpretation: '与「知微」同源而更显灵动现代，4画+13画对比鲜明，去声转阴平清脆好听。',
    nicknames: ['微微', '小微', '见宝'],
    isPopular: false,
    homophoneNote: '发音爽利，无不良谐音。'
  },
  {
    id: 'shuntong',
    givenName: '初禾',
    style: 'fresh',
    chars: [
      { char: '初', pinyin: 'chū', base: 'chu', tone: 1, strokes: 7, wuxing: '金', meaning: '如初之喜、澄澈新生' },
      { char: '禾', pinyin: 'hé', base: 'he', tone: 2, strokes: 5, wuxing: '木', meaning: '新苗向阳、丰足生长' }
    ],
    sourceTitle: '自然意象 · 现代审美',
    sourceQuote: '初日照新禾，清露润芳年。',
    interpretation: '清新自然、朝气蓬勃，笔画简单好写（7画+5画），完全不挑姓氏。',
    nicknames: ['禾禾', '初初', '小苗'],
    isPopular: false,
    homophoneNote: '阴平接阳平，明朗悦耳，几乎不撞名。'
  },
  {
    id: 'ruoxu',
    givenName: '若虚',
    style: 'poetry',
    chars: [
      { char: '若', pinyin: 'ruò', base: 'ruo', tone: 4, strokes: 8, wuxing: '木', meaning: '温润如玉、气度闲适' },
      { char: '虚', pinyin: 'xū', base: 'xu', tone: 1, strokes: 11, wuxing: '水', meaning: '虚怀若谷、包容通达' }
    ],
    sourceTitle: '《老子》 / 《史记》',
    sourceQuote: '良贾深藏若虚，君子盛德容貌若愚。',
    interpretation: '取“怀若谷、藏若虚”的谦和智慧，清雅有风骨，非常适合书香氛围。',
    nicknames: ['若若', '小若', '虚宝'],
    isPopular: false,
    homophoneNote: '去声接阴平，干净有辨识度；若部分长辈介意“虚”字，可替换为「若素」。'
  },

  // ============ 近年高频爆款对照款 (isPopular: true，默认过滤，关闭开关后可见) ============
  {
    id: 'pop_zixuan',
    givenName: '梓萱',
    style: 'graceful',
    chars: [
      { char: '梓', pinyin: 'zǐ', base: 'zi', tone: 3, strokes: 11, wuxing: '木', meaning: '生机勃勃、故里桑梓' },
      { char: '萱', pinyin: 'xuān', base: 'xuan', tone: 1, strokes: 12, wuxing: '木', meaning: '忘忧草、喜乐无忧' }
    ],
    sourceTitle: '近年高频热门组合（对照参考）',
    sourceQuote: '焉得谖草，言树之背。',
    interpretation: '寓意本身很好，但“梓、萱”位列近五年新生儿最高频用字前列，幼儿园与小学阶段重名率极高。',
    nicknames: ['萱萱', '小梓'],
    isPopular: true,
    homophoneNote: '高频爆款字组合，建议开启「避开高频爆款字」以获得更有辨识度的名字。'
  },
  {
    id: 'pop_yutong',
    givenName: '语桐',
    style: 'fresh',
    chars: [
      { char: '语', pinyin: 'yǔ', base: 'yu', tone: 3, strokes: 9, wuxing: '木', meaning: '出口成章、温声细语' },
      { char: '桐', pinyin: 'tóng', base: 'tong', tone: 2, strokes: 10, wuxing: '木', meaning: '梧桐栖凤、吉祥清雅' }
    ],
    sourceTitle: '近年高频热门组合（对照参考）',
    sourceQuote: '凤栖梧桐，语笑嫣然。',
    interpretation: '读音好听、意象清秀，但与“雨彤、羽桐、语彤”同音撞名率非常高。',
    nicknames: ['桐桐', '小语'],
    isPopular: true,
    homophoneNote: '同音字组合（雨彤/语桐/羽桐）在 2020 年后新生儿中重名率居前。'
  },
  {
    id: 'pop_muxi',
    givenName: '沐汐',
    style: 'fresh',
    chars: [
      { char: '沐', pinyin: 'mù', base: 'mu', tone: 4, strokes: 7, wuxing: '水', meaning: '如沐春风、温润滋养' },
      { char: '汐', pinyin: 'xī', base: 'xi', tone: 1, strokes: 6, wuxing: '水', meaning: '晚潮汐水、灵动轻盈' }
    ],
    sourceTitle: '近年高频热门组合（对照参考）',
    sourceQuote: '如沐春风，潮汐有信。',
    interpretation: '笔画简单、画风轻盈，但“沐、汐”是近三年增长最快的高频网红字，容易与同龄人撞名。',
    nicknames: ['汐汐', '沐沐'],
    isPopular: true,
    homophoneNote: '高频网红字组合，同班易遇到“沐汐、沐希、慕熙”等近似读音。'
  },
  {
    id: 'pop_yinuo',
    givenName: '一诺',
    style: 'minimal',
    chars: [
      { char: '一', pinyin: 'yī', base: 'yi', tone: 1, strokes: 1, wuxing: '土', meaning: '纯粹专一、初心不改' },
      { char: '诺', pinyin: 'nuò', base: 'nuo', tone: 4, strokes: 10, wuxing: '火', meaning: '一诺千金、守信重义' }
    ],
    sourceTitle: '《史记·季布栾布列传》 · 高频热门对照',
    sourceQuote: '得黄金百斤，不如得季布一诺。',
    interpretation: '寓意大方极佳，但“一诺/依诺/艺诺”在近五年全国新生儿登记中长期位居前十，重名概率高。',
    nicknames: ['诺诺', '一一'],
    isPopular: true,
    homophoneNote: '全国热门榜前列，若不介意重名则音义俱佳；想降低重名率可看「允执」「知许」。'
  }
];

// 常用单字补充词典（用于「自由试评」模式中对任意常见字给出更精准的读音/笔画/五行估算）
export const EXTRA_CHAR_DICT = {
  '安': { pinyin: 'ān', base: 'an', tone: 1, strokes: 6, wuxing: '土', meaning: '平安泰然' },
  '宁': { pinyin: 'níng', base: 'ning', tone: 2, strokes: 5, wuxing: '火', meaning: '宁静致远' },
  '知': { pinyin: 'zhī', base: 'zhi', tone: 1, strokes: 8, wuxing: '火', meaning: '通达明辨' },
  '微': { pinyin: 'wēi', base: 'wei', tone: 1, strokes: 13, wuxing: '水', meaning: '见微知著' },
  '清': { pinyin: 'qīng', base: 'qing', tone: 1, strokes: 11, wuxing: '水', meaning: '澄澈明净' },
  '晏': { pinyin: 'yàn', base: 'yan', tone: 4, strokes: 10, wuxing: '火', meaning: '安宁和乐' },
  '舒': { pinyin: 'shū', base: 'shu', tone: 1, strokes: 12, wuxing: '金', meaning: '从容舒展' },
  '宜': { pinyin: 'yí', base: 'yi', tone: 2, strokes: 8, wuxing: '木', meaning: '恰如其分' },
  '禾': { pinyin: 'hé', base: 'he', tone: 2, strokes: 5, wuxing: '木', meaning: '丰茂向阳' },
  '嘉': { pinyin: 'jiā', base: 'jia', tone: 1, strokes: 14, wuxing: '木', meaning: '美好良善' },
  '明': { pinyin: 'míng', base: 'ming', tone: 2, strokes: 8, wuxing: '火', meaning: '明朗通透' },
  '昭': { pinyin: 'zhāo', base: 'zhao', tone: 1, strokes: 9, wuxing: '火', meaning: '光明坦荡' },
  '溪': { pinyin: 'xī', base: 'xi', tone: 1, strokes: 13, wuxing: '水', meaning: '灵动清澈' },
  '澜': { pinyin: 'lán', base: 'lan', tone: 2, strokes: 15, wuxing: '水', meaning: '开阔从容' },
  '星': { pinyin: 'xīng', base: 'xing', tone: 1, strokes: 9, wuxing: '火', meaning: '璀璨光亮' },
  '月': { pinyin: 'yuè', base: 'yue', tone: 4, strokes: 4, wuxing: '木', meaning: '皎洁温柔' },
  '晴': { pinyin: 'qíng', base: 'qing', tone: 2, strokes: 12, wuxing: '火', meaning: '明朗乐观' },
  '雪': { pinyin: 'xuě', base: 'xue', tone: 3, strokes: 11, wuxing: '水', meaning: '纯净清雅' },
  '云': { pinyin: 'yún', base: 'yun', tone: 2, strokes: 4, wuxing: '水', meaning: '自在轻盈' },
  '书': { pinyin: 'shū', base: 'shu', tone: 1, strokes: 4, wuxing: '金', meaning: '书香雅意' },
  '诗': { pinyin: 'shī', base: 'shi', tone: 1, strokes: 8, wuxing: '金', meaning: '诗意浪漫' },
  '画': { pinyin: 'huà', base: 'hua', tone: 4, strokes: 8, wuxing: '土', meaning: '如诗如画' },
  '雅': { pinyin: 'yǎ', base: 'ya', tone: 3, strokes: 12, wuxing: '木', meaning: '端庄雅正' },
  '静': { pinyin: 'jìng', base: 'jing', tone: 4, strokes: 14, wuxing: '金', meaning: '宁静沉稳' },
  '初': { pinyin: 'chū', base: 'chu', tone: 1, strokes: 7, wuxing: '金', meaning: '初心新生' },
  '念': { pinyin: 'niàn', base: 'nian', tone: 4, strokes: 8, wuxing: '火', meaning: '心怀思念' },
  '悠': { pinyin: 'yōu', base: 'you', tone: 1, strokes: 11, wuxing: '土', meaning: '悠然自在' },
  '然': { pinyin: 'rán', base: 'ran', tone: 2, strokes: 12, wuxing: '金', meaning: '自然坦然' },
  '乐': { pinyin: 'lè', base: 'le', tone: 4, strokes: 5, wuxing: '火', meaning: '喜乐顺遂' },
  '喜': { pinyin: 'xǐ', base: 'xi', tone: 3, strokes: 12, wuxing: '水', meaning: '欢喜吉祥' },
  '若': { pinyin: 'ruò', base: 'ruo', tone: 4, strokes: 8, wuxing: '木', meaning: '温润闲适' },
  '兰': { pinyin: 'lán', base: 'lan', tone: 2, strokes: 5, wuxing: '木', meaning: '高洁芬芳' },
  '竹': { pinyin: 'zhú', base: 'zhu', tone: 2, strokes: 6, wuxing: '木', meaning: '清雅有节' },
  '青': { pinyin: 'qīng', base: 'qing', tone: 1, strokes: 8, wuxing: '金', meaning: '生机长青' },
  '林': { pinyin: 'lín', base: 'lin', tone: 2, strokes: 8, wuxing: '木', meaning: '繁茂自然' },
  '森': { pinyin: 'sēn', base: 'sen', tone: 1, strokes: 12, wuxing: '木', meaning: '葱郁丰盈' },
  '海': { pinyin: 'hǎi', base: 'hai', tone: 3, strokes: 10, wuxing: '水', meaning: '宽广包容' },
  '江': { pinyin: 'jiāng', base: 'jiang', tone: 1, strokes: 6, wuxing: '水', meaning: '川流不息' },
  '玉': { pinyin: 'yù', base: 'yu', tone: 4, strokes: 5, wuxing: '金', meaning: '温润珍贵' },
  '瑾': { pinyin: 'jǐn', base: 'jin', tone: 3, strokes: 15, wuxing: '火', meaning: '美玉无瑕' },
  '瑜': { pinyin: 'yú', base: 'yu', tone: 2, strokes: 13, wuxing: '金', meaning: '才德兼美' },
  '瑶': { pinyin: 'yáo', base: 'yao', tone: 2, strokes: 14, wuxing: '火', meaning: '琼瑶美玉' },
  '琳': { pinyin: 'lín', base: 'lin', tone: 2, strokes: 12, wuxing: '木', meaning: '美玉清声' },
  '婉': { pinyin: 'wǎn', base: 'wan', tone: 3, strokes: 11, wuxing: '土', meaning: '温柔和顺' },
  '柔': { pinyin: 'róu', base: 'rou', tone: 2, strokes: 9, wuxing: '木', meaning: '柔韧温和' },
  '惠': { pinyin: 'huì', base: 'hui', tone: 4, strokes: 12, wuxing: '水', meaning: '聪慧仁善' },
  '慧': { pinyin: 'huì', base: 'hui', tone: 4, strokes: 15, wuxing: '水', meaning: '智慧通达' },
  '心': { pinyin: 'xīn', base: 'xin', tone: 1, strokes: 4, wuxing: '金', meaning: '澄澈初心' },
  '思': { pinyin: 'sī', base: 'si', tone: 1, strokes: 9, wuxing: '金', meaning: '善思敏慧' },
  '意': { pinyin: 'yì', base: 'yi', tone: 4, strokes: 13, wuxing: '土', meaning: '称心如意' },
  '悦': { pinyin: 'yuè', base: 'yue', tone: 4, strokes: 10, wuxing: '金', meaning: '愉悦舒心' },
  '欣': { pinyin: 'xīn', base: 'xin', tone: 1, strokes: 8, wuxing: '木', meaning: '欣欣向荣' },
  '怡': { pinyin: 'yí', base: 'yi', tone: 2, strokes: 8, wuxing: '土', meaning: '怡然自得' },
  '梓': { pinyin: 'zǐ', base: 'zi', tone: 3, strokes: 11, wuxing: '木', meaning: '生机桑梓' },
  '萱': { pinyin: 'xuān', base: 'xuan', tone: 1, strokes: 12, wuxing: '木', meaning: '忘忧喜乐' },
  '涵': { pinyin: 'hán', base: 'han', tone: 2, strokes: 11, wuxing: '水', meaning: '涵养包容' },
  '桐': { pinyin: 'tóng', base: 'tong', tone: 2, strokes: 10, wuxing: '木', meaning: '梧桐高洁' },
  '沐': { pinyin: 'mù', base: 'mu', tone: 4, strokes: 7, wuxing: '水', meaning: '如沐春风' },
  '汐': { pinyin: 'xī', base: 'xi', tone: 1, strokes: 6, wuxing: '水', meaning: '潮汐灵动' },
  '诺': { pinyin: 'nuò', base: 'nuo', tone: 4, strokes: 10, wuxing: '火', meaning: '守信重诺' },
  '语': { pinyin: 'yǔ', base: 'yu', tone: 3, strokes: 9, wuxing: '木', meaning: '温润善言' },
  '依': { pinyin: 'yī', base: 'yi', tone: 1, strokes: 8, wuxing: '土', meaning: '依恋依靠、温顺贤淑，用作人名意指可靠、值得信赖与品性温良' },
  '雯': { pinyin: 'wén', base: 'wen', tone: 2, strokes: 12, wuxing: '水', meaning: '成花纹的云彩、雯华清丽，用作人名意指秀美灵动、文静内敛又有文采' }
};

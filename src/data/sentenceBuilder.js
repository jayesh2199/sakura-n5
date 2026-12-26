// Interactive Japanese Sentence Builder Puzzles
// Supports multiple valid accepted word orders where Japanese allows natural flexibility!

export const SENTENCE_PUZZLES = [
  // Beginner
  {
    id: 'sb1', level: 'Beginner', en: 'I drink water.',
    tiles: [
      { id: 't1', jp: '私は', sub: 'watashi wa', type: 'noun' },
      { id: 't2', jp: '水を', sub: 'mizu o', type: 'noun' },
      { id: 't3', jp: '飲みます。', sub: 'nomimasu', type: 'verb' },
      { id: 'd1', jp: '食べます。', sub: 'tabemasu', type: 'verb' },
    ],
    accepted: [['t1', 't2', 't3'], ['t2', 't1', 't3']],
    jp: '私は水を飲みます。', reading: 'わたしは みずを のみます。', romaji: 'Watashi wa mizu o nomimasu.',
    exp: 'Topic (私は) + Object (水を) + Verb (飲みます). Japanese puts the verb at the end!',
  },
  {
    id: 'sb2', level: 'Beginner', en: 'This is a book.',
    tiles: [
      { id: 't1', jp: 'これは', sub: 'kore wa', type: 'noun' },
      { id: 't2', jp: '本', sub: 'hon', type: 'noun' },
      { id: 't3', jp: 'です。', sub: 'desu', type: 'verb' },
      { id: 'd1', jp: 'この', sub: 'kono', type: 'noun' },
    ],
    accepted: [['t1', 't2', 't3']],
    jp: 'これは本です。', reading: 'これは ほんです。', romaji: 'Kore wa hon desu.',
    exp: 'これ stands alone as "this". Use この only when directly before a noun.',
  },
  {
    id: 'sb3', level: 'Beginner', en: 'I am a student.',
    tiles: [
      { id: 't1', jp: '私', sub: 'watashi', type: 'noun' },
      { id: 't2', jp: 'は', sub: 'wa', type: 'particle' },
      { id: 't3', jp: '学生', sub: 'gakusei', type: 'noun' },
      { id: 't4', jp: 'です。', sub: 'desu', type: 'verb' },
      { id: 'd1', jp: 'を', sub: 'o', type: 'particle' },
    ],
    accepted: [['t1', 't2', 't3', 't4']],
    jp: '私は学生です。', reading: 'わたしは がくせいです。', romaji: 'Watashi wa gakusei desu.',
    exp: 'は marks the topic (私); です politely states "am".',
  },
  {
    id: 'sb4', level: 'Beginner', en: 'I like cats.',
    tiles: [
      { id: 't1', jp: '私は', sub: 'watashi wa', type: 'noun' },
      { id: 't2', jp: 'ねこ', sub: 'neko', type: 'noun' },
      { id: 't3', jp: 'が', sub: 'ga', type: 'particle' },
      { id: 't4', jp: '好きです。', sub: 'suki desu', type: 'verb' },
      { id: 'd1', jp: 'を', sub: 'o', type: 'particle' },
    ],
    accepted: [['t1', 't2', 't3', 't4']],
    jp: '私はねこが好きです。', reading: 'わたしは ねこが すきです。', romaji: 'Watashi wa neko ga suki desu.',
    exp: 'Remember: 好き (like) ALWAYS takes the particle が, never を!',
  },
  {
    id: 'sb5', level: 'Beginner', en: 'Where is the station?',
    tiles: [
      { id: 't1', jp: '駅', sub: 'eki', type: 'noun' },
      { id: 't2', jp: 'は', sub: 'wa', type: 'particle' },
      { id: 't3', jp: 'どこ', sub: 'doko', type: 'noun' },
      { id: 't4', jp: 'ですか。', sub: 'desu ka', type: 'verb' },
      { id: 'd1', jp: 'だれ', sub: 'dare', type: 'noun' },
    ],
    accepted: [['t1', 't2', 't3', 't4']],
    jp: '駅はどこですか。', reading: 'えきは どこですか。', romaji: 'Eki wa doko desu ka.',
    exp: 'Topic (駅は) + Question word (どこ) + polite question ending (ですか).',
  },

  // Basic N5
  {
    id: 'sb6', level: 'Basic N5', en: 'There is a cat in the room.',
    tiles: [
      { id: 't1', jp: '部屋に', sub: 'heya ni', type: 'time' },
      { id: 't2', jp: 'ねこが', sub: 'neko ga', type: 'noun' },
      { id: 't3', jp: 'います。', sub: 'imasu', type: 'verb' },
      { id: 'd1', jp: 'あります。', sub: 'arimasu', type: 'verb' },
    ],
    accepted: [['t1', 't2', 't3'], ['t2', 't1', 't3']],
    jp: '部屋にねこがいます。', reading: 'へやに ねこが います。', romaji: 'Heya ni neko ga imasu.',
    exp: 'Cats are living creatures → います! And location of existence takes に. Both orders (Place-first or Cat-first) are natural Japanese!',
  },
  {
    id: 'sb7', level: 'Basic N5', en: 'I go to school by bus.',
    tiles: [
      { id: 't1', jp: 'バス', sub: 'basu', type: 'noun' },
      { id: 't2', jp: 'で', sub: 'de', type: 'particle' },
      { id: 't3', jp: '学校', sub: 'gakkou', type: 'noun' },
      { id: 't4', jp: 'へ', sub: 'e', type: 'particle' },
      { id: 't5', jp: '行きます。', sub: 'ikimasu', type: 'verb' },
    ],
    accepted: [['t1', 't2', 't3', 't4', 't5'], ['t3', 't4', 't1', 't2', 't5']],
    jp: 'バスで学校へ行きます。', reading: 'バスで がっこうへ いきます。', romaji: 'Basu de gakkou e ikimasu.',
    exp: 'で marks the means of transport (バスで); へ marks direction (学校へ). Swapping the two phrases is also perfectly valid!',
  },
  {
    id: 'sb8', level: 'Basic N5', en: 'I wake up at 7 o’clock every morning.',
    tiles: [
      { id: 't1', jp: '毎朝、', sub: 'maiasa', type: 'time' },
      { id: 't2', jp: '七時', sub: 'shichiji', type: 'time' },
      { id: 't3', jp: 'に', sub: 'ni', type: 'particle' },
      { id: 't4', jp: '起きます。', sub: 'okimasu', type: 'verb' },
      { id: 'd1', jp: '寝ます。', sub: 'nemasu', type: 'verb' },
    ],
    accepted: [['t1', 't2', 't3', 't4'], ['t2', 't3', 't1', 't4']],
    jp: '毎朝、七時に起きます。', reading: 'まいあさ、しちじに おきます。', romaji: 'Maiasa, shichiji ni okimasu.',
    exp: '毎朝 does NOT take に, while specific clock times (七時) DO take に!',
  },
  {
    id: 'sb9', level: 'Basic N5', en: 'I study at the library.',
    tiles: [
      { id: 't1', jp: '図書館', sub: 'toshokan', type: 'noun' },
      { id: 't2', jp: 'で', sub: 'de', type: 'particle' },
      { id: 't3', jp: '勉強します。', sub: 'benkyou shimasu', type: 'verb' },
      { id: 'd1', jp: 'に', sub: 'ni', type: 'particle' },
    ],
    accepted: [['t1', 't2', 't3']],
    jp: '図書館で勉強します。', reading: 'としょかんで べんきょうします。', romaji: 'Toshokan de benkyou shimasu.',
    exp: 'Studying is an active action → use で for the location, NOT に.',
  },
  {
    id: 'sb10', level: 'Basic N5', en: 'I read a book yesterday.',
    tiles: [
      { id: 't1', jp: '昨日、', sub: 'kinou', type: 'time' },
      { id: 't2', jp: '本を', sub: 'hon o', type: 'noun' },
      { id: 't3', jp: '読みました。', sub: 'yomimashita', type: 'verb' },
      { id: 'd1', jp: '読みます。', sub: 'yomimasu', type: 'verb' },
    ],
    accepted: [['t1', 't2', 't3'], ['t2', 't1', 't3']],
    jp: '昨日、本を読みました。', reading: 'きのう、ほんを よみました。', romaji: 'Kinou, hon o yomimashita.',
    exp: '昨日 (yesterday) pairs with polite past ending 〜ました!',
  },

  // Mixed N5
  {
    id: 'sb11', level: 'Mixed N5', en: 'I watch a movie with my friend.',
    tiles: [
      { id: 't1', jp: '友だち', sub: 'tomodachi', type: 'noun' },
      { id: 't2', jp: 'と', sub: 'to', type: 'particle' },
      { id: 't3', jp: 'えいが', sub: 'eiga', type: 'noun' },
      { id: 't4', jp: 'を', sub: 'o', type: 'particle' },
      { id: 't5', jp: '見ます。', sub: 'mimasu', type: 'verb' },
    ],
    accepted: [['t1', 't2', 't3', 't4', 't5'], ['t3', 't4', 't1', 't2', 't5']],
    jp: '友だちとえいがを見ます。', reading: 'ともだちと えいがを みます。', romaji: 'Tomodachi to eiga o mimasu.',
    exp: 'と marks your companion ("with"), を marks the direct object ("movie"). Both clause orders are completely natural!',
  },
  {
    id: 'sb12', level: 'Mixed N5', en: 'Please write your name here.',
    tiles: [
      { id: 't1', jp: 'ここに', sub: 'koko ni', type: 'time' },
      { id: 't2', jp: '名前を', sub: 'namae o', type: 'noun' },
      { id: 't3', jp: '書いて', sub: 'kaite', type: 'verb' },
      { id: 't4', jp: 'ください。', sub: 'kudasai', type: 'verb' },
      { id: 'd1', jp: '読んで', sub: 'yonde', type: 'verb' },
    ],
    accepted: [['t1', 't2', 't3', 't4'], ['t2', 't1', 't3', 't4']],
    jp: 'ここに名前を書いてください。', reading: 'ここに なまえを かいてください。', romaji: 'Koko ni namae o kaite kudasai.',
    exp: '書いて is the て-form of 書く. Add ください for a polite request.',
  },
  {
    id: 'sb13', level: 'Mixed N5', en: 'May I sit here?',
    tiles: [
      { id: 't1', jp: 'ここに', sub: 'koko ni', type: 'time' },
      { id: 't2', jp: '座って', sub: 'suwatte', type: 'verb' },
      { id: 't3', jp: 'もいい', sub: 'mo ii', type: 'particle' },
      { id: 't4', jp: 'ですか。', sub: 'desu ka', type: 'verb' },
    ],
    accepted: [['t1', 't2', 't3', 't4']],
    jp: 'ここに座ってもいいですか。', reading: 'ここに すわってもいいですか。', romaji: 'Koko ni suwatte mo ii desu ka.',
    exp: 'V-て + もいいですか politely asks permission ("May I...?").',
  },
  {
    id: 'sb14', level: 'Mixed N5', en: 'I want to go to Japan.',
    tiles: [
      { id: 't1', jp: '日本', sub: 'nihon', type: 'noun' },
      { id: 't2', jp: 'へ', sub: 'e', type: 'particle' },
      { id: 't3', jp: '行きたい', sub: 'ikitai', type: 'verb' },
      { id: 't4', jp: 'です。', sub: 'desu', type: 'verb' },
      { id: 'd1', jp: 'で', sub: 'de', type: 'particle' },
    ],
    accepted: [['t1', 't2', 't3', 't4']],
    jp: '日本へ行きたいです。', reading: 'にほんへ いきたいです。', romaji: 'Nihon e ikitai desu.',
    exp: 'ます-stem (行き) + たいです expresses "I want to do...".',
  },

  // Challenge Mode
  {
    id: 'sb15', level: 'Challenge', en: 'Because it is hot, I will open the window.',
    tiles: [
      { id: 't1', jp: '暑い', sub: 'atsui', type: 'noun' },
      { id: 't2', jp: 'から、', sub: 'kara', type: 'particle' },
      { id: 't3', jp: '窓を', sub: 'mado o', type: 'noun' },
      { id: 't4', jp: 'あけます。', sub: 'akemasu', type: 'verb' },
      { id: 'd1', jp: 'まで、', sub: 'made', type: 'particle' },
    ],
    accepted: [['t1', 't2', 't3', 't4']],
    jp: '暑いから、窓をあけます。', reading: 'あついから、まどを あけます。', romaji: 'Atsui kara, mado o akemasu.',
    exp: 'から placed after the reason clause means "because / so".',
  },
  {
    id: 'sb16', level: 'Challenge', en: 'The train is faster than the bus.',
    tiles: [
      { id: 't1', jp: '電車は', sub: 'densha wa', type: 'noun' },
      { id: 't2', jp: 'バス', sub: 'basu', type: 'noun' },
      { id: 't3', jp: 'より', sub: 'yori', type: 'particle' },
      { id: 't4', jp: '早い', sub: 'hayai', type: 'noun' },
      { id: 't5', jp: 'です。', sub: 'desu', type: 'verb' },
    ],
    accepted: [['t1', 't2', 't3', 't4', 't5'], ['t2', 't3', 't1', 't4', 't5']],
    jp: '電車はバスより早いです。', reading: 'でんしゃは バスより はやいです。', romaji: 'Densha wa basu yori hayai desu.',
    exp: 'より attaches to the thing being compared against ("than the bus").',
  },
  {
    id: 'sb17', level: 'Challenge', en: 'I do not eat meat, but I eat fish.',
    tiles: [
      { id: 't1', jp: '肉は', sub: 'niku wa', type: 'noun' },
      { id: 't2', jp: '食べません', sub: 'tabemasen', type: 'verb' },
      { id: 't3', jp: 'が、', sub: 'ga (but)', type: 'particle' },
      { id: 't4', jp: '魚は', sub: 'sakana wa', type: 'noun' },
      { id: 't5', jp: '食べます。', sub: 'tabemasu', type: 'verb' },
    ],
    accepted: [['t1', 't2', 't3', 't4', 't5']],
    jp: '肉は食べませんが、魚は食べます。', reading: 'にくは たべませんが、さかなは たべます。', romaji: 'Niku wa tabemasen ga, sakana wa tabemasu.',
    exp: 'Notice the contrastive は on both 肉 and 魚, linked with polite が ("but")!',
  },
  {
    id: 'sb18', level: 'Challenge', en: 'There is a book on top of the desk.',
    tiles: [
      { id: 't1', jp: '机の', sub: 'tsukue no', type: 'noun' },
      { id: 't2', jp: '上に', sub: 'ue ni', type: 'time' },
      { id: 't3', jp: '本が', sub: 'hon ga', type: 'noun' },
      { id: 't4', jp: 'あります。', sub: 'arimasu', type: 'verb' },
      { id: 'd1', jp: 'います。', sub: 'imasu', type: 'verb' },
    ],
    accepted: [['t1', 't2', 't3', 't4'], ['t3', 't1', 't2', 't4']],
    jp: '机の上に本があります。', reading: 'つくえの うえに ほんが あります。', romaji: 'Tsukue no ue ni hon ga arimasu.',
    exp: 'Noun + の + 上に describes position ("on top of"). Non-living books take あります.',
  },
];

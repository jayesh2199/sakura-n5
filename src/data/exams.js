// JLPT N5 Exam Centre Data
// Official timing reference based on public JLPT structure; ALL questions are original practice material.

export const JLPT_OFFICIAL_STRUCTURE = [
  {
    id: 'vocab',
    title: 'Section 1 · Language Knowledge (Vocabulary)',
    officialTime: '20 minutes',
    color: 'sakura',
    parts: [
      'Kanji reading (Choose the correct Hiragana reading)',
      'Orthography (Choose the correct kanji or katakana spelling)',
      'Contextually-defined expressions (Fill in the natural word)',
      'Paraphrases (Choose a sentence with similar meaning)',
    ],
  },
  {
    id: 'grammar',
    title: 'Section 2 · Language Knowledge (Grammar) & Reading',
    officialTime: '40 minutes',
    color: 'blue',
    parts: [
      'Sentential grammar selection (Particles, verb forms, adjectives)',
      'Sentence composition (Arrange word order cleanly)',
      'Text grammar (Fill blanks inside a short passage)',
      'Short & mid-size passage comprehension',
      'Information retrieval (Read a notice, menu, or schedule)',
    ],
  },
  {
    id: 'listening',
    title: 'Section 3 · Listening',
    officialTime: '30 minutes',
    color: 'matcha',
    parts: [
      'Task-based comprehension (What will the speaker do next?)',
      'Comprehension of key points',
      'Verbal expressions (What should you say in this situation?)',
      'Quick response (Choose the natural reply)',
    ],
  },
];

export const MOCK_EXAM_SECTIONS = [
  {
    id: 'vocab',
    title: 'Vocabulary Practice',
    durationSec: 20 * 60,
    questions: [
      { id: 'mv1', kind: 'Kanji Reading', prompt: 'Choose the correct reading for 「毎日」:', options: ['まいあさ', 'まいにち', 'まいばん', 'まいしゅう'], answer: 1, exp: '毎 (every) + 日 (day) = まいにち.' },
      { id: 'mv2', kind: 'Kanji Reading', prompt: 'Choose the correct reading for 「学校」:', options: ['がくこう', 'がっこう', 'がくせい', 'がこ'], answer: 1, exp: 'Small っ merges く + こ → がっこう.' },
      { id: 'mv3', kind: 'Kanji Reading', prompt: 'Choose the correct reading for 「四時」:', options: ['よんじ', 'しじ', 'よじ', 'しちじ'], answer: 2, exp: '4 o’clock is always read よじ (irregular!).' },
      { id: 'mv4', kind: 'Kanji Reading', prompt: 'Choose the correct reading for 「先生」:', options: ['せんせい', 'がくせい', 'せいかつ', 'さんせい'], answer: 0, exp: '先 (sen) + 生 (sei) = せんせい (teacher).' },
      { id: 'mv5', kind: 'Orthography', prompt: 'Choose the kanji for 「みず」(water):', options: ['火', '木', '水', '土'], answer: 2, exp: '水 means water.' },
      { id: 'mv6', kind: 'Orthography', prompt: 'Choose the correct Katakana for "notebook":', options: ['ノ一ト', 'ノート', 'ヌート', 'ソート'], answer: 1, exp: 'ノ (no) + ー (long vowel mark) + ト (to) = ノート.' },
      { id: 'mv7', kind: 'Context', prompt: 'あさごはんを＿＿。', options: ['のみます', 'よみます', 'たべます', 'かいます'], answer: 2, exp: 'You eat (たべます) breakfast (あさごはん).' },
      { id: 'mv8', kind: 'Context', prompt: 'ここはとても＿＿ですから、べんきょうしやすいです。', options: ['しずか', 'おいしい', 'たかい', 'さむい'], answer: 0, exp: 'しずか (quiet) makes it easy to study!' },
      { id: 'mv9', kind: 'Context', prompt: 'あめがふっていますから、＿＿をさします。', options: ['くつ', 'かさ', 'かぎ', 'ペン'], answer: 1, exp: 'Use an umbrella (かさ) when it rains.' },
      { id: 'mv10', kind: 'Paraphrase', prompt: 'Which matches 「このほんは やすいです。」?', options: ['このほんは たかくないです。', 'このほんは おおきいです。', 'このほんは ふるいです。', 'このほんは あかいです。'], answer: 0, exp: '安い (cheap) is closest in meaning to 高くない (not expensive).' },
    ],
  },
  {
    id: 'grammar',
    title: 'Grammar & Reading Practice',
    durationSec: 40 * 60,
    questions: [
      { id: 'mg1', kind: 'Grammar', prompt: '私は 音楽＿＿ 好きです。', options: ['を', 'が', 'に', 'で'], answer: 1, exp: '好き always takes が!' },
      { id: 'mg2', kind: 'Grammar', prompt: '昨日、図書館＿＿ 本を 読みました。', options: ['に', 'で', 'へ', 'と'], answer: 1, exp: 'Action location (reading at the library) takes で.' },
      { id: 'mg3', kind: 'Grammar', prompt: '毎朝、六時＿＿ 起きます。', options: ['で', 'を', 'に', 'は'], answer: 2, exp: 'Specific clock times take に.' },
      { id: 'mg4', kind: 'Grammar', prompt: 'ここに 名前を ＿＿ ください。', options: ['書く', '書き', '書いて', '書いた'], answer: 2, exp: 'Polite request pattern: V-て + ください (書く → 書いて).' },
      { id: 'mg5', kind: 'Grammar', prompt: '公園に いぬが ＿＿。', options: ['あります', 'います', 'です', 'します'], answer: 1, exp: 'Living animals take います.' },
      { id: 'mg6', kind: 'Grammar', prompt: 'きのうは とても ＿＿ です。', options: ['あつい', 'あつかった', 'あつく', 'あつくない'], answer: 1, exp: 'きのう (yesterday) requires past い-adj form: あつかった.' },
      { id: 'mg7', kind: 'Grammar', prompt: '＿＿ かばんは 私の です。', options: ['これ', 'この', 'ここ', 'それ'], answer: 1, exp: 'Before a noun (かばん), use この.' },
      { id: 'mg8', kind: 'Grammar', prompt: '電車は バス＿＿ 早いです。', options: ['より', 'から', 'まで', 'など'], answer: 0, exp: 'より means "than" in comparisons.' },
      { id: 'mg9', kind: 'Reading', prompt: 'Passage:「さくらカフェは 毎日 9時から 6時まで です。月曜日は 休みです。」\nWhen is the café closed?', options: ['Sunday', 'Monday', 'Saturday', 'Friday'], answer: 1, exp: '月曜日は休みです = Closed on Monday.' },
      { id: 'mg10', kind: 'Reading', prompt: 'Passage:「私は 毎週 土曜日に ともだちと 公園へ 行きます。あしたは 日曜日ですから、家で 休みます。」\nWhere will the speaker be tomorrow?', options: ['At the park', 'At school', 'At home', 'At the café'], answer: 2, exp: 'あしたは日曜日ですから、家で休みます (Resting at home).' },
    ],
  },
  {
    id: 'listening',
    title: 'Listening Practice',
    durationSec: 30 * 60,
    questions: [
      { id: 'ml1', kind: 'Quick Response', audioText: 'おはようございます。', prompt: 'Listen to the greeting and choose the best reply:', options: ['さようなら。', 'おはようございます。', 'おやすみなさい。', 'いただきます。'], answer: 1, exp: 'Reply politely with おはようございます.' },
      { id: 'ml2', kind: 'Task-Based', audioText: 'きょうはさむいから、あたたかいおちゃをのみます。', prompt: 'What will the speaker drink?', options: ['Cold water', 'Hot tea', 'Milk', 'Coffee'], answer: 1, exp: 'あたたかいお茶 = warm/hot tea.' },
      { id: 'ml3', kind: 'Key Point', audioText: 'まいにち、はちじにでんしゃでがっこうへいきます。', prompt: 'How does the speaker go to school?', options: ['By bus', 'By bicycle', 'By train', 'By car'], answer: 2, exp: '電車で (densha de) = by train.' },
      { id: 'ml4', kind: 'Quick Response', audioText: 'ごちそうさまでした。', prompt: 'When is this phrase naturally spoken?', options: ['Before waking up', 'After finishing a meal', 'When entering a shop', 'When meeting someone new'], answer: 1, exp: 'Always said after finishing a meal to show thanks.' },
      { id: 'ml5', kind: 'Key Point', audioText: 'すみません、えきはどこですか。あそこのぎんこうのとなりですよ。', prompt: 'Where is the station?', options: ['Behind the school', 'Next to the bank', 'Inside the park', 'In front of the hotel'], answer: 1, exp: '銀行のとなり = next to the bank.' },
    ],
  },
];

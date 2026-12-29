// Dedicated Listening Practice Centre Data
// Transcripts stay hidden until learner submits or explicitly toggles "Show Transcript".

export const LISTENING_CATEGORIES = [
  'All',
  'Hiragana Sounds',
  'Katakana Words',
  'Numbers & Time',
  'Vocabulary',
  'Quick Response',
  'Short Dialogues',
];

export const LISTENING_EXERCISES = [
  { id: 'l1', category: 'Hiragana Sounds', type: 'Sound Recognition', audioText: 'あめ', transcript: 'あめ (ame)', q: 'Which word did you hear?', options: ['あさ (morning)', 'あめ (rain/candy)', 'いぬ (dog)', 'えき (station)'], answer: 1, exp: 'あめ (a-me) means rain or candy depending on pitch.' },
  { id: 'l2', category: 'Hiragana Sounds', type: 'Sound Recognition', audioText: 'きって', transcript: 'きって (kitte)', q: 'Listen closely for the pause (small っ). Which word is it?', options: ['きて (come)', 'きって (postage stamp)', 'きた (north)', 'くつ (shoes)'], answer: 1, exp: 'The crisp pause in the middle marks the small っ → きって.' },
  { id: 'l3', category: 'Hiragana Sounds', type: 'Sound Recognition', audioText: 'さかな', transcript: 'さかな (sakana)', q: 'What did you hear?', options: ['さくら (sakura)', 'さかな (fish)', 'たかな', 'さとう (sugar)'], answer: 1, exp: 'さかな (sa-ka-na) means fish.' },

  { id: 'l4', category: 'Katakana Words', type: 'Word Recognition', audioText: 'コーヒー', transcript: 'コーヒー (koohii)', q: 'Which café item was mentioned?', options: ['Cake (ケーキ)', 'Tea (ティー)', 'Coffee (コーヒー)', 'Milk (ミルク)'], answer: 2, exp: 'コーヒー has two stretched vowels: ko-o-hi-i.' },
  { id: 'l5', category: 'Katakana Words', type: 'Word Recognition', audioText: 'レストラン', transcript: 'レストラン (resutoran)', q: 'Which place did you hear?', options: ['Hotel', 'Restaurant', 'Supermarket', 'Bus stop'], answer: 1, exp: 'レストラン = restaurant.' },
  { id: 'l6', category: 'Katakana Words', type: 'Word Recognition', audioText: 'タクシー', transcript: 'タクシー (takushii)', q: 'Which vehicle was named?', options: ['Bus', 'Train', 'Taxi', 'Bicycle'], answer: 2, exp: 'タクシー = taxi.' },

  { id: 'l7', category: 'Numbers & Time', type: 'Key Point', audioText: 'いま、しちじはんです。', transcript: '今、七時半です。(Ima, shichiji han desu.)', q: 'What time is it right now?', options: ['4:30', '7:00', '7:30', '9:30'], answer: 2, exp: '七時 (shichiji) = 7 o’clock, 半 (han) = half past → 7:30.' },
  { id: 'l8', category: 'Numbers & Time', type: 'Key Point', audioText: 'このほんは、さんびゃくえんです。', transcript: 'この本は三百円です。(Kono hon wa sanbyaku-en desu.)', q: 'How much is the book?', options: ['100 yen', '300 yen', '600 yen', '3,000 yen'], answer: 1, exp: '三百 (sanbyaku) = 300. Remember the voiced "b"!' },
  { id: 'l9', category: 'Numbers & Time', type: 'Key Point', audioText: 'げつようびにテストがあります。', transcript: '月曜日にテストがあります。(Getsuyoubi ni tesuto ga arimasu.)', q: 'On which day is the test?', options: ['Sunday', 'Monday', 'Tuesday', 'Friday'], answer: 1, exp: '月曜日 (getsuyoubi) = Monday.' },

  { id: 'l10', category: 'Vocabulary', type: 'Meaning', audioText: 'としょかん', transcript: '図書館 (toshokan)', q: 'What does this word mean?', options: ['Hospital', 'Bank', 'Library', 'Park'], answer: 2, exp: '図書館 (toshokan) means library.' },
  { id: 'l11', category: 'Vocabulary', type: 'Meaning', audioText: 'あしたはあめです。', transcript: '明日は雨です。(Ashita wa ame desu.)', q: 'What is tomorrow’s weather?', options: ['Sunny', 'Snowy', 'Rainy', 'Windy'], answer: 2, exp: '明日 (tomorrow) + 雨 (rain).' },
  { id: 'l12', category: 'Vocabulary', type: 'Meaning', audioText: 'しろいねこがいます。', transcript: '白いねこがいます。(Shiroi neko ga imasu.)', q: 'What animal is mentioned?', options: ['A white dog', 'A white cat', 'A black cat', 'A bird'], answer: 1, exp: '白い = white, ねこ = cat.' },

  { id: 'l13', category: 'Quick Response', type: 'Appropriate Expression', audioText: 'おはようございます。', transcript: 'おはようございます。(Ohayou gozaimasu.)', q: 'What is the most natural reply?', options: ['おやすみなさい。', 'おはようございます。', 'ごちそうさまでした。', 'ただいま。'], answer: 1, exp: 'Greet back politely with おはようございます!' },
  { id: 'l14', category: 'Quick Response', type: 'Appropriate Expression', audioText: 'いってきます！', transcript: 'いってきます！(Itte kimasu!)', q: 'Someone is leaving the house. How do you reply?', options: ['おかえりなさい。', 'いってらっしゃい。', 'いただきます。', 'はじめまして。'], answer: 1, exp: 'When someone says いってきます, always reply いってらっしゃい (Have a good trip/day!).' },
  { id: 'l15', category: 'Quick Response', type: 'Appropriate Expression', audioText: 'ありがとうございます。', transcript: 'ありがとうございます。(Arigatou gozaimasu.)', q: 'Choose the polite response to "Thank you".', options: ['いいえ、どういたしまして。', 'ごめんなさい。', 'はじめまして。', 'おやすみなさい。'], answer: 0, exp: 'どういたしまして means "You’re welcome!"' },

  { id: 'l16', category: 'Short Dialogues', type: 'Task-Based', audioText: 'すみません、みずをひとつください。はい、どうぞ。', transcript: 'A: すみません、水を一つください。\nB: はい、どうぞ。', q: 'What did the customer order?', options: ['One coffee', 'One glass of water', 'Two teas', 'One ramen'], answer: 1, exp: '水を一つください = One water, please.' },
  { id: 'l17', category: 'Short Dialogues', type: 'Task-Based', audioText: 'あした、なんじにあいますか。くじにおねがいします。', transcript: 'A: 明日、何時に会いますか。\nB: 九時にお願いします。', q: 'What time will they meet tomorrow?', options: ['7 o’clock', '8 o’clock', '9 o’clock', '10 o’clock'], answer: 2, exp: '九時 (kuji) = 9 o’clock.' },
  { id: 'l18', category: 'Short Dialogues', type: 'Key Point', audioText: 'でんしゃでいきますか。いいえ、バスでいきます。', transcript: 'A: 電車で行きますか。\nB: いいえ、バスで行きます。', q: 'How will Person B travel?', options: ['By train', 'By bus', 'By bicycle', 'Walking'], answer: 1, exp: 'Person B declined the train (いいえ) and chose バス (bus).' },
];

export const DICTATION_EXERCISES = [
  { id: 'd1', audioText: 'さくら', accepted: ['さくら', '桜', 'sakura'], display: 'さくら (sakura)', en: 'cherry blossom', hint: '3 Hiragana beats: sa-ku-ra' },
  { id: 'd2', audioText: 'みずをのみます', accepted: ['みずをのみます', '水を飲みます', 'mizu o nomimasu', 'mizuonomimasu'], display: '水を飲みます (mizu o nomimasu)', en: 'I drink water', hint: 'Object + を + verb' },
  { id: 'd3', audioText: 'おはようございます', accepted: ['おはようございます', 'ohayou gozaimasu', 'ohayougozaimasu'], display: 'おはようございます', en: 'Good morning (polite)', hint: 'Polite morning greeting' },
  { id: 'd4', audioText: 'コーヒー', accepted: ['コーヒー', 'koohii', 'kohi'], display: 'コーヒー (koohii)', en: 'coffee', hint: 'Katakana with two long ー marks' },
  { id: 'd5', audioText: 'えきはどこですか', accepted: ['えきはどこですか', '駅はどこですか', 'eki wa doko desu ka'], display: '駅はどこですか。', en: 'Where is the station?', hint: 'Remember particle は sounds like wa' },
  { id: 'd6', audioText: 'ねこがすきです', accepted: ['ねこがすきです', '猫が好きです', 'neko ga suki desu'], display: 'ねこが好きです。', en: 'I like cats', hint: '好き always takes が' },
];

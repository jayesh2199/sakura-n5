// Beginner Everyday Conversation Dialogues & Writing Practice Drills

export const CONVERSATION_DIALOGUES = [
  {
    id: 'c1', title: 'Greetings (あいさつ)', level: 'Beginner',
    lines: [
      { speaker: 'Yuki', jp: 'おはようございます。', hira: 'おはようございます。', romaji: 'Ohayou gozaimasu.', en: 'Good morning.' },
      { speaker: 'Ken', jp: 'おはようございます。今日はいい天気ですね。', hira: 'おはようございます。きょうはいいてんきですね。', romaji: 'Ohayou gozaimasu. Kyou wa ii tenki desu ne.', en: 'Good morning. Nice weather today, isn’t it?' },
      { speaker: 'Yuki', jp: 'はい、そうですね！', hira: 'はい、そうですね！', romaji: 'Hai, sou desu ne!', en: 'Yes, it really is!' },
    ],
    notes: 'Use ですね to share warm small talk about the weather.',
  },
  {
    id: 'c2', title: 'Self-Introduction (じこしょうかい)', level: 'Beginner',
    lines: [
      { speaker: 'Aarav', jp: 'はじめまして。私はアーラブです。', hira: 'はじめまして。わたしはアーラブです。', romaji: 'Hajimemashite. Watashi wa Aarav desu.', en: 'Nice to meet you. I am Aarav.' },
      { speaker: 'Aarav', jp: 'インドから来ました。学生です。', hira: 'インドからきました。がくせいです。', romaji: 'Indo kara kimashita. Gakusei desu.', en: 'I came from India. I am a student.' },
      { speaker: 'Aarav', jp: 'どうぞよろしくお願いします。', hira: 'どうぞよろしくおねがいします。', romaji: 'Douzo yoroshiku onegai shimasu.', en: 'Please treat me kindly!' },
    ],
    notes: 'The classic 3-step Japanese self-intro: はじめまして → Name/Origin → よろしくお願いします!',
  },
  {
    id: 'c3', title: 'Asking Someone’s Name', level: 'Beginner',
    lines: [
      { speaker: 'Mika', jp: 'すみません、お名前は何ですか。', hira: 'すみません、おなまえはなんですか。', romaji: 'Sumimasen, onamae wa nan desu ka.', en: 'Excuse me, what is your name?' },
      { speaker: 'Riya', jp: 'リヤです。', hira: 'リヤです。', romaji: 'Riya desu.', en: 'I am Riya.' },
      { speaker: 'Mika', jp: 'リヤさんですね。よろしくお願いします。', hira: 'リヤさんですね。よろしくおねがいします。', romaji: 'Riya-san desu ne. Yoroshiku onegai shimasu.', en: 'Riya, got it! Nice to meet you.' },
    ],
    notes: 'Add お before 名前 for politeness, and NEVER attach さん to your own name.',
  },
  {
    id: 'c4', title: 'Talking About Nationality', level: 'Beginner',
    lines: [
      { speaker: 'Sora', jp: 'お国はどちらですか。', hira: 'おくにはどちらですか。', romaji: 'Okuni wa dochira desu ka.', en: 'Where are you from? (polite)' },
      { speaker: 'Dev', jp: 'インドです。ソラさんは日本人ですか。', hira: 'インドです。ソラさんはにほんじんですか。', romaji: 'Indo desu. Sora-san wa nihonjin desu ka.', en: 'India. Are you Japanese, Sora?' },
      { speaker: 'Sora', jp: 'はい、そうです。', hira: 'はい、そうです。', romaji: 'Hai, sou desu.', en: 'Yes, I am.' },
    ],
    notes: 'Add 人 (じん) to a country name to state nationality (日本 → 日本人).',
  },
  {
    id: 'c5', title: 'Talking About Hobbies (しゅみ)', level: 'Basic N5',
    lines: [
      { speaker: 'Hana', jp: 'しゅみは何ですか。', hira: 'しゅみはなんですか。', romaji: 'Shumi wa nan desu ka.', en: 'What are your hobbies?' },
      { speaker: 'Neo', jp: '音楽を聞くことと、読書です。', hira: 'おんがくをきくことと、どくしょです。', romaji: 'Ongaku o kiku koto to, dokusho desu.', en: 'Listening to music and reading.' },
      { speaker: 'Hana', jp: 'いいですね！私も本が好きです。', hira: 'いいですね！わたしもほんがすきです。', romaji: 'Ii desu ne! Watashi mo hon ga suki desu.', en: 'Nice! I like books too.' },
    ],
    notes: 'Verb dictionary form + こと turns an action into a noun ("listening to music").',
  },
  {
    id: 'c6', title: 'Ordering Food at a Café', level: 'Basic N5',
    lines: [
      { speaker: 'Staff', jp: 'いらっしゃいませ。ご注文をどうぞ。', hira: 'いらっしゃいませ。ごちゅうもんをどうぞ。', romaji: 'Irasshaimase. Gochuumon o douzo.', en: 'Welcome! Your order please.' },
      { speaker: 'Guest', jp: 'ホットコーヒーを一つと、ケーキをお願いします。', hira: 'ホットコーヒーをひとつと、ケーキをおねがいします。', romaji: 'Hotto koohii o hitotsu to, keeki o onegai shimasu.', en: 'One hot coffee and a cake, please.' },
      { speaker: 'Staff', jp: 'かしこまりました。少しお待ちください。', hira: 'かしこまりました。すこしおまちください。', romaji: 'Kashikomarimashita. Sukoshi omachi kudasai.', en: 'Certainly. Please wait a moment.' },
    ],
    notes: 'Use 一つ (hitotsu), 二つ (futatsu), 三つ (mittsu) for general café items!',
  },
  {
    id: 'c7', title: 'Shopping & Asking Prices', level: 'Basic N5',
    lines: [
      { speaker: 'Buyer', jp: 'すみません、このかばんはいくらですか。', hira: 'すみません、このかばんはいくらですか。', romaji: 'Sumimasen, kono kaban wa ikura desu ka.', en: 'Excuse me, how much is this bag?' },
      { speaker: 'Clerk', jp: '二千五百円です。', hira: 'にせんごひゃくえんです。', romaji: 'Nisen gohyaku-en desu.', en: 'It is 2,500 yen.' },
      { speaker: 'Buyer', jp: 'じゃ、これをください。', hira: 'じゃ、これをください。', romaji: 'Ja, kore o kudasai.', en: 'Then, I will take this one please.' },
    ],
    notes: 'いくらですか means "How much does it cost?".',
  },
  {
    id: 'c8', title: 'Asking Directions', level: 'Basic N5',
    lines: [
      { speaker: 'Traveler', jp: 'すみません、駅はどこですか。', hira: 'すみません、えきはどこですか。', romaji: 'Sumimasen, eki wa doko desu ka.', en: 'Excuse me, where is the station?' },
      { speaker: 'Local', jp: 'まっすぐ行って、右にまがってください。', hira: 'まっすぐいって、みぎにまがってください。', romaji: 'Massugu itte, migi ni magatte kudasai.', en: 'Go straight and turn right.' },
      { speaker: 'Traveler', jp: 'わかりました。ありがとうございます。', hira: 'わかりました。ありがとうございます。', romaji: 'Wakarimashita. Arigatou gozaimasu.', en: 'Understood. Thank you very much.' },
    ],
    notes: 'Classic directions trio: まっすぐ (straight), 右 (right), 左 (left).',
  },
  {
    id: 'c9', title: 'School Life', level: 'Basic N5',
    lines: [
      { speaker: 'Tom', jp: '日本語の授業は楽しいですか。', hira: 'にほんごのじゅぎょうはたのしいですか。', romaji: 'Nihongo no jugyou wa tanoshii desu ka.', en: 'Is Japanese class fun?' },
      { speaker: 'Maya', jp: 'はい、でも漢字は少し難しいです。', hira: 'はい、でもかんじはすこしむずかしいです。', romaji: 'Hai, demo kanji wa sukoshi muzukashii desu.', en: 'Yes, though kanji is a little difficult.' },
      { speaker: 'Tom', jp: 'いっしょに練習しましょう！', hira: 'いっしょにれんしゅうしましょう！', romaji: 'Issho ni renshuu shimashou!', en: 'Let’s practice together!' },
    ],
    notes: 'でも means "but / however" at the start of a sentence.',
  },
  {
    id: 'c10', title: 'Making Weekend Plans', level: 'Basic N5',
    lines: [
      { speaker: 'Ren', jp: '土曜日、いっしょに映画を見ませんか。', hira: 'どようび、いっしょにえいがをみませんか。', romaji: 'Doyoubi, issho ni eiga o mimasen ka.', en: 'Won’t you watch a movie together on Saturday?' },
      { speaker: 'Priya', jp: 'いいですね！何時に会いますか。', hira: 'いいですね！なんじにあいますか。', romaji: 'Ii desu ne! Nanji ni aimasu ka.', en: 'Sounds great! What time shall we meet?' },
      { speaker: 'Ren', jp: '二時に駅の前で会いましょう。', hira: 'にじにえきのまえであいましょう。', romaji: 'Niji ni eki no mae de aimashou.', en: 'Let’s meet in front of the station at 2 o’clock.' },
    ],
    notes: '〜ませんか invites politely; 〜ましょう confirms the plan cheerfully!',
  },
];

export const WRITING_DRILLS = [
  { id: 'wd1', type: 'Missing Character', prompt: 'Complete the word for "cherry blossom": さ＿ら', answer: 'く', accepted: ['く', 'ku'], hint: 'Makes the sound "ku" in sa-ku-ra.', full: 'さくら (sakura)' },
  { id: 'wd2', type: 'Missing Character', prompt: 'Complete the word for "thank you": あり＿とう', answer: 'が', accepted: ['が', 'ga'], hint: 'か with dakuten (゛) → "ga".', full: 'ありがとう (arigatou)' },
  { id: 'wd3', type: 'Missing Character', prompt: 'Complete the Katakana word for "coffee": コーヒ＿', answer: 'ー', accepted: ['ー', '-'], hint: 'Long vowel bar in Katakana.', full: 'コーヒー (koohii)' },
  { id: 'wd4', type: 'Missing Particle', prompt: 'Fill in the missing particle: 私はパン＿食べます。', answer: 'を', accepted: ['を', 'o', 'wo'], hint: 'Marks the direct object receiving an action.', full: '私はパンを食べます。' },
  { id: 'wd5', type: 'Missing Particle', prompt: 'Fill in the missing particle: 毎日、七時＿起きます。', answer: 'に', accepted: ['に', 'ni'], hint: 'Used after specific clock times.', full: '毎日、七時に起きます。' },
  { id: 'wd6', type: 'Missing Particle', prompt: 'Fill in the missing particle: ねこ＿好きです。', answer: 'が', accepted: ['が', 'ga'], hint: '好き always takes this subject marker.', full: 'ねこが好きです。' },
  { id: 'wd7', type: 'Complete Word', prompt: 'Type the Hiragana reading of 本 (book):', answer: 'ほん', accepted: ['ほん', 'hon'], hint: 'Starts with "ho" + nasal "n".', full: '本 → ほん (hon)' },
  { id: 'wd8', type: 'Complete Word', prompt: 'Type the Hiragana reading of 水 (water):', answer: 'みず', accepted: ['みず', 'mizu'], hint: 'Starts with "mi" + "zu" (ず).', full: '水 → みず (mizu)' },
];

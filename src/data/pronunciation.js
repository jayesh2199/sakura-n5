// Pronunciation, Mora Timing & Pitch Awareness Guide

export const PRONUNCIATION_SECTIONS = [
  {
    id: 'vowels',
    title: 'The 5 Pure Japanese Vowels',
    desc: 'Japanese vowels never glide or diphthong like English. Keep them crisp, steady, and equal in length.',
    color: 'sakura',
    items: [
      { jp: 'あ / ア', romaji: 'a', guide: '"a" in "father" (open mouth, short)', example: 'あさ (asa — morning)' },
      { jp: 'い / イ', romaji: 'i', guide: '"ee" in "feet" (kept short)', example: 'いぬ (inu — dog)' },
      { jp: 'う / ウ', romaji: 'u', guide: 'Soft "oo" with relaxed, unrounded lips (often whispered in です/ます!)', example: 'うみ (umi — sea)' },
      { jp: 'え / エ', romaji: 'e', guide: '"e" in "bed"', example: 'えき (eki — station)' },
      { jp: 'お / オ', romaji: 'o', guide: '"o" in "or", rounded slightly, no "w" glide', example: 'おちゃ (ocha — tea)' },
    ],
  },
  {
    id: 'consonants',
    title: 'Tricky Consonants Made Simple',
    desc: 'Most consonants sound friendly, except Japanese R, F, and T/S variations:',
    color: 'blue',
    items: [
      { jp: 'ら・り・る・れ・ろ', romaji: 'r-row', guide: 'Not an English R or hard L — gently tap the tongue tip once behind upper teeth (like Spanish "caro" or quick "d").', example: 'さくら (sakura)' },
      { jp: 'ふ / フ', romaji: 'fu', guide: 'Blow softly through relaxed lips — no teeth biting your bottom lip!', example: 'ふゆ (fuyu — winter)' },
      { jp: 'し / ち / つ', romaji: 'shi / chi / tsu', guide: 'Keep them crisp: "she", "chee", and "ts" like the end of "cats".', example: 'つくえ (tsukue — desk)' },
      { jp: 'ん / ン', romaji: 'n', guide: 'Always gets one full beat! Sounds like "m" before b/p/m (e.g. えんぴつ = empitsu).', example: 'にほん (ni-ho-n = 3 beats)' },
    ],
  },
  {
    id: 'mora',
    title: 'Mora Timing (The Secret Rhythm)',
    desc: 'Japanese is rhythm-timed like a metronome! Every character (and small っ, long vowel, or ん) takes ONE equal beat (mora).',
    color: 'matcha',
    items: [
      { jp: 'に・ほ・ん', romaji: 'ni-ho-n', guide: '3 equal beats (NOT 2!). Hold the ん.', example: 'にほん (Japan)' },
      { jp: 'き・っ・て', romaji: 'ki-t-te', guide: '3 equal beats: silence/hold for the small っ!', example: 'きって (stamp) vs きて (come, 2 beats)' },
      { jp: 'こ・お・ひ・い', romaji: 'ko-o-hi-i', guide: '4 equal beats with two stretched vowels.', example: 'コーヒー (coffee)' },
      { jp: 'お・ば・あ・さ・ん', romaji: 'o-ba-a-sa-n', guide: '5 equal beats — shortening the あ turns grandma into aunt!', example: 'おばあさん (grandmother)' },
    ],
  },
  {
    id: 'pitch',
    title: 'Beginner Pitch-Accent Awareness',
    desc: 'Instead of heavy English volume stress, Japanese gently raises (HIGH) and lowers (LOW) voice pitch across beats.',
    color: 'lavender',
    items: [
      { jp: 'はし (箸)', romaji: 'HA-shi (High → Low)', guide: 'Starts high, drops on し → chopsticks.', example: 'はしでたべます (eat with chopsticks)' },
      { jp: 'はし (橋)', romaji: 'ha-SHI (Low → High)', guide: 'Starts low, rises on し → bridge.', example: 'はしをわたります (cross a bridge)' },
      { jp: 'あめ (雨)', romaji: 'A-me (High → Low)', guide: 'Drops pitch → rain.', example: 'あめがふります (it rains)' },
      { jp: 'あめ (飴)', romaji: 'a-ME (Low → High)', guide: 'Rises pitch → candy.', example: 'あめがすきです (I like candy)' },
    ],
  },
];

export const SPEAKING_PHRASES = [
  { id: 'sp1', category: 'Greetings', jp: 'おはようございます', reading: 'おはようございます', romaji: 'ohayou gozaimasu', en: 'Good morning (polite)', tip: 'Drop pitch gently on "gozaimasu"; the final "su" is very soft.' },
  { id: 'sp2', category: 'Greetings', jp: 'こんにちは', reading: 'こんにちは', romaji: 'konnichiwa', en: 'Hello / Good afternoon', tip: 'Remember は is pronounced "wa" here!' },
  { id: 'sp3', category: 'Greetings', jp: 'ありがとうございます', reading: 'ありがとうございます', romaji: 'arigatou gozaimasu', en: 'Thank you very much', tip: 'Stretch "tou" slightly like "toh".' },
  { id: 'sp4', category: 'Greetings', jp: 'すみません', reading: 'すみません', romaji: 'sumimasen', en: 'Excuse me / I am sorry', tip: 'Keep each syllable even: su-mi-ma-se-n (5 beats).' },
  { id: 'sp5', category: 'Introduction', jp: 'はじめまして。どうぞよろしくおねがいします。', reading: 'はじめまして。どうぞよろしくおねがいします。', romaji: 'hajimemashite. douzo yoroshiku onegai shimasu.', en: 'Nice to meet you. Please treat me kindly.', tip: 'Pause lightly after はじめまして.' },
  { id: 'sp6', category: 'Classroom', jp: 'もういちどおねがいします。', reading: 'もういちどおねがいします。', romaji: 'mou ichido onegai shimasu.', en: 'One more time, please.', tip: 'Super useful when listening to native speakers!' },
  { id: 'sp7', category: 'Classroom', jp: 'ゆっくりはなしてください。', reading: 'ゆっくりはなしてください。', romaji: 'yukkuri hanashite kudasai.', en: 'Please speak slowly.', tip: 'Hold the pause on the small っ in ゆっくり.' },
  { id: 'sp8', category: 'Daily Life', jp: 'これをください。', reading: 'これをください。', romaji: 'kore o kudasai.', en: 'This one, please.', tip: 'Pronounce を cleanly as "o".' },
  { id: 'sp9', category: 'Daily Life', jp: 'えきはどこですか。', reading: 'えきはどこですか。', romaji: 'eki wa doko desu ka.', en: 'Where is the train station?', tip: 'Raise intonation gently at the end か.' },
  { id: 'sp10', category: 'Daily Life', jp: 'おげんきですか。', reading: 'おげんきですか。', romaji: 'ogenki desu ka.', en: 'How are you?', tip: 'The "u" in です is softly whispered ("des-ka").' },
];

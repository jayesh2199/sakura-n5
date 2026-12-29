// Curated JLPT N5 Beginner Vocabulary Study List (NOT an official exhaustive syllabus)
// Every entry verified for spelling, reading, romaji, natural example sentence, and Hinglish aid.

export const VOCAB_CATEGORIES = [
  'Greetings', 'Numbers', 'Time & Dates', 'Days & Months', 'Family & People',
  'School & Education', 'Food & Drinks', 'Fruits & Vegetables', 'Animals',
  'Body Parts', 'Colors', 'Clothing', 'Places', 'Transportation',
  'Weather & Nature', 'Everyday Objects', 'Verbs', 'Adjectives',
  'Adverbs & Question Words', 'Common Phrases',
];

const V = (id, jp, reading, romaji, en, hinglish, category, pos, diff, exJp, exEn, related = [], note = '', pron = '') => ({
  id, jp, kanji: jp !== reading ? jp : '', reading, romaji, en, hinglish, category, pos, difficulty: diff,
  pron: pron || `Pronounced "${romaji}".`,
  example: { jp: exJp, en: exEn },
  related,
  note: note || `Common beginner N5 ${pos.toLowerCase()}.`,
});

export const VOCABULARY = [
  // Greetings
  V('v1', 'おはようございます', 'おはようございます', 'ohayou gozaimasu', 'Good morning (polite)', 'Suprabhat / Good morning (respectful)', 'Greetings', 'Expression', 1, '先生、おはようございます。', 'Good morning, teacher.', ['こんにちは', 'こんばんは'], 'Use おはよう with close friends; add ございます for politeness.'),
  V('v2', 'こんにちは', 'こんにちは', 'konnichiwa', 'Hello / Good afternoon', 'Namaste / Hello', 'Greetings', 'Expression', 1, 'こんにちは、元気ですか。', 'Hello, how are you?', ['おはよう', 'こんばんは'], 'Written with は at the end, pronounced "wa".'),
  V('v3', 'こんばんは', 'こんばんは', 'konbanwa', 'Good evening', 'Shubh sandhya / Good evening', 'Greetings', 'Expression', 1, 'こんばんは。寒いですね。', 'Good evening. It is cold, isn’t it?', ['こんにちは'], 'Used after sunset; は is pronounced "wa".'),
  V('v4', 'ありがとうございます', 'ありがとうございます', 'arigatou gozaimasu', 'Thank you very much', 'Bahut dhanyavaad / Shukriya', 'Greetings', 'Expression', 1, 'どうもありがとうございます。', 'Thank you very much.', ['すみません', 'どういたしまして'], 'Casual form is ありがとう.'),
  V('v5', 'すみません', 'すみません', 'sumimasen', 'Excuse me / I am sorry', 'Maaf kijiye / Excuse me', 'Greetings', 'Expression', 1, 'すみません、えきはどこですか。', 'Excuse me, where is the station?', ['ごめんなさい', 'ありがとう'], 'Works for getting attention, light apology, and polite thanks.'),
  V('v6', 'ごめんなさい', 'ごめんなさい', 'gomen nasai', 'I am sorry', 'Mujhe maaf karo', 'Greetings', 'Expression', 1, 'おそくなって、ごめんなさい。', 'I am sorry for being late.', ['すみません'], 'More personal apology than すみません.'),
  V('v7', 'さようなら', 'さようなら', 'sayounara', 'Goodbye', 'Alvida (lambi judaai ke liye)', 'Greetings', 'Expression', 1, '先生、さようなら。', 'Goodbye, teacher.', ['じゃあね', 'またあした'], 'Used for formal or longer goodbyes; friends say じゃあね or またね.'),
  V('v8', 'いただきます', 'いただきます', 'itadakimasu', 'Phrase before eating (humble thanks)', 'Khana shuru karne se pehle shukriya', 'Greetings', 'Expression', 1, 'いただきます！', 'Thank you for the meal! (before eating)', ['ごちそうさまでした'], 'Literally "I humbly receive".'),
  V('v9', 'ごちそうさまでした', 'ごちそうさまでした', 'gochisousama deshita', 'Thank you for the meal (after eating)', 'Khana bahut achha tha, shukriya', 'Greetings', 'Expression', 1, 'おいしかったです。ごちそうさまでした。', 'It was delicious. Thank you for the meal.', ['いただきます'], 'Always said after finishing food or drink.'),
  V('v10', 'はじめまして', 'はじめまして', 'hajimemashite', 'Nice to meet you (first time)', 'Aapse pehli baar milkar khushi hui', 'Greetings', 'Expression', 1, 'はじめまして。田中です。', 'Nice to meet you. I am Tanaka.', ['よろしくおねがいします'], 'Said only the very first time you meet someone.'),

  // Numbers
  V('v11', '一', 'いち', 'ichi', 'one (1)', 'ek', 'Numbers', 'Number', 1, 'りんごを一つください。', 'One apple, please.', ['二', '三'], 'Counter for general objects is ひとつ.'),
  V('v12', '二', 'に', 'ni', 'two (2)', 'do', 'Numbers', 'Number', 1, '二時に会いましょう。', 'Let’s meet at 2 o’clock.', ['一', '三'], 'Counter for general objects is ふたつ.'),
  V('v13', '三', 'さん', 'san', 'three (3)', 'teen', 'Numbers', 'Number', 1, 'ペンが三本あります。', 'There are three pens.', ['二', '四'], 'Watch sound change in 三百 (さんびゃく).'),
  V('v14', '四', 'よん / し', 'yon / shi', 'four (4)', 'chaar', 'Numbers', 'Number', 1, '四時におきます。', 'I wake up at 4 o’clock.', ['五', '七'], '4 o’clock is よじ (not よんじ!). し is often avoided in daily counting.'),
  V('v15', '五', 'ご', 'go', 'five (5)', 'paanch', 'Numbers', 'Number', 1, '五分まってください。', 'Please wait five minutes.', ['四', '六'], 'General object counter is いつつ.'),
  V('v16', '六', 'ろく', 'roku', 'six (6)', 'chhah', 'Numbers', 'Number', 1, '六時に食べます。', 'I eat at 6 o’clock.', ['五', '七'], 'General object counter is むっつ.'),
  V('v17', '七', 'なな / しち', 'nana / shichi', 'seven (7)', 'saat', 'Numbers', 'Number', 1, '七時におきます。', 'I wake up at 7 o’clock.', ['六', '八'], '7 o’clock is しちじ; July is しちがつ.'),
  V('v18', '八', 'はち', 'hachi', 'eight (8)', 'aath', 'Numbers', 'Number', 1, '八時に学校へ行きます。', 'I go to school at 8 o’clock.', ['七', '九'], 'Watch 八百 = はっぴゃく.'),
  V('v19', '九', 'きゅう / く', 'kyuu / ku', 'nine (9)', 'nau', 'Numbers', 'Number', 1, '九時にねます。', 'I go to sleep at 9 o’clock.', ['八', '十'], '9 o’clock is くじ (not きゅうじ).'),
  V('v20', '十', 'じゅう', 'juu', 'ten (10)', 'das', 'Numbers', 'Number', 1, '十円あります。', 'I have 10 yen.', ['百', '千'], 'Combine easily: 11 = じゅういち, 20 = にじゅう.'),
  V('v21', '百', 'ひゃく', 'hyaku', 'hundred (100)', 'sau', 'Numbers', 'Number', 2, 'この本は百円です。', 'This book is 100 yen.', ['千', '万'], 'Irregular: 300 = さんびゃく, 600 = ろっぴゃく, 800 = はっぴゃく.'),
  V('v22', '千', 'せん', 'sen', 'thousand (1,000)', 'hazaar', 'Numbers', 'Number', 2, '三千円です。', 'It is 3,000 yen.', ['百', '万'], 'Irregular: 3,000 = さんぜん, 8,000 = はっせん.'),
  V('v23', '万', 'まん', 'man', 'ten thousand (10,000)', 'das hazaar', 'Numbers', 'Number', 2, '一万円あります。', 'I have 10,000 yen.', ['千'], 'Japanese counts large numbers in units of 10,000!'),

  // Time & Dates
  V('v24', '今', 'いま', 'ima', 'now', 'abhi', 'Time & Dates', 'Noun', 1, '今、何時ですか。', 'What time is it now?', ['今日', 'あと'], 'Used very frequently with 時.'),
  V('v25', '今日', 'きょう', 'kyou', 'today', 'aaj', 'Time & Dates', 'Noun', 1, '今日はいい天気ですね。', 'Today is nice weather, isn’t it?', ['きのう', 'あした'], 'Special reading! きょう (not こんにち here).'),
  V('v26', '明日', 'あした', 'ashita', 'tomorrow', 'kal (aane wala)', 'Time & Dates', 'Noun', 1, '明日、学校があります。', 'There is school tomorrow.', ['今日', 'きのう'], 'Polite alternative: あす.'),
  V('v27', '昨日', 'きのう', 'kinou', 'yesterday', 'kal (beeta hua)', 'Time & Dates', 'Noun', 1, '昨日、本を読みました。', 'I read a book yesterday.', ['今日', 'あした'], 'Often triggers past tense (~ました).'),
  V('v28', '毎日', 'まいにち', 'mainichi', 'every day', 'roz / har din', 'Time & Dates', 'Noun/Adverb', 1, '毎日、日本語を勉強します。', 'I study Japanese every day.', ['まいあさ', 'まいばん'], 'No に particle needed after 毎日.'),
  V('v29', '朝', 'あさ', 'asa', 'morning', 'subah', 'Time & Dates', 'Noun', 1, '朝、パンを食べます。', 'I eat bread in the morning.', ['ひる', 'よる'], 'This morning is けさ.'),
  V('v30', '夜', 'よる', 'yoru', 'night / evening', 'raat', 'Time & Dates', 'Noun', 1, '夜、テレビを見ます。', 'I watch TV at night.', ['あさ', 'ばん'], 'Compare ばん (evening).'),
  V('v31', '時間', 'じかん', 'jikan', 'time / hour (duration)', 'samay / ghanta', 'Time & Dates', 'Noun', 2, '時間がありません。', 'I do not have time.', ['時', '分'], '時 = o’clock, 時間 = duration/time.'),
  V('v32', '半', 'はん', 'han', 'half (past)', 'aadha / saadhe', 'Time & Dates', 'Suffix', 2, '今、七時半です。', 'It is 7:30 now.', ['分', '時'], 'Placed right after 時 to mean :30.'),

  // Days & Months
  V('v33', '月曜日', 'げつようび', 'getsuyoubi', 'Monday', 'Somvaar', 'Days & Months', 'Noun', 1, '月曜日にテストがあります。', 'There is a test on Monday.', ['火曜日', '日曜日'], '月 means moon!'),
  V('v34', '火曜日', 'かようび', 'kayoubi', 'Tuesday', 'Mangalvaar', 'Days & Months', 'Noun', 1, '火曜日は休みです。', 'Tuesday is a day off.', ['月曜日', '水曜日'], '火 means fire!'),
  V('v35', '水曜日', 'すいようび', 'suiyoubi', 'Wednesday', 'Budhvaar', 'Days & Months', 'Noun', 1, '水曜日に水泳します。', 'I swim on Wednesday.', ['火曜日', '木曜日'], '水 means water!'),
  V('v36', '木曜日', 'もくようび', 'mokuyoubi', 'Thursday', 'Guruvaar', 'Days & Months', 'Noun', 1, '木曜日に会いましょう。', 'Let’s meet on Thursday.', ['水曜日', '金曜日'], '木 means tree!'),
  V('v37', '金曜日', 'きんようび', 'kinyoubi', 'Friday', 'Shukravaar', 'Days & Months', 'Noun', 1, '金曜日の夜が好きです。', 'I like Friday nights.', ['木曜日', '土曜日'], '金 means gold/money!'),
  V('v38', '土曜日', 'どようび', 'doyoubi', 'Saturday', 'Shanivaar', 'Days & Months', 'Noun', 1, '土曜日は買い物に行きます。', 'I go shopping on Saturday.', ['金曜日', '日曜日'], '土 means earth/soil!'),
  V('v39', '日曜日', 'にちようび', 'nichiyoubi', 'Sunday', 'Ravivaar', 'Days & Months', 'Noun', 1, '日曜日にねます。', 'I sleep on Sunday.', ['土曜日', '月曜日'], '日 means sun/day!'),
  V('v40', '一月', 'いちがつ', 'ichigatsu', 'January', 'January (mahina 1)', 'Days & Months', 'Noun', 1, '一月は寒いです。', 'January is cold.', ['二月', '四月'], 'Number + がつ = month! Watch 4 (しがつ), 7 (しちがつ), 9 (くがつ).'),
  V('v41', '四月', 'しがつ', 'shigatsu', 'April', 'April (mahina 4)', 'Days & Months', 'Noun', 2, '四月にさくらがさきます。', 'Cherry blossoms bloom in April.', ['一月', '九月'], 'Always しがつ, never よんがつ.'),

  // Family & People
  V('v42', '私', 'わたし', 'watashi', 'I / me', 'main', 'Family & People', 'Pronoun', 1, '私は学生です。', 'I am a student.', ['あなた', '友だち'], 'Polite neutral word for "I". Often omitted when clear.'),
  V('v43', '友だち', 'ともだち', 'tomodachi', 'friend', 'dost', 'Family & People', 'Noun', 1, '友だちとえいがを見ます。', 'I watch a movie with my friend.', ['人', '先生'], 'Works for singular and plural.'),
  V('v44', '先生', 'せんせい', 'sensei', 'teacher', 'shikshak / sir-ma’am', 'Family & People', 'Noun', 1, '山田先生はやさしいです。', 'Teacher Yamada is kind.', ['学生'], 'Never use せんせい for your own job (say きょうし).'),
  V('v45', '学生', 'がくせい', 'gakusei', 'student', 'chhatra / student', 'Family & People', 'Noun', 1, '私は大学の学生です。', 'I am a university student.', ['先生', '学校'], 'Also paired with 大学 (だいがく).'),
  V('v46', '家族', 'かぞく', 'kazoku', 'family', 'parivaar', 'Family & People', 'Noun', 1, '家族は四人です。', 'There are four people in my family.', ['父', '母'], 'Say ごかぞく for someone else’s family.'),
  V('v47', '父', 'ちち', 'chichi', 'my father', 'mere pitaji / papa', 'Family & People', 'Noun', 1, '父は会社員です。', 'My father is an office worker.', ['母', 'お父さん'], 'Use お父さん when talking to your dad or about someone else’s dad.'),
  V('v48', '母', 'はは', 'haha', 'my mother', 'meri mataji / mummy', 'Family & People', 'Noun', 1, '母は料理が上手です。', 'My mother is good at cooking.', ['父', 'お母さん'], 'Use お母さん for someone else’s mother or calling your own.'),
  V('v49', '兄', 'あに', 'ani', 'my older brother', 'mera bada bhai', 'Family & People', 'Noun', 2, '兄は東京にいます。', 'My older brother is in Tokyo.', ['姉', '弟'], 'Other people’s: おにいさん.'),
  V('v50', '姉', 'あね', 'ane', 'my older sister', 'meri badi behen', 'Family & People', 'Noun', 2, '姉は二十歳です。', 'My older sister is 20 years old.', ['兄', '妹'], 'Other people’s: おねえさん.'),
  V('v51', '弟', 'おとうと', 'otouto', 'my younger brother', 'mera chhota bhai', 'Family & People', 'Noun', 2, '弟は小学生です。', 'My younger brother is in elementary school.', ['妹', '兄'], 'Other people’s: おとうとさん.'),
  V('v52', '妹', 'いもうと', 'imouto', 'my younger sister', 'meri chhoti behen', 'Family & People', 'Noun', 2, '妹が一人います。', 'I have one younger sister.', ['弟', '姉'], 'Other people’s: いもうとさん.'),
  V('v53', '人', 'ひと', 'hito', 'person', 'vyakti / insaan', 'Family & People', 'Noun', 1, 'あの人はだれですか。', 'Who is that person?', ['男', '女'], 'Nationality suffix: にほんじん (Japanese person).'),
  V('v54', '子ども', 'こども', 'kodomo', 'child', 'bachcha', 'Family & People', 'Noun', 1, '子どもが公園で遊びます。', 'Children play in the park.', ['人', '家族'], 'Works for singular or plural.'),

  // School & Education
  V('v55', '学校', 'がっこう', 'gakkou', 'school', 'school / vidyalaya', 'School & Education', 'Noun', 1, 'バスで学校へ行きます。', 'I go to school by bus.', ['教室', '大学'], 'Notice the small っ pause: ga-k-ko-u.'),
  V('v56', '大学', 'だいがく', 'daigaku', 'university / college', 'college / university', 'School & Education', 'Noun', 1, '大学で日本語を学びます。', 'I study Japanese at university.', ['学校', '学生'], 'Literally "big learning".'),
  V('v57', '教室', 'きょうしつ', 'kyoushitsu', 'classroom', 'kaksha / classroom', 'School & Education', 'Noun', 2, '教室に学生がいます。', 'There are students in the classroom.', ['学校', 'つくえ'], 'Small ょ changes きよ to きょ!'),
  V('v58', '本', 'ほん', 'hon', 'book', 'kitaab', 'School & Education', 'Noun', 1, '図書館で本を読みます。', 'I read a book at the library.', ['ノート', 'じしょ'], 'Also used as a counter for long cylindrical objects.'),
  V('v59', '辞書', 'じしょ', 'jisho', 'dictionary', 'shabdkosh / dictionary', 'School & Education', 'Noun', 2, '新しい辞書を買いました。', 'I bought a new dictionary.', ['本', 'ことば'], 'Very useful for N5 reading.'),
  V('v60', '鉛筆', 'えんぴつ', 'enpitsu', 'pencil', 'pencil', 'School & Education', 'Noun', 1, '鉛筆で名前を書きます。', 'I write my name with a pencil.', ['ペン', 'ノート'], 'ん sounds like "m" before p ("empitsu").'),
  V('v61', 'ノート', 'ノート', 'nooto', 'notebook', 'copy / notebook', 'School & Education', 'Noun', 1, 'ノートに書きます。', 'I write in my notebook.', ['本', 'えんぴつ'], 'Katakana loanword with long ー.'),
  V('v62', '日本語', 'にほんご', 'nihongo', 'Japanese language', 'Japanese bhasha', 'School & Education', 'Noun', 1, '日本語が少しわかります。', 'I understand a little Japanese.', ['英語', '日本'], 'Add 語 (ご) to a country name to mean its language.'),
  V('v63', '英語', 'えいご', 'eigo', 'English language', 'Angrezi bhasha', 'School & Education', 'Noun', 1, '英語を話します。', 'I speak English.', ['日本語'], 'Long vowel えい sounds like long "ee".'),
  V('v64', 'しゅくだい', 'しゅくだい', 'shukudai', 'homework', 'homework / grih-karya', 'School & Education', 'Noun', 2, 'しゅくだいをします。', 'I do my homework.', ['勉強'], 'Paired with する (to do).'),

  // Food & Drinks
  V('v65', '水', 'みず', 'mizu', 'water (cold/room temp)', 'paani', 'Food & Drinks', 'Noun', 1, '水を飲みます。', 'I drink water.', ['おちゃ', 'ぎゅうにゅう'], 'Polite form: おみず. Hot water is おゆ.'),
  V('v66', 'お茶', 'おちゃ', 'ocha', 'green tea / tea', 'chai / green tea', 'Food & Drinks', 'Noun', 1, '毎日、お茶を飲みます。', 'I drink tea every day.', ['コーヒー', 'みず'], 'Usually refers to Japanese green tea unless specified.'),
  V('v67', 'コーヒー', 'コーヒー', 'koohii', 'coffee', 'coffee', 'Food & Drinks', 'Noun', 1, '朝、コーヒーを飲みます。', 'I drink coffee in the morning.', ['お茶', 'ミルク'], 'Watch both long vowel marks ー.'),
  V('v68', '牛乳', 'ぎゅうにゅう', 'gyuunyuu', 'milk', 'doodh', 'Food & Drinks', 'Noun', 2, '牛乳が好きです。', 'I like milk.', ['パン', 'ミルク'], 'Literally "cow milk". Katakana ミルク also exists.'),
  V('v69', 'ごはん', 'ごはん', 'gohan', 'cooked rice / meal', 'chawal / khana', 'Food & Drinks', 'Noun', 1, '朝ごはんを食べました。', 'I ate breakfast.', ['パン', 'たまご'], 'あさごはん = breakfast, ひるごはん = lunch, ばんごはん = dinner.'),
  V('v70', 'パン', 'パン', 'pan', 'bread', 'bread / roti', 'Food & Drinks', 'Noun', 1, 'パン屋でパンを買います。', 'I buy bread at the bakery.', ['ごはん', 'バター'], 'Originally from Portuguese "pão"!'),
  V('v71', '卵', 'たまご', 'tamago', 'egg', 'anda', 'Food & Drinks', 'Noun', 1, '卵を二つ買います。', 'I buy two eggs.', ['ごはん', 'にく'], 'Common breakfast ingredient in Japan.'),
  V('v72', '魚', 'さかな', 'sakana', 'fish', 'machhli', 'Food & Drinks', 'Noun', 1, '魚を食べます。', 'I eat fish.', ['にく', 'すし'], 'Used for both the animal and food.'),
  V('v73', '肉', 'にく', 'niku', 'meat', 'maans / meat', 'Food & Drinks', 'Noun', 1, '肉は食べません。', 'I do not eat meat.', ['魚', 'やさい'], 'とりにく = chicken, ぎゅうにく = beef.'),
  V('v74', 'すし', 'すし', 'sushi', 'sushi', 'sushi', 'Food & Drinks', 'Noun', 1, 'すしが大好きです。', 'I love sushi.', ['魚', 'ごはん'], 'Often written politely as おすし.'),
  V('v75', 'ラーメン', 'ラーメン', 'raamen', 'ramen', 'ramen noodles', 'Food & Drinks', 'Noun', 1, 'ラーメンはおいしいです。', 'Ramen is delicious.', ['ごはん', 'みず'], 'Popular Japanese noodle soup.'),

  // Fruits & Vegetables
  V('v76', 'りんご', 'りんご', 'ringo', 'apple', 'seb', 'Fruits & Vegetables', 'Noun', 1, '赤いりんごを食べます。', 'I eat a red apple.', ['みかん', 'バナナ'], 'Usually written in Hiragana.'),
  V('v77', 'バナナ', 'バナナ', 'banana', 'banana', 'kela', 'Fruits & Vegetables', 'Noun', 1, '朝、バナナを食べます。', 'I eat a banana in the morning.', ['りんご'], 'Katakana word.'),
  V('v78', 'みかん', 'みかん', 'mikan', 'mandarin orange', 'santra / orange', 'Fruits & Vegetables', 'Noun', 1, '冬にみかんを食べます。', 'I eat mandarin oranges in winter.', ['りんご'], 'Winter favorite in Japan!'),
  V('v79', '野菜', 'やさい', 'yasai', 'vegetable', 'sabzi', 'Fruits & Vegetables', 'Noun', 1, '野菜をたくさん食べます。', 'I eat lots of vegetables.', ['くだもの', 'トマト'], 'General word for vegetables.'),
  V('v80', '果物', 'くだもの', 'kudamono', 'fruit', 'phal', 'Fruits & Vegetables', 'Noun', 2, '果物が好きです。', 'I like fruit.', ['りんご', '野菜'], 'Literally "things from trees".'),
  V('v81', 'トマト', 'トマト', 'tomato', 'tomato', 'tamatar', 'Fruits & Vegetables', 'Noun', 1, 'サラダにトマトがあります。', 'There is tomato in the salad.', ['野菜'], 'Katakana loanword.'),

  // Animals
  V('v82', '犬', 'いぬ', 'inu', 'dog', 'kutta', 'Animals', 'Noun', 1, 'いぬがかわいいです。', 'The dog is cute.', ['ねこ', 'とり'], 'Friendly Shiba Inu like Sakura!'),
  V('v83', '猫', 'ねこ', 'neko', 'cat', 'billi', 'Animals', 'Noun', 1, 'しろいねこがいます。', 'There is a white cat.', ['いぬ', 'とり'], 'White cat like Mochi!'),
  V('v84', '鳥', 'とり', 'tori', 'bird', 'panchhi / chidiya', 'Animals', 'Noun', 1, 'そらに鳥がいます。', 'There are birds in the sky.', ['いぬ', 'ねこ'], 'Also appears in とりにく (chicken meat).'),
  V('v85', 'うさぎ', 'うさぎ', 'usagi', 'rabbit', 'khargosh', 'Animals', 'Noun', 1, 'うさぎのえがすきです。', 'I like pictures of rabbits.', ['ねこ'], 'Bunny like Yuki!'),

  // Body Parts
  V('v86', '目', 'め', 'me', 'eye', 'aankh', 'Body Parts', 'Noun', 1, '目がいたいです。', 'My eyes hurt.', ['みみ', 'くち'], 'Also used as a suffix for ordinal numbers (1st = 一つ目).'),
  V('v87', '耳', 'みみ', 'mimi', 'ear', 'kaan', 'Body Parts', 'Noun', 1, 'ねこのみみはかわいいです。', 'Cat ears are cute.', ['目', 'くち'], 'Remember to count with two strokes in Hiragana み.'),
  V('v88', '口', 'くち', 'kuchi', 'mouth / entrance', 'muh / darwaza', 'Body Parts', 'Noun', 1, 'えきのひがし口です。', 'It is the east exit of the station.', ['目', 'て'], 'Also means gate/exit in compound words like 出口.'),
  V('v89', '手', 'て', 'te', 'hand', 'haath', 'Body Parts', 'Noun', 1, '手をあらいます。', 'I wash my hands.', ['あし', 'あたま'], 'Super common kanji component!'),
  V('v90', '足', 'あし', 'ashi', 'foot / leg', 'pair', 'Body Parts', 'Noun', 1, '足がはやいです。', 'He/she is fast on foot.', ['て'], 'Covers both foot and leg in everyday speech.'),
  V('v91', '頭', 'あたま', 'atama', 'head', 'sir / dimaag', 'Body Parts', 'Noun', 2, '頭が痛いです。', 'I have a headache.', ['目', 'て'], 'あたまがいい means "smart".'),

  // Colors
  V('v92', '赤い', 'あかい', 'akai', 'red (adj.)', 'laal', 'Colors', 'i-Adjective', 1, '赤い車です。', 'It is a red car.', ['白い', '青い'], 'Noun form is あか.'),
  V('v93', '青い', 'あおい', 'aoi', 'blue (adj.)', 'neela', 'Colors', 'i-Adjective', 1, '青い空がきれいです。', 'The blue sky is pretty.', ['赤い', '白い'], 'Can also mean green for traffic lights (青信号)!'),
  V('v94', '白い', 'しろい', 'shiroi', 'white (adj.)', 'safed', 'Colors', 'i-Adjective', 1, '白いねこです。', 'It is a white cat.', ['黒い', '赤い'], 'Noun form is しろ.'),
  V('v95', '黒い', 'くろい', 'kuroi', 'black (adj.)', 'kaala', 'Colors', 'i-Adjective', 1, '黒いかばんを買いました。', 'I bought a black bag.', ['白い'], 'Noun form is くろ.'),
  V('v96', '黄色い', 'きいろい', 'kiiroi', 'yellow (adj.)', 'peela', 'Colors', 'i-Adjective', 2, '黄色い花がさきました。', 'Yellow flowers bloomed.', ['みどり'], 'Noun form is きいろ.'),
  V('v97', '緑', 'みどり', 'midori', 'green (noun)', 'hara', 'Colors', 'Noun', 2, 'みどりのペンです。', 'It is a green pen.', ['青い'], 'Uses の before a noun (NOT い!).'),

  // Clothing
  V('v98', 'シャツ', 'シャツ', 'shatsu', 'shirt', 'shirt / kameej', 'Clothing', 'Noun', 1, '白いシャツを着ます。', 'I wear a white shirt.', ['ふく', 'くつ'], 'Use 着ます (きます) for upper body clothes.'),
  V('v99', '服', 'ふく', 'fuku', 'clothes', 'kapde', 'Clothing', 'Noun', 1, '新しい服を買います。', 'I buy new clothes.', ['シャツ', 'くつ'], 'General word for clothing.'),
  V('v100', '靴', 'くつ', 'kutsu', 'shoes', 'joote', 'Clothing', 'Noun', 1, 'ここで靴をぬぎます。', 'Take off your shoes here.', ['ふく', 'ぼうし'], 'Use はきます (wear on feet/legs).'),
  V('v101', '帽子', 'ぼうし', 'boushi', 'hat / cap', 'topi', 'Clothing', 'Noun', 2, '帽子をかぶります。', 'I put on a hat.', ['ふく'], 'Use かぶります (wear on head).'),

  // Places
  V('v102', '駅', 'えき', 'eki', 'train station', 'railway station', 'Places', 'Noun', 1, '駅まで歩きます。', 'I walk to the station.', ['電車', 'バス'], 'Essential word in Japan!'),
  V('v103', '家', 'いえ / うち', 'ie / uchi', 'house / home', 'ghar', 'Places', 'Noun', 1, '家に帰ります。', 'I go back home.', ['へや', '町'], 'いえ = building, うち = one’s home/family.'),
  V('v104', '部屋', 'へや', 'heya', 'room', 'kamra', 'Places', 'Noun', 1, '私の部屋は広いです。', 'My room is spacious.', ['家', 'まど'], 'Remember へ is pronounced "he" inside words.'),
  V('v105', '公園', 'こうえん', 'kouen', 'park', 'park / bagicha', 'Places', 'Noun', 1, '公園で走ります。', 'I run in the park.', ['木', '花'], 'Long o vowel: こ+う.'),
  V('v106', '図書館', 'としょかん', 'toshokan', 'library', 'library / pustakalaya', 'Places', 'Noun', 2, '図書館で勉強します。', 'I study at the library.', ['本', '学校'], 'Compound: としょ (books) + かん (hall).'),
  V('v107', '銀行', 'ぎんこう', 'ginkou', 'bank', 'bank', 'Places', 'Noun', 2, '駅の前に銀行があります。', 'There is a bank in front of the station.', ['駅', 'ゆうびんきょく'], 'Remember で for actions at a place, に for existence.'),
  V('v108', '店', 'みせ', 'mise', 'shop / store', 'dukaan', 'Places', 'Noun', 1, 'あの店はやすいです。', 'That shop is cheap.', ['スーパー'], 'Polite form: おみせ.'),
  V('v109', '病院', 'びょういん', 'byouin', 'hospital', 'aspatal / hospital', 'Places', 'Noun', 2, '病院へ行きます。', 'I go to the hospital.', ['薬'], 'Careful! びよういん = beauty salon (no small ょ!).'),
  V('v110', '日本', 'にほん', 'nihon', 'Japan', 'Japan', 'Places', 'Noun', 1, '日本へ行きたいです。', 'I want to go to Japan.', ['東京', '日本語'], 'Also pronounced にっぽん in formal contexts.'),
  V('v111', 'レストラン', 'レストラン', 'resutoran', 'restaurant', 'restaurant', 'Places', 'Noun', 1, 'レストランで食べます。', 'I eat at a restaurant.', ['カフェ', 'みせ'], 'Katakana loanword.'),

  // Transportation
  V('v112', '電車', 'でんしゃ', 'densha', 'train (electric)', 'train', 'Transportation', 'Noun', 1, '電車で東京へ行きます。', 'I go to Tokyo by train.', ['駅', '地下鉄'], 'で marks the method of transport.'),
  V('v113', 'バス', 'バス', 'basu', 'bus', 'bus', 'Transportation', 'Noun', 1, 'バスに乗ります。', 'I get on the bus.', ['電車', 'タクシー'], 'Use に with のります (get on).'),
  V('v114', '車', 'くるま', 'kuruma', 'car', 'gaadi / car', 'Transportation', 'Noun', 1, '新しい車です。', 'It is a new car.', ['自転車', 'バス'], 'Kanji 車 also reads しゃ inside 電車.'),
  V('v115', '自転車', 'じてんしゃ', 'jitensha', 'bicycle', 'cycle', 'Transportation', 'Noun', 2, '自転車で学校へ行きます。', 'I go to school by bicycle.', ['車'], 'Very common in Japan for students.'),
  V('v116', '飛行機', 'ひこうき', 'hikouki', 'airplane', 'hawai jahaj', 'Transportation', 'Noun', 2, '飛行機で日本へ行きます。', 'I go to Japan by airplane.', ['電車'], 'Literal: "flying machine".'),

  // Weather & Nature
  V('v117', '天気', 'てんき', 'tenki', 'weather', 'mausam', 'Weather & Nature', 'Noun', 1, '今日はいい天気です。', 'Today is nice weather.', ['雨', '雪'], 'Common small talk phrase!'),
  V('v118', '雨', 'あめ', 'ame', 'rain', 'baarish', 'Weather & Nature', 'Noun', 1, '雨がふっています。', 'It is raining.', ['雪', 'かさ'], 'Drops pitch: A-me (compare candy a-ME).'),
  V('v119', '雪', 'ゆき', 'yuki', 'snow', 'barf / snow', 'Weather & Nature', 'Noun', 1, '冬に雪がふります。', 'It snows in winter.', ['雨', '冬'], 'Also a popular gentle Japanese name!'),
  V('v120', '空', 'そら', 'sora', 'sky', 'aasman', 'Weather & Nature', 'Noun', 1, '空が青いです。', 'The sky is blue.', ['雲', '雨'], 'Common nature kanji.'),
  V('v121', '花', 'はな', 'hana', 'flower', 'phool', 'Weather & Nature', 'Noun', 1, 'きれいな花ですね。', 'What a pretty flower!', ['さくら', '木'], 'Notice sakura is cherry blossom!'),
  V('v122', '山', 'やま', 'yama', 'mountain', 'pahad', 'Weather & Nature', 'Noun', 1, '高い山です。', 'It is a tall mountain.', ['川', '海'], 'Mt. Fuji is ふじさん (uses さん reading).'),
  V('v123', '川', 'かわ', 'kawa', 'river', 'nadi', 'Weather & Nature', 'Noun', 1, '川でおよぎます。', 'I swim in the river.', ['山', '海'], 'Looks like three flowing streams.'),
  V('v124', '海', 'うみ', 'umi', 'sea / ocean', 'samudra', 'Weather & Nature', 'Noun', 1, '夏に海へ行きます。', 'I go to the sea in summer.', ['川', '空'], 'Summer beach trip!'),
  V('v125', '桜', 'さくら', 'sakura', 'cherry blossom', 'cherry blossom phool', 'Weather & Nature', 'Noun', 1, '桜がきれいです。', 'The cherry blossoms are beautiful.', ['花', '春'], 'Iconic symbol of Japanese spring.'),

  // Everyday Objects
  V('v126', '傘', 'かさ', 'kasa', 'umbrella', 'chhata', 'Everyday Objects', 'Noun', 1, '傘をさします。', 'I hold up an umbrella.', ['雨'], 'Used with さします or もちます.'),
  V('v127', 'かばん', 'かばん', 'kaban', 'bag', 'bag / jhola', 'Everyday Objects', 'Noun', 1, 'かばんの中に本があります。', 'There is a book inside the bag.', ['さいふ', 'かぎ'], 'Everyday carry bag.'),
  V('v128', '時計', 'とけい', 'tokei', 'clock / watch', 'ghadi', 'Everyday Objects', 'Noun', 2, '壁に時計があります。', 'There is a clock on the wall.', ['時間'], 'Covers both wall clock and wristwatch.'),
  V('v129', '鍵', 'かぎ', 'kagi', 'key', 'chaabi', 'Everyday Objects', 'Noun', 2, '部屋の鍵がありません。', 'My room key is missing.', ['ドア'], 'Often written in Hiragana at N5.'),
  V('v130', '財布', 'さいふ', 'saifu', 'wallet', 'batua / wallet', 'Everyday Objects', 'Noun', 2, '財布を忘れました。', 'I forgot my wallet.', ['お金'], 'Often paired with お金 (okane).'),
  V('v131', 'お金', 'おかね', 'okane', 'money', 'paisa', 'Everyday Objects', 'Noun', 1, 'お金が足りません。', 'I do not have enough money.', ['財布', '円'], 'Always add polite お in normal speech.'),
  V('v132', '電話', 'でんわ', 'denwa', 'telephone / call', 'phone / call', 'Everyday Objects', 'Noun', 1, '母に電話をします。', 'I make a phone call to my mom.', ['スマホ'], 'Compound: electric + speech.'),
  V('v133', '机', 'つくえ', 'tsukue', 'desk', 'desk / table', 'Everyday Objects', 'Noun', 1, '机の上にペンがあります。', 'There is a pen on the desk.', ['いす'], 'Common study furniture.'),
  V('v134', 'いす', 'いす', 'isu', 'chair', 'kursi', 'Everyday Objects', 'Noun', 1, 'いすに座ります。', 'I sit on the chair.', ['机'], 'Usually written in Hiragana.'),

  // Verbs (Dictionary + polite reference in note)
  V('v135', '食べる', 'たべる', 'taberu', 'to eat', 'khana', 'Verbs', 'Ru-Verb', 1, 'りんごを食べます。', 'I eat an apple.', ['飲む', 'ごはん'], 'Group 2 (Ichidan): 食べます / 食べて.'),
  V('v136', '飲む', 'のむ', 'nomu', 'to drink', 'peena', 'Verbs', 'U-Verb', 1, '水を飲みます。', 'I drink water.', ['食べる', '水'], 'Group 1 (Godan): 飲みます / 飲んで.'),
  V('v137', '行く', 'いく', 'iku', 'to go', 'jaana', 'Verbs', 'U-Verb', 1, '学校へ行きます。', 'I go to school.', ['来る', '帰る'], 'Te-form is irregular: いって (NOT いいて!).'),
  V('v138', '来る', 'くる', 'kuru', 'to come', 'aana', 'Verbs', 'Irregular Verb', 1, '友だちが家に来ます。', 'My friend comes to my house.', ['行く', '帰る'], 'Group 3 Irregular: きます / きて / こない.'),
  V('v139', '帰る', 'かえる', 'kaeru', 'to return home', 'ghar wapas jaana', 'Verbs', 'U-Verb', 1, '五時に家に帰ります。', 'I return home at 5 o’clock.', ['行く', '来る'], 'Trick verb! Ends in -eru but is Group 1: かえります / かえって.'),
  V('v140', '見る', 'みる', 'miru', 'to see / watch', 'dekhna', 'Verbs', 'Ru-Verb', 1, 'テレビを見ます。', 'I watch TV.', ['聞く', '読む'], 'Group 2: 見ます / 見て.'),
  V('v141', '聞く', 'きく', 'kiku', 'to listen / ask', 'sunna / poochna', 'Verbs', 'U-Verb', 1, '音楽を聞きます。', 'I listen to music.', ['見る', '話す'], 'Group 1: 聞きます / 聞いて.'),
  V('v142', '読む', 'よむ', 'yomu', 'to read', 'padhna (kitaab)', 'Verbs', 'U-Verb', 1, '毎晩、本を読みます。', 'I read a book every night.', ['書く', '本'], 'Group 1: 読みます / 読んで.'),
  V('v143', '書く', 'かく', 'kaku', 'to write', 'likhna', 'Verbs', 'U-Verb', 1, '漢字を書きます。', 'I write kanji.', ['読む', '鉛筆'], 'Group 1: 書きます / 書いて.'),
  V('v144', '話す', 'はなす', 'hanasu', 'to speak / talk', 'baat karna', 'Verbs', 'U-Verb', 1, '日本語で話します。', 'I speak in Japanese.', ['聞く'], 'Group 1: 話します / 話して.'),
  V('v145', '買う', 'かう', 'kau', 'to buy', 'khareedna', 'Verbs', 'U-Verb', 1, 'パンを買います。', 'I buy bread.', ['店', 'お金'], 'Group 1: 買います / 買って.'),
  V('v146', '寝る', 'ねる', 'neru', 'to sleep', 'sona', 'Verbs', 'Ru-Verb', 1, '十一時に寝ます。', 'I go to bed at 11 o’clock.', ['起きる'], 'Group 2: 寝ます / 寝て.'),
  V('v147', '起きる', 'おきる', 'okiru', 'to wake up / get up', 'uthna', 'Verbs', 'Ru-Verb', 1, '毎朝、六時に起きます。', 'I wake up at 6 every morning.', ['寝る'], 'Group 2: 起きます / 起きて.'),
  V('v148', 'する', 'する', 'suru', 'to do', 'karna', 'Verbs', 'Irregular Verb', 1, '毎日、勉強します。', 'I study every day.', ['勉強'], 'Group 3 Irregular: します / して / しない.'),
  V('v149', '勉強する', 'べんきょうする', 'benkyou suru', 'to study', 'padhai karna', 'Verbs', 'Irregular Verb', 1, '図書館で勉強します。', 'I study at the library.', ['学校', 'する'], 'Noun + する turns many nouns into verbs!'),
  V('v150', 'わかる', 'わかる', 'wakaru', 'to understand', 'samajhna', 'Verbs', 'U-Verb', 1, 'はい、わかります。', 'Yes, I understand.', ['話す'], 'Takes が (NOT を!): 日本語がわかります.'),
  V('v151', 'ある', 'ある', 'aru', 'to exist (things)', 'hona (cheezon ke liye)', 'Verbs', 'U-Verb', 1, '机の上に本があります。', 'There is a book on the desk.', ['いる'], 'Used for inanimate objects, plants, events. Neg: ない.'),
  V('v152', 'いる', 'いる', 'iru', 'to exist (people/animals)', 'hona (logon/jaanwaron ke liye)', 'Verbs', 'Ru-Verb', 1, 'へやにねこがいます。', 'There is a cat in the room.', ['ある'], 'Used for living beings that move on their own.'),
  V('v153', '待つ', 'まつ', 'matsu', 'to wait', 'intezaar karna', 'Verbs', 'U-Verb', 2, '駅で待ちます。', 'I wait at the station.', ['行く'], 'Group 1: 待ちます / 待って.'),
  V('v154', '会う', 'あう', 'au', 'to meet', 'milna', 'Verbs', 'U-Verb', 2, '友だちに会います。', 'I meet my friend.', ['友だち'], 'Marks the person met with に (or と)!'),

  // Adjectives
  V('v155', '大きい', 'おおきい', 'ookii', 'big / large', 'bada', 'Adjectives', 'i-Adjective', 1, '大きいかばんです。', 'It is a big bag.', ['小さい'], 'Neg: 大きくない. Past: 大きかった.'),
  V('v156', '小さい', 'ちいさい', 'chiisai', 'small', 'chhota', 'Adjectives', 'i-Adjective', 1, '小さいいぬです。', 'It is a small dog.', ['大きい'], 'Neg: 小さくない.'),
  V('v157', '新しい', 'あたらしい', 'atarashii', 'new', 'naya', 'Adjectives', 'i-Adjective', 1, '新しい本を買いました。', 'I bought a new book.', ['古い'], 'Opposite of 古い.'),
  V('v158', '古い', 'ふるい', 'furui', 'old (things)', 'purana', 'Adjectives', 'i-Adjective', 1, '古いお寺です。', 'It is an old temple.', ['新しい'], 'For things only — never say 古い人 for elderly people!'),
  V('v159', 'いい / よい', 'いい / よい', 'ii / yoi', 'good', 'achha', 'Adjectives', 'i-Adjective', 1, 'いい天気ですね。', 'Nice weather, isn’t it?', ['わるい'], 'Irregular conjugation uses よ-: よくない (not good), よかった (was good).'),
  V('v160', 'おいしい', 'おいしい', 'oishii', 'delicious / tasty', 'swadisht / tasty', 'Adjectives', 'i-Adjective', 1, 'このラーメンはおいしいです。', 'This ramen is delicious.', ['甘い'], 'Super useful dining expression!'),
  V('v161', '安い', 'やすい', 'yasui', 'cheap / inexpensive', 'sasta', 'Adjectives', 'i-Adjective', 1, 'このみせは安いです。', 'This shop is cheap.', ['高い'], 'Opposite of 高い (expensive/tall).'),
  V('v162', '高い', 'たかい', 'takai', 'expensive / tall / high', 'mehenga / ooncha', 'Adjectives', 'i-Adjective', 1, '富士山は高いです。', 'Mt. Fuji is tall.', ['安い'], 'Meaning depends on context (price vs height).'),
  V('v163', '暑い', 'あつい', 'atsui', 'hot (weather)', 'garm (mausam)', 'Adjectives', 'i-Adjective', 1, '夏は暑いです。', 'Summer is hot.', ['寒い'], 'Different kanji 熱い is for hot objects/drinks!'),
  V('v164', '寒い', 'さむい', 'samui', 'cold (weather)', 'thand (mausam)', 'Adjectives', 'i-Adjective', 1, '今日はとても寒いです。', 'Today is very cold.', ['暑い'], 'For cold drinks/objects, use 冷たい (つめたい).'),
  V('v165', '好き', 'すき', 'suki', 'like / fond of', 'pasand', 'Adjectives', 'na-Adjective', 1, 'ねこが好きです。', 'I like cats.', ['きらい'], 'Takes が (NOT を!): 音楽が好きです.'),
  V('v166', 'きれい', 'きれい', 'kirei', 'pretty / clean', 'sundar / saaf', 'Adjectives', 'na-Adjective', 1, 'きれいな花ですね。', 'What a pretty flower!', ['しずか'], 'TRICK! Ends in い but is a な-adjective (きれいな花).'),
  V('v167', '静か', 'しずか', 'shizuka', 'quiet', 'shaant', 'Adjectives', 'na-Adjective', 1, '図書館は静かです。', 'The library is quiet.', ['にぎやか'], 'Before noun: 静かなへや.'),
  V('v168', '元気', 'げんき', 'genki', 'healthy / energetic', 'swasth / theek', 'Adjectives', 'na-Adjective', 1, 'はい、元気です。', 'Yes, I am doing well.', ['べんり'], 'お元気ですか = How are you?'),
  V('v169', '難しい', 'むずかしい', 'muzukashii', 'difficult', 'mushkil', 'Adjectives', 'i-Adjective', 2, '漢字は少し難しいです。', 'Kanji is a little difficult.', ['やさしい'], 'Opposite is やさしい (easy/kind).'),

  // Adverbs & Question Words
  V('v170', '何', 'なに / なん', 'nani / nan', 'what', 'kya', 'Adverbs & Question Words', 'Question Word', 1, 'これは何ですか。', 'What is this?', ['だれ', 'どこ'], 'Pronounced なん before d/t/n sounds (何ですか = nan desu ka).'),
  V('v171', '誰', 'だれ', 'dare', 'who', 'kaun', 'Adverbs & Question Words', 'Question Word', 1, 'あの人は誰ですか。', 'Who is that person?', ['何', 'どこ'], 'Polite alternative: どなた.'),
  V('v172', 'どこ', 'どこ', 'doko', 'where', 'kahan', 'Adverbs & Question Words', 'Question Word', 1, 'トイレはどこですか。', 'Where is the restroom?', ['いつ', 'ここ'], 'Polite alternative: どちら.'),
  V('v173', 'いつ', 'いつ', 'itsu', 'when', 'kab', 'Adverbs & Question Words', 'Question Word', 1, '誕生日はいつですか。', 'When is your birthday?', ['どこ', '何'], 'Never takes に after it!'),
  V('v174', 'どう', 'どう', 'dou', 'how', 'kaisa', 'Adverbs & Question Words', 'Question Word', 1, '日本はどうですか。', 'How is Japan?', ['どうして'], 'Very handy for asking opinions.'),
  V('v175', 'とても', 'とても', 'totemo', 'very', 'bahut', 'Adverbs & Question Words', 'Adverb', 1, 'とてもおいしいです。', 'It is very delicious.', ['すこし', 'ぜんぜん'], 'Used in positive sentences.'),
  V('v176', '少し', 'すこし', 'sukoshi', 'a little', 'thoda', 'Adverbs & Question Words', 'Adverb', 1, '少し日本語がわかります。', 'I understand a little Japanese.', ['とても', 'たくさん'], 'Casual form: ちょっと.'),
  V('v177', '全然', 'ぜんぜん', 'zenzen', 'not at all (with neg.)', 'bilkul nahi', 'Adverbs & Question Words', 'Adverb', 2, '全然わかりません。', 'I do not understand at all.', ['少し'], 'Always pair with negative verbs/adjectives!'),
  V('v178', 'いつも', 'いつも', 'itsumo', 'always', 'hamesha', 'Adverbs & Question Words', 'Adverb', 1, 'いつもありがとうございます。', 'Thank you as always.', ['ときどき', '毎日'], 'Frequency adverb.'),
  V('v179', 'ときどき', 'ときどき', 'tokidoki', 'sometimes', 'kabhi-kabhi', 'Adverbs & Question Words', 'Adverb', 1, 'ときどき、えいがを見ます。', 'I sometimes watch movies.', ['いつも', '毎日'], 'Easy repetition pattern.'),

  // Common Phrases
  V('v180', 'お願いします', 'おねがいします', 'onegai shimasu', 'please (polite request)', 'kripya / please', 'Common Phrases', 'Expression', 1, 'みずをおねがいします。', 'Water, please.', ['ください'], 'Softer and politer than ください in many situations.'),
  V('v181', 'わかります', 'わかります', 'wakarimasu', 'I understand', 'samajh gaya', 'Common Phrases', 'Expression', 1, 'よくわかります。', 'I understand well.', ['わかりません'], 'Negative: わかりません (I don’t understand).'),
  V('v182', 'だいじょうぶです', 'だいじょうぶです', 'daijoubu desu', 'It is okay / I am fine', 'sab theek hai', 'Common Phrases', 'Expression', 1, 'はい、だいじょうぶです。', 'Yes, I am fine / no problem.', ['はい', 'いいえ'], 'Polite way to decline something or reassure someone.'),
  V('v183', 'もう一度', 'もういちど', 'mou ichido', 'one more time', 'ek baar aur', 'Common Phrases', 'Expression', 1, 'もう一度お願いします。', 'One more time, please.', ['ゆっくり'], 'Essential classroom phrase!'),
  V('v184', 'ゆっくり', 'ゆっくり', 'yukkuri', 'slowly', 'dheere', 'Common Phrases', 'Adverb', 1, 'ゆっくり話してください。', 'Please speak slowly.', ['もう一度'], 'Remember the small っ pause.'),
  V('v185', 'いってきます', 'いってきます', 'itte kimasu', 'I am heading out (leaving home)', 'main ja raha/rahi hoon', 'Common Phrases', 'Expression', 1, 'じゃ、いってきます！', 'Alright, I’m heading out!', ['ただいま'], 'Said when leaving home; reply is いってらっしゃい.'),
  V('v186', 'ただいま', 'ただいま', 'tadaima', 'I am home!', 'main aa gaya/gayi', 'Common Phrases', 'Expression', 1, 'ただいま！', 'I’m home!', ['いってきます'], 'Reply is おかえりなさい (welcome back).'),

  // Countries, Jobs & Workplace
  V('v187', 'インド', 'インド', 'indo', 'India', 'Bharat / India', 'Places', 'Noun', 1, '私はインドから来ました。', 'I came from India.', ['日本'], 'Katakana country name; nationality is インド人.'),
  V('v188', 'アメリカ', 'アメリカ', 'amerika', 'USA / America', 'America', 'Places', 'Noun', 1, 'アメリカは広いです。', 'America is vast.', ['日本', '英語'], 'Katakana loanword.'),
  V('v189', '会社員', 'かいしゃいん', 'kaishain', 'office worker / company employee', 'office employee', 'Family & People', 'Noun', 1, '父は会社員です。', 'My father is an office worker.', ['会社', '銀行員'], 'General word for salaried employees.'),
  V('v190', '医者', 'いしゃ', 'isha', 'doctor', 'doctor', 'Family & People', 'Noun', 2, '姉は医者です。', 'My older sister is a doctor.', ['病院'], 'Use お医者さん politely for someone else.'),
  V('v191', '会社', 'かいしゃ', 'kaisha', 'company / office', 'company / daftar', 'Places', 'Noun', 1, '九時に会社へ行きます。', 'I go to the office at 9.', ['会社員'], 'Literally "meeting society".'),
  V('v192', '空港', 'くうこう', 'kuukou', 'airport', 'airport / hawai adda', 'Places', 'Noun', 2, '空港で友だちに会います。', 'I meet my friend at the airport.', ['飛行機'], '空 (sky) + 港 (port).'),
  V('v193', '郵便局', 'ゆうびんきょく', 'yuubinkyoku', 'post office', 'daak ghar / post office', 'Places', 'Noun', 2, '郵便局は銀行のとなりです。', 'The post office is next to the bank.', ['銀行'], 'Useful for stamps and parcels.'),
  V('v194', 'コンビニ', 'コンビニ', 'konbini', 'convenience store', '24x7 general store', 'Places', 'Noun', 1, 'コンビニでお茶を買います。', 'I buy tea at the convenience store.', ['スーパー', '店'], 'Short for コンビニエンスストア.'),

  // Giving, Receiving & Actions
  V('v195', 'あげる', 'あげる', 'ageru', 'to give (to others)', 'dena (doosron ko)', 'Verbs', 'Ru-Verb', 2, '友だちに本をあげます。', 'I give a book to my friend.', ['もらう', 'くれる'], 'Never use when giving TO yourself.'),
  V('v196', 'もらう', 'もらう', 'morau', 'to receive', 'milna / praapt karna', 'Verbs', 'U-Verb', 2, '母からかばんをもらいました。', 'I received a bag from my mom.', ['あげる', 'くれる'], 'Marks giver with に or から.'),
  V('v197', 'くれる', 'くれる', 'kureru', 'to give (to me/my group)', 'mujhe dena', 'Verbs', 'Ru-Verb', 2, '先生が辞書をくれました。', 'The teacher kindly gave me a dictionary.', ['あげる', 'もらう'], 'Points inward toward the speaker.'),
  V('v198', '作る', 'つくる', 'tsukuru', 'to make / cook', 'banana', 'Verbs', 'U-Verb', 1, '朝ごはんを作ります。', 'I make breakfast.', ['食べる'], 'Group 1: 作ります / 作って.'),
  V('v199', '使う', 'つかう', 'tsukau', 'to use', 'istemal karna', 'Verbs', 'U-Verb', 1, 'えんぴつを使います。', 'I use a pencil.', ['書く'], 'Group 1: 使います / 使って.'),
  V('v200', '働く', 'はたらく', 'hataraku', 'to work', 'kaam karna', 'Verbs', 'U-Verb', 2, '東京で働いています。', 'I work in Tokyo.', ['会社'], 'Group 1: 働きます / 働いて.'),
  V('v201', '住む', 'すむ', 'sumu', 'to live / reside', 'rehna', 'Verbs', 'U-Verb', 2, '大阪に住んでいます。', 'I live in Osaka.', ['家'], 'Always use 〜ています for current residence!'),
  V('v202', '知る', 'しる', 'shiru', 'to know', 'jaanna', 'Verbs', 'U-Verb', 2, 'その店を知っています。', 'I know that shop.', ['わかる'], 'TRICK! Ends in -iru but Group 1; negative is 知りません!'),
  V('v203', '手伝う', 'てつだう', 'tetsudau', 'to help', 'madad karna', 'Verbs', 'U-Verb', 2, '母の料理を手伝います。', 'I help my mom cook.', ['作る'], 'Takes を for the person or task helped.'),
  V('v204', '忘れる', 'わすれる', 'wasureru', 'to forget', 'bhool jaana', 'Verbs', 'Ru-Verb', 2, 'かぎを忘れました。', 'I forgot my keys.', ['覚える'], 'Group 2: 忘れます / 忘れて.'),
  V('v205', '覚える', 'おぼえる', 'oboeru', 'to memorize / remember', 'yaad karna', 'Verbs', 'Ru-Verb', 2, '毎日、漢字を覚えます。', 'I memorize kanji every day.', ['忘れる'], 'Group 2: 覚えます / 覚えて.'),
  V('v206', '洗う', 'あらう', 'arau', 'to wash', 'dhona', 'Verbs', 'U-Verb', 2, '手を洗ってください。', 'Please wash your hands.', ['手'], 'Group 1: 洗います / 洗って.'),
  V('v207', '入る', 'はいる', 'hairu', 'to enter', 'andar aana', 'Verbs', 'U-Verb', 2, '部屋に入ります。', 'I enter the room.', ['出る'], 'TRICK! Group 1 verb: はいります / はいって.'),
  V('v208', '出る', 'でる', 'deru', 'to exit / leave', 'baahar nikalna', 'Verbs', 'Ru-Verb', 2, '七時に家を出ます。', 'I leave home at 7.', ['入る'], 'Uses を for the place exited!'),
  V('v209', '立つ', 'たつ', 'tatsu', 'to stand', 'khada hona', 'Verbs', 'U-Verb', 2, '立ってください。', 'Please stand up.', ['座る'], 'Group 1: 立ちます / 立って.'),
  V('v210', '座る', 'すわる', 'suwaru', 'to sit', 'baithna', 'Verbs', 'U-Verb', 1, 'いすに座ります。', 'I sit on the chair.', ['立つ'], 'Target seat takes に.'),
  V('v211', '歌う', 'うたう', 'utau', 'to sing', 'gaana', 'Verbs', 'U-Verb', 2, '日本の歌を歌います。', 'I sing a Japanese song.', ['音楽'], 'Group 1: 歌います / 歌って.'),
  V('v212', '泳ぐ', 'およぐ', 'oyogu', 'to swim', 'tairna', 'Verbs', 'U-Verb', 2, '夏に海で泳ぎます。', 'I swim in the sea in summer.', ['海', '夏'], 'Group 1: 泳ぎます / 泳いで.'),

  // Health, Hobbies & Everyday Life
  V('v213', '薬', 'くすり', 'kusuri', 'medicine', 'dawai', 'Everyday Objects', 'Noun', 2, '薬を飲みます。', 'I take medicine.', ['病院'], 'In Japanese you "drink" (飲む) medicine!'),
  V('v214', '写真', 'しゃしん', 'shashin', 'photograph / picture', 'photo / tasveer', 'Everyday Objects', 'Noun', 1, '桜の写真をとりました。', 'I took a photo of cherry blossoms.', ['カメラ'], 'Paired with とる (撮る).'),
  V('v215', '音楽', 'おんがく', 'ongaku', 'music', 'sangeet / music', 'Everyday Objects', 'Noun', 1, '毎日、音楽を聞きます。', 'I listen to music every day.', ['歌'], 'Common hobby word.'),
  V('v216', '映画', 'えいが', 'eiga', 'movie', 'film / movie', 'Everyday Objects', 'Noun', 1, '日曜日に映画を見ます。', 'I watch a movie on Sunday.', ['テレビ'], 'Usually paired with 見る.'),
  V('v217', '趣味', 'しゅみ', 'shumi', 'hobby', 'shauk / hobby', 'Everyday Objects', 'Noun', 2, '趣味は読書です。', 'My hobby is reading.', ['映画', '音楽'], 'Often asked during introductions.'),
  V('v218', '料理', 'りょうり', 'ryouri', 'cooking / cuisine', 'khana banana / dish', 'Food & Drinks', 'Noun', 2, '日本料理が好きです。', 'I like Japanese cuisine.', ['食べる'], 'With する: to cook.'),
  V('v219', '紙', 'かみ', 'kami', 'paper', 'kagaz', 'Everyday Objects', 'Noun', 1, '紙を二枚ください。', 'Please give me two sheets of paper.', ['ノート', '本'], 'Counted with 〜枚 (mai).'),
  V('v220', '切符', 'きっぷ', 'kippu', 'ticket (train/bus)', 'ticket', 'Transportation', 'Noun', 2, '駅で切符を買います。', 'I buy a ticket at the station.', ['電車'], 'Watch the small っ pause: ki-p-pu.'),
  V('v221', '地図', 'ちず', 'chizu', 'map', 'naksha / map', 'Everyday Objects', 'Noun', 2, '地図を見て行きます。', 'I look at the map and go.', ['駅'], 'Helpful travel word.'),
  V('v222', '病気', 'びょうき', 'byouki', 'illness / sick', 'beemaari', 'Common Phrases', 'Noun', 2, '病気で学校を休みます。', 'I am absent from school due to illness.', ['病院', '薬'], 'Notice small ょ!'),

  // Useful Adjectives & Connectors
  V('v223', '便利', 'べんり', 'benri', 'convenient / handy', 'suvidhajanak / useful', 'Adjectives', 'na-Adjective', 2, '電車はとても便利です。', 'The train is very convenient.', ['静か'], 'Before noun: 便利なアプリ.'),
  V('v224', '上手', 'じょうず', 'jouzu', 'skillful / good at', 'mahir / achha', 'Adjectives', 'na-Adjective', 2, '日本語が上手ですね。', 'Your Japanese is really good!', ['下手'], 'Takes が! Don’t use for praising yourself.'),
  V('v225', '忙しい', 'いそがしい', 'isogashii', 'busy', 'vyast / busy', 'Adjectives', 'i-Adjective', 2, '今週は忙しいです。', 'I am busy this week.', ['ひま'], 'Neg: 忙しくない.'),
  V('v226', '楽しい', 'たのしい', 'tanoshii', 'fun / enjoyable', 'mazedaar / joyful', 'Adjectives', 'i-Adjective', 1, '勉強は楽しいです。', 'Studying is fun.', ['おもしろい'], 'Past: 楽しかった.'),
];

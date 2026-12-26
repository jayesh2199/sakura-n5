// Complete Hiragana Master Course Data (46 Basic + 25 Dakuten/Handakuten + 33 Yōon + Special Rules)

export const HIRAGANA_GROUPS = [
  { id: 'vowels', title: 'A-Row (Vowels)', chars: ['あ', 'い', 'う', 'え', 'お'] },
  { id: 'k', title: 'K-Row', chars: ['か', 'き', 'く', 'け', 'こ'] },
  { id: 's', title: 'S-Row', chars: ['さ', 'し', 'す', 'せ', 'そ'] },
  { id: 't', title: 'T-Row', chars: ['た', 'ち', 'つ', 'て', 'と'] },
  { id: 'n', title: 'N-Row', chars: ['な', 'に', 'ぬ', 'ね', 'の'] },
  { id: 'h', title: 'H-Row', chars: ['は', 'ひ', 'ふ', 'へ', 'ほ'] },
  { id: 'm', title: 'M-Row', chars: ['ま', 'み', 'む', 'め', 'も'] },
  { id: 'y', title: 'Y-Row', chars: ['や', null, 'ゆ', null, 'よ'] },
  { id: 'r', title: 'R-Row', chars: ['ら', 'り', 'る', 'れ', 'ろ'] },
  { id: 'w', title: 'W-Row & N', chars: ['わ', null, null, null, 'を', 'ん'] },
];

export const HIRAGANA_BASIC = [
  { char: 'あ', romaji: 'a', row: 'vowels', strokes: 3, pron: 'Like "a" in "father" (short, crisp).', mnemonic: 'Looks like an apple with a leaf and a curved stem ("A" for apple).', examples: [{ word: 'あさ', romaji: 'asa', meaning: 'morning' }, { word: 'あめ', romaji: 'ame', meaning: 'rain / candy' }], related: ['お', 'め', 'ぬ'], steps: ['Horizontal line left→right', 'Slightly curved vertical line top→bottom', 'Looping curve starting upper-right sweeping around'] },
  { char: 'い', romaji: 'i', row: 'vowels', strokes: 2, pron: 'Like "ee" in "meet", kept short.', mnemonic: 'Two standing eels side by side ("ee").', examples: [{ word: 'いぬ', romaji: 'inu', meaning: 'dog' }, { word: 'いえ', romaji: 'ie', meaning: 'house' }], related: ['り', 'こ'], steps: ['Left curved downward stroke with small flick', 'Shorter right downward curve'] },
  { char: 'う', romaji: 'u', row: 'vowels', strokes: 2, pron: 'Between "oo" in "food" and "u" in "put", with unrounded lips.', mnemonic: 'A person bending over saying "oo, my back!"', examples: [{ word: 'うみ', romaji: 'umi', meaning: 'sea / ocean' }, { word: 'うま', romaji: 'uma', meaning: 'horse' }], related: ['ら', 'つ'], steps: ['Short angled dash at the top', 'Curved arc sweeping right then down-left'] },
  { char: 'え', romaji: 'e', row: 'vowels', strokes: 2, pron: 'Like "e" in "pet".', mnemonic: 'Looks like an energetic bird/elf leaping ("eh").', examples: [{ word: 'えき', romaji: 'eki', meaning: 'train station' }, { word: 'えんぴつ', romaji: 'enpitsu', meaning: 'pencil' }], related: ['ん', 'そ'], steps: ['Short slanted dash at the top', 'One flowing Z-like curve dipping down and trailing right'] },
  { char: 'お', romaji: 'o', row: 'vowels', strokes: 3, pron: 'Like "o" in "more" (short, pure vowel).', mnemonic: 'Looks like a golf ball landing in a hole — "Oh, nice shot!"', examples: [{ word: 'おちゃ', romaji: 'ocha', meaning: 'tea' }, { word: 'おと', romaji: 'oto', meaning: 'sound' }], related: ['あ', 'す'], steps: ['Short horizontal line', 'Downward stroke that loops around to the bottom-right', 'Small dash at upper right'] },

  { char: 'か', romaji: 'ka', row: 'k', strokes: 3, pron: '"k" + "a" as in "car" (less puff of air).', mnemonic: 'Looks like a cutting blade cutting a card ("ka").', examples: [{ word: 'かさ', romaji: 'kasa', meaning: 'umbrella' }, { word: 'かお', romaji: 'kao', meaning: 'face' }], related: ['が', 'や'], steps: ['Horizontal-then-down curved hook', 'Diagonal stroke cutting through', 'Short angled tick on the right'] },
  { char: 'き', romaji: 'ki', row: 'k', strokes: 4, pron: 'Like English "key", kept short.', mnemonic: 'Looks like an old-fashioned skeleton key.', examples: [{ word: 'き', romaji: 'ki', meaning: 'tree' }, { word: 'きた', romaji: 'kita', meaning: 'north' }], related: ['さ', 'ぎ'], steps: ['Top horizontal line', 'Second horizontal line below', 'Slanted vertical stroke down-right', 'Bottom curved arc'] },
  { char: 'く', romaji: 'ku', row: 'k', strokes: 1, pron: '"k" + Japanese "u" (soft lips).', mnemonic: 'Looks like a cuckoo bird beak ("ku-ku").', examples: [{ word: 'くつ', romaji: 'kutsu', meaning: 'shoes' }, { word: 'くも', romaji: 'kumo', meaning: 'cloud' }], related: ['へ', 'ぐ'], steps: ['Single angled stroke left-down, then right-down like "<"'] },
  { char: 'け', romaji: 'ke', row: 'k', strokes: 3, pron: 'Like "ke" in "kettle".', mnemonic: 'Looks like a keg of tea with a spout.', examples: [{ word: 'けさ', romaji: 'kesa', meaning: 'this morning' }, { word: 'いけ', romaji: 'ike', meaning: 'pond' }], related: ['は', 'に', 'げ'], steps: ['Left vertical curve with slight upward flick', 'Short horizontal bar on the right', 'Right vertical curve sweeping slightly left'] },
  { char: 'こ', romaji: 'ko', row: 'k', strokes: 2, pron: 'Like "co" in "coin" without the "i".', mnemonic: 'Two koi fish swimming parallel.', examples: [{ word: 'こえ', romaji: 'koe', meaning: 'voice' }, { word: 'こども', romaji: 'kodomo', meaning: 'child' }], related: ['ご', 'い'], steps: ['Top horizontal curve with small downward hook', 'Bottom rounded cup curve'] },

  { char: 'さ', romaji: 'sa', row: 's', strokes: 3, pron: 'Like "sa" in "salsa".', mnemonic: 'Same key shape as き, just minus one bar — "sa-dly lost a bar".', examples: [{ word: 'さくら', romaji: 'sakura', meaning: 'cherry blossom' }, { word: 'さかな', romaji: 'sakana', meaning: 'fish' }], related: ['き', 'ち', 'ざ'], steps: ['Horizontal line sloping slightly up', 'Diagonal line cutting down-right', 'Bottom curved arc'] },
  { char: 'し', romaji: 'shi', row: 's', strokes: 1, pron: 'Like English "she" (NOT "si").', mnemonic: 'Looks like a fish hook — "she" goes fishing.', examples: [{ word: 'しろ', romaji: 'shiro', meaning: 'white' }, { word: 'しお', romaji: 'shio', meaning: 'salt' }], related: ['じ', 'く'], steps: ['One smooth stroke straight down then curving gracefully up-right'] },
  { char: 'す', romaji: 'su', row: 's', strokes: 2, pron: 'Like "su" in "super" (soft "u", often whispered in です).', mnemonic: 'A swing looping down — "super swing".', examples: [{ word: 'すし', romaji: 'sushi', meaning: 'sushi' }, { word: 'すいか', romaji: 'suika', meaning: 'watermelon' }], related: ['む', 'ず', 'お'], steps: ['Horizontal bar left→right', 'Vertical stroke down, looping tightly left and curving down'] },
  { char: 'せ', romaji: 'se', row: 's', strokes: 3, pron: 'Like "se" in "set".', mnemonic: 'Looks like a person saying "hey, say something!"', examples: [{ word: 'せんせい', romaji: 'sensei', meaning: 'teacher' }, { word: 'せかい', romaji: 'sekai', meaning: 'world' }], related: ['ぜ', 'さ'], steps: ['Wide horizontal bar', 'Short right vertical stroke with slight hook', 'Left vertical stroke sweeping right'] },
  { char: 'そ', romaji: 'so', row: 's', strokes: 1, pron: 'Like "so" in "soda".', mnemonic: 'A zig-zag sewing stitch — "sew" (so).', examples: [{ word: 'そら', romaji: 'sora', meaning: 'sky' }, { word: 'そと', romaji: 'soto', meaning: 'outside' }], related: ['ぞ', 'ろ', 'る'], steps: ['Single continuous stroke: short zig-zag at top leading into a rounded "C"'] },

  { char: 'た', romaji: 'ta', row: 't', strokes: 4, pron: 'Like "ta" in "taco".', mnemonic: 'Literally spells "t" and "a" together ("ta").', examples: [{ word: 'たまご', romaji: 'tamago', meaning: 'egg' }, { word: 'たべる', romaji: 'taberu', meaning: 'to eat' }], related: ['だ', 'に', 'な'], steps: ['Short horizontal stroke', 'Diagonal downward stroke', 'Upper right horizontal curve', 'Lower right horizontal curve'] },
  { char: 'ち', romaji: 'chi', row: 't', strokes: 2, pron: 'Like "chee" in "cheese" (NOT "ti").', mnemonic: 'Looks like a number 5 with a hat — "cheerleader".', examples: [{ word: 'ちず', romaji: 'chizu', meaning: 'map' }, { word: 'ちち', romaji: 'chichi', meaning: 'my father' }], related: ['さ', 'ら', 'ぢ'], steps: ['Short horizontal bar', 'Downward curve bending into a wide belly loop right-down'] },
  { char: 'つ', romaji: 'tsu', row: 't', strokes: 1, pron: 'Like "ts" in "cats" + soft "u" (NOT "tu").', mnemonic: 'A curling ocean wave — "tsunami"!', examples: [{ word: 'つき', romaji: 'tsuki', meaning: 'moon' }, { word: 'つくえ', romaji: 'tsukue', meaning: 'desk' }], related: ['っ', 'づ', 'う'], steps: ['Single sweeping arc moving right then curving smoothly downward-left'] },
  { char: 'て', romaji: 'te', row: 't', strokes: 1, pron: 'Like "te" in "ten".', mnemonic: 'Looks like the side view of a telephone/hand ("te" means hand!).', examples: [{ word: 'て', romaji: 'te', meaning: 'hand' }, { word: 'てんき', romaji: 'tenki', meaning: 'weather' }], related: ['で', 'そ'], steps: ['One stroke: horizontal right then curving down into a gentle C'] },
  { char: 'と', romaji: 'to', row: 't', strokes: 2, pron: 'Like "to" in "top".', mnemonic: 'A splinter stuck in a "toe".', examples: [{ word: 'とり', romaji: 'tori', meaning: 'bird' }, { word: 'ともだち', romaji: 'tomodachi', meaning: 'friend' }], related: ['ど', 'て'], steps: ['Short angled tick down-right', 'Curved hook starting upper-right sweeping into a C'] },

  { char: 'な', romaji: 'na', row: 'n', strokes: 4, pron: 'Like "na" in "nap".', mnemonic: 'A nun bowing next to a knot ("na").', examples: [{ word: 'なまえ', romaji: 'namae', meaning: 'name' }, { word: 'なつ', romaji: 'natsu', meaning: 'summer' }], related: ['た', 'は', 'ほ'], steps: ['Short horizontal line', 'Diagonal line down-left', 'Small tick on upper right', 'Vertical curve ending in a loop'] },
  { char: 'に', romaji: 'ni', row: 'n', strokes: 3, pron: 'Like "nee" in "knee".', mnemonic: 'Looks like a side view of a "knee" cap.', examples: [{ word: 'にく', romaji: 'niku', meaning: 'meat' }, { word: 'にほん', romaji: 'nihon', meaning: 'Japan' }], related: ['た', 'こ', 'け'], steps: ['Left vertical curved line', 'Upper right horizontal line', 'Lower right horizontal curve'] },
  { char: 'ぬ', romaji: 'nu', row: 'n', strokes: 2, pron: 'Like "noo" in "noodle" (unrounded lips).', mnemonic: 'Looks like tangled chopsticks holding "noodles" (has a loop tail!).', examples: [{ word: 'いぬ', romaji: 'inu', meaning: 'dog' }, { word: 'ぬの', romaji: 'nuno', meaning: 'cloth' }], related: ['め', 'ね', 'あ'], steps: ['Slanted curve down-right', 'Long sweeping curve crossing, rising, looping around, and ending in a small tail loop'] },
  { char: 'ね', romaji: 'ne', row: 'n', strokes: 2, pron: 'Like "ne" in "net".', mnemonic: 'A sleepy cat ("neko") curling its tail.', examples: [{ word: 'ねこ', romaji: 'neko', meaning: 'cat' }, { word: 'ねる', romaji: 'neru', meaning: 'to sleep' }], related: ['れ', 'わ', 'ぬ'], steps: ['Vertical line top→bottom', 'Zig-zag across and down, then rising right into a small loop tail'] },
  { char: 'の', romaji: 'no', row: 'n', strokes: 1, pron: 'Like "no" in "note" (short).', mnemonic: 'Looks like a classic "NO" sign or spiral cinnamon roll.', examples: [{ word: 'のみもの', romaji: 'nomimono', meaning: 'drink' }, { word: 'のる', romaji: 'noru', meaning: 'to ride' }], related: ['め', 'あ'], steps: ['Single spiral stroke starting near top-center, going down-left, up-right, and curving around'] },

  { char: 'は', romaji: 'ha', row: 'h', strokes: 3, pron: 'Like "ha" in "hat". Pronounced "wa" when used as topic particle!', mnemonic: 'Looks like capital H + lowercase a ("ha").', examples: [{ word: 'はな', romaji: 'hana', meaning: 'flower / nose' }, { word: 'はる', romaji: 'haru', meaning: 'spring' }], related: ['ほ', 'ば', 'ぱ', 'け'], steps: ['Left vertical curve', 'Horizontal line across right', 'Right vertical stroke ending in a loop'] },
  { char: 'ひ', romaji: 'hi', row: 'h', strokes: 1, pron: 'Like "hee" in "he" (slightly soft breath).', mnemonic: 'A big smiling mouth laughing "hee-hee!"', examples: [{ word: 'ひと', romaji: 'hito', meaning: 'person' }, { word: 'ひこうき', romaji: 'hikouki', meaning: 'airplane' }], related: ['び', 'ぴ', 'て'], steps: ['Single U-shaped smiley stroke curving right, dipping down, and going up-right'] },
  { char: 'ふ', romaji: 'fu', row: 'h', strokes: 4, pron: 'Softly blown between "hu" and "fu" (no teeth on lip!).', mnemonic: 'Looks like Mt. Fuji with swirling clouds.', examples: [{ word: 'ふゆ', romaji: 'fuyu', meaning: 'winter' }, { word: 'ふね', romaji: 'fune', meaning: 'ship / boat' }], related: ['ぶ', 'ぷ'], steps: ['Small dash at the top', 'Curved hook in the center', 'Left angled drop stroke', 'Right angled drop stroke'] },
  { char: 'へ', romaji: 'he', row: 'h', strokes: 1, pron: 'Like "he" in "help". Pronounced "e" when used as direction particle!', mnemonic: 'A mountain pointing toward "heaven". (Identical to Katakana ヘ!)', examples: [{ word: 'へや', romaji: 'heya', meaning: 'room' }, { word: 'へび', romaji: 'hebi', meaning: 'snake' }], related: ['べ', 'ぺ', 'く'], steps: ['Single inverted V shape: short up-right, longer slope down-right'] },
  { char: 'ほ', romaji: 'ho', row: 'h', strokes: 4, pron: 'Like "ho" in "hot".', mnemonic: 'Looks like は wearing an extra hat — "Ho ho ho!"', examples: [{ word: 'ほん', romaji: 'hon', meaning: 'book' }, { word: 'ほし', romaji: 'hoshi', meaning: 'star' }], related: ['は', 'ぼ', 'ぽ', 'ま'], steps: ['Left vertical curve', 'Top horizontal bar', 'Lower horizontal bar', 'Vertical line down ending in a loop'] },

  { char: 'ま', romaji: 'ma', row: 'm', strokes: 3, pron: 'Like "ma" in "mama".', mnemonic: 'A mama wearing an apron with two ties.', examples: [{ word: 'まど', romaji: 'mado', meaning: 'window' }, { word: 'まち', romaji: 'machi', meaning: 'town' }], related: ['ほ', 'も', 'よ'], steps: ['Top horizontal line', 'Lower shorter horizontal line', 'Vertical stroke down through both bars ending in a loop'] },
  { char: 'み', romaji: 'mi', row: 'm', strokes: 2, pron: 'Like "mee" in "meet".', mnemonic: 'Looks like the cursive number 21 — "Who is 21? Me!"', examples: [{ word: 'みず', romaji: 'mizu', meaning: 'water' }, { word: 'みみ', romaji: 'mimi', meaning: 'ear' }], related: ['む', 'め'], steps: ['Horizontal-to-diagonal curve ending in a loop swinging right', 'Short curved slash on the right'] },
  { char: 'む', romaji: 'mu', row: 'm', strokes: 3, pron: 'Like "moo" in "moon" (soft lips).', mnemonic: 'A cow saying "moo" with a tiny tail.', examples: [{ word: 'むし', romaji: 'mushi', meaning: 'insect' }, { word: 'むずかしい', romaji: 'muzukashii', meaning: 'difficult' }], related: ['す', 'み'], steps: ['Short horizontal bar', 'Vertical line making a loop then sweeping right and up', 'Small angled dash upper right'] },
  { char: 'め', romaji: 'me', row: 'm', strokes: 2, pron: 'Like "me" in "met".', mnemonic: 'Same as ぬ, without the curly tail — "me" means eye!', examples: [{ word: 'め', romaji: 'me', meaning: 'eye' }, { word: 'めがね', romaji: 'megane', meaning: 'glasses' }], related: ['ぬ', 'の', 'あ'], steps: ['Slanted downward curve', 'Long curved arc sweeping across, up, and cleanly down-left'] },
  { char: 'も', romaji: 'mo', row: 'm', strokes: 3, pron: 'Like "mo" in "more".', mnemonic: 'A fishhook with "more" worms (two horizontal bars).', examples: [{ word: 'もも', romaji: 'momo', meaning: 'peach' }, { word: 'もり', romaji: 'mori', meaning: 'forest' }], related: ['ま', 'し'], steps: ['Vertical curve sweeping gently up into a hook', 'Upper short horizontal bar', 'Lower short horizontal bar'] },

  { char: 'や', romaji: 'ya', row: 'y', strokes: 3, pron: 'Like "ya" in "yarn".', mnemonic: 'Looks like a yak head with horns.', examples: [{ word: 'やま', romaji: 'yama', meaning: 'mountain' }, { word: 'やすい', romaji: 'yasui', meaning: 'cheap' }], related: ['ゃ', 'か'], steps: ['Curved horizontal-to-loop sweeping down', 'Short angled tick at top', 'Slanted straight stroke down-right'] },
  { char: 'ゆ', romaji: 'yu', row: 'y', strokes: 2, pron: 'Like English "you" (short, soft lips).', mnemonic: 'Looks like a unique tropical fish swimming toward "you".', examples: [{ word: 'ゆき', romaji: 'yuki', meaning: 'snow' }, { word: 'ゆめ', romaji: 'yume', meaning: 'dream' }], related: ['ゅ', 'の'], steps: ['Left vertical curve bouncing up into a large round loop', 'Curved vertical slash running down the center'] },
  { char: 'よ', romaji: 'yo', row: 'y', strokes: 2, pron: 'Like "yo" in "yolk".', mnemonic: 'Looks like a yo-yo dangling from a finger.', examples: [{ word: 'よる', romaji: 'yoru', meaning: 'night' }, { word: 'よむ', romaji: 'yomu', meaning: 'to read' }], related: ['ょ', 'ま'], steps: ['Short horizontal bar going right', 'Vertical stroke straight down ending in a loop'] },

  { char: 'ら', romaji: 'ra', row: 'r', strokes: 2, pron: 'Soft flap between "l", "r", and light "d" (tap tip of tongue once).', mnemonic: 'Looks like a rabbit standing with tall ears ("ra").', examples: [{ word: 'らいねん', romaji: 'rainen', meaning: 'next year' }, { word: 'さくら', romaji: 'sakura', meaning: 'cherry blossom' }], related: ['ち', 'う'], steps: ['Short angled tick at top', 'Downward line curving out into a wide round belly'] },
  { char: 'り', romaji: 'ri', row: 'r', strokes: 2, pron: 'Light Japanese "r" + "ee" (tongue tap).', mnemonic: 'Two slender reeds growing beside a river ("ri").', examples: [{ word: 'りんご', romaji: 'ringo', meaning: 'apple' }, { word: 'りょこう', romaji: 'ryokou', meaning: 'travel' }], related: ['い', 'け'], steps: ['Short left vertical curve with small flick', 'Longer right vertical curve sweeping inward'] },
  { char: 'る', romaji: 'ru', row: 'r', strokes: 1, pron: 'Light Japanese "r" + soft "u".', mnemonic: 'A ruby loop at the end ("ru" has a loop, unlike ろ!).', examples: [{ word: 'くるま', romaji: 'kuruma', meaning: 'car' }, { word: 'いる', romaji: 'iru', meaning: 'to exist (living)' }], related: ['ろ', 'そ'], steps: ['Single continuous stroke: horizontal, diagonal left, wide arc around, closing in a small loop'] },
  { char: 'れ', romaji: 're', row: 'r', strokes: 2, pron: 'Light Japanese "r" + "e".', mnemonic: 'Someone reaching out at the end ("re-ach") — flicks outward!', examples: [{ word: 'れい', romaji: 'rei', meaning: 'zero / example' }, { word: 'これ', romaji: 'kore', meaning: 'this' }], related: ['わ', 'ね'], steps: ['Vertical stroke down', 'Zig-zag across and down, curving up-right and flicking outward'] },
  { char: 'ろ', romaji: 'ro', row: 'r', strokes: 1, pron: 'Light Japanese "r" + "o".', mnemonic: 'Looks like the number 3 — a smooth "ro-ad" with NO loop.', examples: [{ word: 'ろく', romaji: 'roku', meaning: 'six' }, { word: 'ふろ', romaji: 'furo', meaning: 'bath' }], related: ['る', 'そ'], steps: ['Single stroke like る, stopping cleanly at the bottom without a loop'] },

  { char: 'わ', romaji: 'wa', row: 'w', strokes: 2, pron: 'Like "wa" in "water" (soft lips).', mnemonic: 'Looks like a swan with a round curved back ("wa").', examples: [{ word: 'わたし', romaji: 'watashi', meaning: 'I / me' }, { word: 'わすれる', romaji: 'wasureru', meaning: 'to forget' }], related: ['れ', 'ね'], steps: ['Vertical stroke down', 'Zig-zag across then sweeping smoothly around like a half circle'] },
  { char: 'を', romaji: 'wo (o)', row: 'w', strokes: 3, pron: 'Almost always pronounced "o" in modern Japanese! Used strictly as the direct object particle.', mnemonic: 'A surfer riding waves saying "Whoa!"', examples: [{ word: 'みずをのむ', romaji: 'mizu o nomu', meaning: 'drink water' }, { word: 'ほんをよむ', romaji: 'hon o yomu', meaning: 'read a book' }], related: ['お', 'ち'], steps: ['Horizontal bar', 'Hooked diagonal sweeping right', 'Curved C stroke cutting across'] },
  { char: 'ん', romaji: 'n', row: 'w', strokes: 1, pron: 'Nasal sound held for one full beat (changes slightly before m/b/p to "m" sound).', mnemonic: 'Looks just like a cursive lowercase "n"!', examples: [{ word: 'にほん', romaji: 'nihon', meaning: 'Japan' }, { word: 'さん', romaji: 'san', meaning: 'three / Mr./Ms.' }], related: ['え', 'そ'], steps: ['Single stroke down-left, curving back up, arching right, and flicking gently up'] },
];

export const HIRAGANA_DAKUTEN = [
  { group: 'G-Row (K + ゛)', items: [
    { char: 'が', romaji: 'ga', base: 'か' }, { char: 'ぎ', romaji: 'gi', base: 'き' }, { char: 'ぐ', romaji: 'gu', base: 'く' }, { char: 'げ', romaji: 'ge', base: 'け' }, { char: 'ご', romaji: 'go', base: 'こ' },
  ]},
  { group: 'Z-Row (S + ゛)', items: [
    { char: 'ざ', romaji: 'za', base: 'さ' }, { char: 'じ', romaji: 'ji', base: 'し' }, { char: 'ず', romaji: 'zu', base: 'す' }, { char: 'ぜ', romaji: 'ze', base: 'せ' }, { char: 'ぞ', romaji: 'zo', base: 'そ' },
  ]},
  { group: 'D-Row (T + ゛)', items: [
    { char: 'だ', romaji: 'da', base: 'た' }, { char: 'ぢ', romaji: 'ji (di)', base: 'ち' }, { char: 'づ', romaji: 'zu (du)', base: 'つ' }, { char: 'で', romaji: 'de', base: 'て' }, { char: 'ど', romaji: 'do', base: 'と' },
  ]},
  { group: 'B-Row (H + ゛)', items: [
    { char: 'ば', romaji: 'ba', base: 'は' }, { char: 'び', romaji: 'bi', base: 'ひ' }, { char: 'ぶ', romaji: 'bu', base: 'ふ' }, { char: 'べ', romaji: 'be', base: 'へ' }, { char: 'ぼ', romaji: 'bo', base: 'ほ' },
  ]},
  { group: 'P-Row (H + ゜Handakuten)', items: [
    { char: 'ぱ', romaji: 'pa', base: 'は' }, { char: 'ぴ', romaji: 'pi', base: 'ひ' }, { char: 'ぷ', romaji: 'pu', base: 'ふ' }, { char: 'ぺ', romaji: 'pe', base: 'へ' }, { char: 'ぽ', romaji: 'po', base: 'ほ' },
  ]},
];

export const HIRAGANA_YOON = [
  ['きゃ (kya)', 'きゅ (kyu)', 'きょ (kyo)'],
  ['しゃ (sha)', 'しゅ (shu)', 'しょ (sho)'],
  ['ちゃ (cha)', 'ちゅ (chu)', 'ちょ (cho)'],
  ['にゃ (nya)', 'にゅ (nyu)', 'にょ (nyo)'],
  ['ひゃ (hya)', 'ひゅ (hyu)', 'ひょ (hyo)'],
  ['みゃ (mya)', 'みゅ (myu)', 'みょ (myo)'],
  ['りゃ (rya)', 'りゅ (ryu)', 'りょ (ryo)'],
  ['ぎゃ (gya)', 'ぎゅ (gyu)', 'ぎょ (gyo)'],
  ['じゃ (ja)', 'じゅ (ju)', 'じょ (jo)'],
  ['びゃ (bya)', 'びゅ (byu)', 'びょ (byo)'],
  ['ぴゃ (pya)', 'ぴゅ (pyu)', 'ぴょ (pyo)'],
];

export const HIRAGANA_RULES = [
  {
    title: 'Small っ (Sokuon — Double Consonant / Pause)',
    summary: 'A small っ creates a brief one-beat pause before the next consonant sound, doubling that consonant in romaji.',
    examples: [
      { jp: 'きって', romaji: 'kitte', meaning: 'postage stamp (compare きて = come!)' },
      { jp: 'がっこう', romaji: 'gakkou', meaning: 'school' },
      { jp: 'まって', romaji: 'matte', meaning: 'wait!' },
    ],
  },
  {
    title: 'Long Vowel Sounds',
    summary: 'Holding a vowel for two beats can completely change the word meaning!',
    examples: [
      { jp: 'おばあさん / おばさん', romaji: 'obaasan / obasan', meaning: 'grandmother / aunt' },
      { jp: 'おじいさん / おじさん', romaji: 'ojiisan / ojisan', meaning: 'grandfather / uncle' },
      { jp: 'えいご (え+い)', romaji: 'eigo (long e)', meaning: 'English language' },
      { jp: 'せんせい (え+い)', romaji: 'sensei (long e)', meaning: 'teacher' },
      { jp: 'こうえん (お+う)', romaji: 'kouen (long o)', meaning: 'park' },
    ],
  },
  {
    title: 'Particle Pronunciation Exceptions',
    summary: 'Three Hiragana change sound ONLY when acting as grammatical particles:',
    examples: [
      { jp: 'は → "wa"', romaji: 'watashi wa', meaning: 'Topic marker (normal word はな = hana)' },
      { jp: 'へ → "e"', romaji: 'gakkou e', meaning: 'Direction marker (normal word へや = heya)' },
      { jp: 'を → "o"', romaji: 'mizu o nomu', meaning: 'Object marker (almost always pronounced "o")' },
    ],
  },
  {
    title: 'Frequently Confused Hiragana Pairs',
    summary: 'Pay extra attention to tiny tails, loops, and line counts:',
    examples: [
      { jp: 'ぬ vs め vs あ', romaji: 'nu vs me vs a', meaning: 'ぬ has a curly loop tail; め has no loop; あ has a flat top bar.' },
      { jp: 'ね vs れ vs わ', romaji: 'ne vs re vs wa', meaning: 'ね loops back; れ flicks outward; わ curves smoothly in.' },
      { jp: 'る vs ろ', romaji: 'ru vs ro', meaning: 'る ends in a little loop; ろ stays open like "3".' },
      { jp: 'さ vs き', romaji: 'sa vs ki', meaning: 'さ has ONE horizontal bar; き has TWO bars.' },
      { jp: 'は vs ほ', romaji: 'ha vs ho', meaning: 'は has ONE top bar on right; ほ has TWO bars.' },
    ],
  },
];

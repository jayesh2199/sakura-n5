// Complete Katakana Master Course Data (46 Basic + 25 Dakuten/Handakuten + 33 Yōon + Loanword Rules)

export const KATAKANA_GROUPS = [
  { id: 'vowels', title: 'A-Row (Vowels)', chars: ['ア', 'イ', 'ウ', 'エ', 'オ'] },
  { id: 'k', title: 'K-Row', chars: ['カ', 'キ', 'ク', 'ケ', 'コ'] },
  { id: 's', title: 'S-Row', chars: ['サ', 'シ', 'ス', 'セ', 'ソ'] },
  { id: 't', title: 'T-Row', chars: ['タ', 'チ', 'ツ', 'テ', 'ト'] },
  { id: 'n', title: 'N-Row', chars: ['ナ', 'ニ', 'ヌ', 'ネ', 'ノ'] },
  { id: 'h', title: 'H-Row', chars: ['ハ', 'ヒ', 'フ', 'ヘ', 'ホ'] },
  { id: 'm', title: 'M-Row', chars: ['マ', 'ミ', 'ム', 'メ', 'モ'] },
  { id: 'y', title: 'Y-Row', chars: ['ヤ', null, 'ユ', null, 'ヨ'] },
  { id: 'r', title: 'R-Row', chars: ['ラ', 'リ', 'ル', 'レ', 'ロ'] },
  { id: 'w', title: 'W-Row & N', chars: ['ワ', null, null, null, 'ヲ', 'ン'] },
];

export const KATAKANA_BASIC = [
  { char: 'ア', romaji: 'a', row: 'vowels', strokes: 2, pron: 'Same "a" as あ.', mnemonic: 'Looks like an axe head ("a-xe").', examples: [{ word: 'アイス', romaji: 'aisu', meaning: 'ice cream' }, { word: 'アメリカ', romaji: 'amerika', meaning: 'America' }], related: ['マ', 'テ'], steps: ['Top horizontal line sweeping down-left at right end', 'Vertical curved stroke down-left from center'] },
  { char: 'イ', romaji: 'i', row: 'vowels', strokes: 2, pron: 'Same "ee" as い.', mnemonic: 'Looks like an easel holding art ("ee-sel").', examples: [{ word: 'インド', romaji: 'indo', meaning: 'India' }, { word: 'インターネット', romaji: 'intaanetto', meaning: 'internet' }], related: ['ト', 'テ'], steps: ['Diagonal drop stroke down-left', 'Straight vertical stroke down'] },
  { char: 'ウ', romaji: 'u', row: 'vowels', strokes: 3, pron: 'Same soft "u" as う.', mnemonic: 'Looks like a sharp angular version of う.', examples: [{ word: 'ウール', romaji: 'uuru', meaning: 'wool' }, { word: 'ウェブ', romaji: 'webu', meaning: 'web' }], related: ['ワ', 'フ'], steps: ['Short vertical tick at top', 'Short left side tick', 'Horizontal bar bending smoothly down-left'] },
  { char: 'エ', romaji: 'e', row: 'vowels', strokes: 3, pron: 'Same "e" as え.', mnemonic: 'Looks like a steel girder / elevator door ("e-levator").', examples: [{ word: 'エアコン', romaji: 'eakon', meaning: 'air conditioner' }, { word: 'エレベーター', romaji: 'erebeetaa', meaning: 'elevator' }], related: ['工'], steps: ['Top horizontal bar', 'Center vertical line down', 'Longer bottom horizontal bar'] },
  { char: 'オ', romaji: 'o', row: 'vowels', strokes: 3, pron: 'Same "o" as お.', mnemonic: 'Looks like an opera singer stretching arms wide ("o-pera").', examples: [{ word: 'オレンジ', romaji: 'orenji', meaning: 'orange' }, { word: 'オフィス', romaji: 'ofisu', meaning: 'office' }], related: ['ホ', 'ナ'], steps: ['Horizontal line', 'Vertical stroke with slight hook', 'Diagonal line down-left from intersection'] },

  { char: 'カ', romaji: 'ka', row: 'k', strokes: 2, pron: 'Same "ka" as か.', mnemonic: 'Sharp angular version of か (without the tick).', examples: [{ word: 'カメラ', romaji: 'kamera', meaning: 'camera' }, { word: 'カフェ', romaji: 'kafe', meaning: 'cafe' }], related: ['ガ', 'ク'], steps: ['Horizontal bar bending down-left with hook', 'Diagonal curve slicing down-left'] },
  { char: 'キ', romaji: 'ki', row: 'k', strokes: 3, pron: 'Same "ki" as き.', mnemonic: 'Looks like a key — same top as ひらがな き!', examples: [{ word: 'キロ', romaji: 'kiro', meaning: 'kilo / kilometer' }, { word: 'ギター', romaji: 'gitaa', meaning: 'guitar' }], related: ['ギ', 'サ'], steps: ['Top angled bar', 'Lower parallel angled bar', 'Diagonal line cutting through both'] },
  { char: 'ク', romaji: 'ku', row: 'k', strokes: 2, pron: 'Same "ku" as く.', mnemonic: 'Sharp "cool" shark fin pointing left.', examples: [{ word: 'クラス', romaji: 'kurasu', meaning: 'class' }, { word: 'クッキー', romaji: 'kukkii', meaning: 'cookie' }], related: ['ワ', 'タ', 'グ'], steps: ['Short downward-left stroke', 'Top horizontal turning down-left in a sharp arc'] },
  { char: 'ケ', romaji: 'ke', row: 'k', strokes: 3, pron: 'Same "ke" as け.', mnemonic: 'Looks like a sideways K.', examples: [{ word: 'ケーキ', romaji: 'keeki', meaning: 'cake' }, { word: 'ゲーム', romaji: 'geemu', meaning: 'game' }], related: ['ク', 'ゲ'], steps: ['Short slanted line left', 'Horizontal bar across', 'Curved stroke sweeping down-left'] },
  { char: 'コ', romaji: 'ko', row: 'k', strokes: 2, pron: 'Same "ko" as こ.', mnemonic: 'Looks like a crisp corner ("ko-rner").', examples: [{ word: 'コーヒー', romaji: 'koohii', meaning: 'coffee' }, { word: 'コップ', romaji: 'koppu', meaning: 'cup / glass' }], related: ['ユ', 'ゴ'], steps: ['Horizontal top turning straight down', 'Bottom horizontal bar closing the right corner'] },

  { char: 'サ', romaji: 'sa', row: 's', strokes: 3, pron: 'Same "sa" as さ.', mnemonic: 'A saddle sitting on a fence ("sa-ddle").', examples: [{ word: 'サラダ', romaji: 'sarada', meaning: 'salad' }, { word: 'サッカー', romaji: 'sakkaa', meaning: 'soccer' }], related: ['ザ', 'せ'], steps: ['Horizontal bar', 'Short vertical left stroke', 'Longer vertical right stroke curving left'] },
  { char: 'シ', romaji: 'shi', row: 's', strokes: 3, pron: 'Same "she" as し.', mnemonic: 'Smiley face looking UP-RIGHT (ticks stacked vertically, sweep goes UP!).', examples: [{ word: 'シャツ', romaji: 'shatsu', meaning: 'shirt' }, { word: 'システム', romaji: 'shisutemu', meaning: 'system' }], related: ['ツ', 'ソ', 'ン'], steps: ['Top short dash horizontal-ish', 'Second short dash below it', 'Long curve starting bottom-left sweeping UP-right'] },
  { char: 'ス', romaji: 'su', row: 's', strokes: 2, pron: 'Same "su" as す.', mnemonic: 'A person skiing fast down a slope ("su-per speed").', examples: [{ word: 'スマホ', romaji: 'sumaho', meaning: 'smartphone' }, { word: 'スポーツ', romaji: 'supootsu', meaning: 'sports' }], related: ['ヌ', 'ズ'], steps: ['Horizontal bar turning down-left', 'Short diagonal leg kicked out to bottom-right'] },
  { char: 'セ', romaji: 'se', row: 's', strokes: 2, pron: 'Same "se" as せ.', mnemonic: 'Angular version of Hiragana せ.', examples: [{ word: 'セーター', romaji: 'seetaa', meaning: 'sweater' }, { word: 'セット', romaji: 'setto', meaning: 'set' }], related: ['ゼ', 'サ'], steps: ['Upward-slanted bar hooking sharply down-left', 'Vertical stroke sweeping down then straight right'] },
  { char: 'ソ', romaji: 'so', row: 's', strokes: 2, pron: 'Same "so" as そ.', mnemonic: 'One sharp tick + steep downward sweep (looks DOWN, unlike ン!).', examples: [{ word: 'ソファー', romaji: 'sofaa', meaning: 'sofa' }, { word: 'ソフト', romaji: 'sofuto', meaning: 'soft / software' }], related: ['ン', 'ツ', 'ゾ'], steps: ['Top-left short vertical-ish tick', 'Long stroke starting upper-right sweeping DOWN-left'] },

  { char: 'タ', romaji: 'ta', row: 't', strokes: 3, pron: 'Same "ta" as た.', mnemonic: 'A tasty taco wedge with a line inside.', examples: [{ word: 'タクシー', romaji: 'takushii', meaning: 'taxi' }, { word: 'タオル', romaji: 'taoru', meaning: 'towel' }], related: ['ク', 'ダ'], steps: ['Short angled stroke down-left', 'Horizontal bar bending down-left', 'Small center diagonal dash'] },
  { char: 'チ', romaji: 'chi', row: 't', strokes: 3, pron: 'Same "chee" as ち.', mnemonic: 'A cheerleader standing arms wide ("chi-er").', examples: [{ word: 'チーズ', romaji: 'chiizu', meaning: 'cheese' }, { word: 'チケット', romaji: 'chiketto', meaning: 'ticket' }], related: ['テ', '千'], steps: ['Short angled top stroke', 'Horizontal bar across', 'Vertical curve going down-left'] },
  { char: 'ツ', romaji: 'tsu', row: 't', strokes: 3, pron: 'Same "tsu" as つ.', mnemonic: 'Two vertical-ish drops stacked side-by-side + steep DOWN sweep (opposite of シ!).', examples: [{ word: 'ツアー', romaji: 'tsuaa', meaning: 'tour' }, { word: 'ツイッター', romaji: 'tsuittaa', meaning: 'Twitter/X' }], related: ['シ', 'ソ', 'ン'], steps: ['Left short vertical dash', 'Middle short vertical dash', 'Right long curve sweeping DOWN-left'] },
  { char: 'テ', romaji: 'te', row: 't', strokes: 3, pron: 'Same "te" as て.', mnemonic: 'A TV antenna / telephone pole ("te-lephone").', examples: [{ word: 'テレビ', romaji: 'terebi', meaning: 'TV' }, { word: 'テーブル', romaji: 'teeburu', meaning: 'table' }], related: ['デ', 'チ'], steps: ['Short top horizontal bar', 'Wider lower horizontal bar', 'Center stroke curving down-left'] },
  { char: 'ト', romaji: 'to', row: 't', strokes: 2, pron: 'Same "to" as と.', mnemonic: 'A tall totem pole with a side branch ("to-tem").', examples: [{ word: 'トマト', romaji: 'tomato', meaning: 'tomato' }, { word: 'トイレ', romaji: 'toire', meaning: 'toilet / restroom' }], related: ['イ', 'ド'], steps: ['Straight vertical pole top→bottom', 'Short diagonal branch angled down-right'] },

  { char: 'ナ', romaji: 'na', row: 'n', strokes: 2, pron: 'Same "na" as な.', mnemonic: 'A neat knife pointing down-left ("na-ife").', examples: [{ word: 'ナイフ', romaji: 'naifu', meaning: 'knife' }, { word: 'ナプキン', romaji: 'napukin', meaning: 'napkin' }], related: ['メ', 'ヌ'], steps: ['Horizontal line across', 'Vertical stroke curving left'] },
  { char: 'ニ', romaji: 'ni', row: 'n', strokes: 2, pron: 'Same "nee" as に.', mnemonic: 'Also the kanji 二 meaning "two"!', examples: [{ word: 'ニュース', romaji: 'nyuusu', meaning: 'news' }, { word: 'テニス', romaji: 'tenisu', meaning: 'tennis' }], related: ['二', 'こ'], steps: ['Shorter top horizontal line', 'Longer bottom horizontal line'] },
  { char: 'ヌ', romaji: 'nu', row: 'n', strokes: 2, pron: 'Same "nu" as ぬ.', mnemonic: 'Chopsticks grabbing a noodle box.', examples: [{ word: 'ヌードル', romaji: 'nuudoru', meaning: 'noodle' }, { word: 'カヌー', romaji: 'kanuu', meaning: 'canoe' }], related: ['ス', 'フ'], steps: ['Horizontal turning down-left', 'Diagonal slash crossing down-right'] },
  { char: 'ネ', romaji: 'ne', row: 'n', strokes: 4, pron: 'Same "ne" as ね.', mnemonic: 'A necktie hanging neatly in a closet ("ne-cktie").', examples: [{ word: 'ネクタイ', romaji: 'nekutai', meaning: 'necktie' }, { word: 'ネット', romaji: 'netto', meaning: 'net / internet' }], related: ['ホ'], steps: ['Short top dash', 'Horizontal turning down-left', 'Vertical stem down', 'Short right diagonal dash'] },
  { char: 'ノ', romaji: 'no', row: 'n', strokes: 1, pron: 'Same "no" as の.', mnemonic: 'A single diagonal "NO" slash.', examples: [{ word: 'ノート', romaji: 'nooto', meaning: 'notebook' }, { word: 'ピアノ', romaji: 'piano', meaning: 'piano' }], related: ['ソ', 'メ'], steps: ['Single curved diagonal stroke sweeping down-left'] },

  { char: 'ハ', romaji: 'ha', row: 'h', strokes: 2, pron: 'Same "ha" as は.', mnemonic: 'Two sides of a pitched roof ("ha-ll").', examples: [{ word: 'ハンバーガー', romaji: 'hanbaagaa', meaning: 'hamburger' }, { word: 'ハサミ', romaji: 'hasami', meaning: 'scissors' }], related: ['バ', 'パ'], steps: ['Left slanted stroke down-left', 'Right slanted stroke down-right'] },
  { char: 'ヒ', romaji: 'hi', row: 'h', strokes: 2, pron: 'Same "hee" as ひ.', mnemonic: 'Someone smiling sideways ("hee!").', examples: [{ word: 'ヒーロー', romaji: 'hiiroo', meaning: 'hero' }, { word: 'ヒント', romaji: 'hinto', meaning: 'hint' }], related: ['ビ', 'ピ'], steps: ['Short angled tick sweeping left', 'L-shaped vertical stroke curving right'] },
  { char: 'フ', romaji: 'fu', row: 'h', strokes: 1, pron: 'Same soft "fu/hu" as ふ.', mnemonic: 'A hook / flag blowing in the wind.', examples: [{ word: 'フルーツ', romaji: 'furuutsu', meaning: 'fruit' }, { word: 'フォーク', romaji: 'fooku', meaning: 'fork' }], related: ['ワ', 'ク', 'ブ', 'プ'], steps: ['Single stroke: horizontal right turning down-left'] },
  { char: 'ヘ', romaji: 'he', row: 'h', strokes: 1, pron: 'Same "he" as へ.', mnemonic: 'Virtually identical to Hiragana へ — free bonus character!', examples: [{ word: 'ヘルメット', romaji: 'herumetto', meaning: 'helmet' }, { word: 'ペット', romaji: 'petto', meaning: 'pet' }], related: ['へ', 'ベ', 'ペ'], steps: ['Single inverted V shape'] },
  { char: 'ホ', romaji: 'ho', row: 'h', strokes: 4, pron: 'Same "ho" as ほ.', mnemonic: 'A wooden holy cross with two sparks underneath ("ho-ly").', examples: [{ word: 'ホテル', romaji: 'hoteru', meaning: 'hotel' }, { word: 'ホーム', romaji: 'hoomu', meaning: 'home / platform' }], related: ['オ', 'ボ', 'ポ'], steps: ['Horizontal bar', 'Vertical center line', 'Short left drop', 'Short right drop'] },

  { char: 'マ', romaji: 'ma', row: 'm', strokes: 2, pron: 'Same "ma" as ま.', mnemonic: 'An angular map pin pointing down ("ma-p").', examples: [{ word: 'マスク', romaji: 'masuku', meaning: 'mask' }, { word: 'マップ', romaji: 'mappu', meaning: 'map' }], related: ['ア', 'ム'], steps: ['Horizontal line turning sharply down-left', 'Short diagonal tick touching the tip'] },
  { char: 'ミ', romaji: 'mi', row: 'm', strokes: 3, pron: 'Same "mee" as み.', mnemonic: 'Three slanted missiles flying in a row ("mi-ssile").', examples: [{ word: 'ミルク', romaji: 'miruku', meaning: 'milk' }, { word: 'ミニ', romaji: 'mini', meaning: 'mini' }], related: ['三'], steps: ['Top short angled stroke', 'Middle short angled stroke', 'Bottom slightly longer angled stroke'] },
  { char: 'ム', romaji: 'mu', row: 'm', strokes: 2, pron: 'Same "mu" as む.', mnemonic: 'Looks like a moose nose sitting on the ground ("moo").', examples: [{ word: 'ミュージック', romaji: 'myuujikku', meaning: 'music' }, { word: 'クリーム', romaji: 'kuriimu', meaning: 'cream' }], related: ['マ'], steps: ['Slanted stroke sweeping down-left then straight right', 'Short angled tick closing the right corner'] },
  { char: 'メ', romaji: 'me', row: 'm', strokes: 2, pron: 'Same "me" as め.', mnemonic: 'A big X mark — "X marks the spot for me-tal".', examples: [{ word: 'メモ', romaji: 'memo', meaning: 'memo / note' }, { word: 'メール', romaji: 'meeru', meaning: 'email / message' }], related: ['ナ', 'ヌ'], steps: ['Long diagonal sweep down-left', 'Shorter diagonal slash crossing down-right'] },
  { char: 'モ', romaji: 'mo', row: 'm', strokes: 3, pron: 'Same "mo" as も.', mnemonic: 'Angular version of Hiragana も!', examples: [{ word: 'モデル', romaji: 'moderu', meaning: 'model' }, { word: 'レモン', romaji: 'remon', meaning: 'lemon' }], related: ['も', 'ヨ'], steps: ['Top horizontal line', 'Lower horizontal line', 'Vertical stroke cutting through and turning right'] },

  { char: 'ヤ', romaji: 'ya', row: 'y', strokes: 2, pron: 'Same "ya" as や.', mnemonic: 'Angular version of Hiragana や!', examples: [{ word: 'タイヤ', romaji: 'taiya', meaning: 'tire' }, { word: 'ダイヤ', romaji: 'daiya', meaning: 'diamond / schedule' }], related: ['や', 'ャ'], steps: ['Slanted bar turning down-left', 'Long angled stroke cutting straight through'] },
  { char: 'ユ', romaji: 'yu', row: 'y', strokes: 2, pron: 'Same "yu" as ゆ.', mnemonic: 'Looks like a U-turn arrow pointing sideways ("yu-turn").', examples: [{ word: 'ユニフォーム', romaji: 'yunifoomu', meaning: 'uniform' }, { word: 'ユーチューブ', romaji: 'yuuchuubu', meaning: 'YouTube' }], related: ['コ', 'ョ'], steps: ['Horizontal top bending straight down', 'Wider bottom horizontal baseline'] },
  { char: 'ヨ', romaji: 'yo', row: 'y', strokes: 3, pron: 'Same "yo" as よ.', mnemonic: 'Looks like a backwards E — "Yo, E!"', examples: [{ word: 'ヨーグルト', romaji: 'yooguruto', meaning: 'yogurt' }, { word: 'ヨーロッパ', romaji: 'yooroppa', meaning: 'Europe' }], related: ['ユ', 'コ'], steps: ['Top horizontal bending straight down', 'Middle horizontal bar inside', 'Bottom horizontal bar closing it'] },

  { char: 'ラ', romaji: 'ra', row: 'r', strokes: 2, pron: 'Same light "r" + "a" as ら.', mnemonic: 'A rocking chair viewed sideways ("ra").', examples: [{ word: 'ラーメン', romaji: 'raamen', meaning: 'ramen' }, { word: 'ラジオ', romaji: 'rajio', meaning: 'radio' }], related: ['ヲ', 'フ'], steps: ['Short top horizontal bar', 'Wider horizontal bar bending smoothly down-left'] },
  { char: 'リ', romaji: 'ri', row: 'r', strokes: 2, pron: 'Same "ri" as り.', mnemonic: 'Matches Hiragana り cleanly!', examples: [{ word: 'リズム', romaji: 'rizumu', meaning: 'rhythm' }, { word: 'リモコン', romaji: 'rimokon', meaning: 'remote control' }], related: ['り', 'イ'], steps: ['Shorter straight left vertical stroke', 'Longer right vertical curve sweeping left'] },
  { char: 'ル', romaji: 'ru', row: 'r', strokes: 2, pron: 'Same "ru" as る.', mnemonic: 'Two tree "roots" spreading out ("ru-ots").', examples: [{ word: 'ルール', romaji: 'ruuru', meaning: 'rule' }, { word: 'ホテル', romaji: 'hoteru', meaning: 'hotel' }], related: ['レ', 'リ'], steps: ['Left vertical stroke curving slightly left', 'Right vertical stroke kicking cleanly up-right'] },
  { char: 'レ', romaji: 're', row: 'r', strokes: 1, pron: 'Same "re" as れ.', mnemonic: 'One razor-sharp checkmark ("re-ady!").', examples: [{ word: 'レストラン', romaji: 'resutoran', meaning: 'restaurant' }, { word: 'レベル', romaji: 'reberu', meaning: 'level' }], related: ['ル', 'し'], steps: ['Single stroke straight down, kicking sharply up-right'] },
  { char: 'ロ', romaji: 'ro', row: 'r', strokes: 3, pron: 'Same "ro" as ろ.', mnemonic: 'A square robot face ("ro-bot").', examples: [{ word: 'ロボット', romaji: 'robotto', meaning: 'robot' }, { word: 'ロック', romaji: 'rokku', meaning: 'rock / lock' }], related: ['口', 'コ'], steps: ['Left vertical stroke', 'Top horizontal turning right-down', 'Bottom horizontal bar closing the box'] },

  { char: 'ワ', romaji: 'wa', row: 'w', strokes: 2, pron: 'Same "wa" as わ.', mnemonic: 'Looks like a wine glass outline ("wa-ine").', examples: [{ word: 'ワイン', romaji: 'wain', meaning: 'wine' }, { word: 'ワンピース', romaji: 'wanpiisu', meaning: 'dress / one-piece' }], related: ['ウ', 'フ', 'ク'], steps: ['Short left vertical line', 'Top horizontal turning smoothly down-left'] },
  { char: 'ヲ', romaji: 'wo (o)', row: 'w', strokes: 3, pron: 'Rare in modern Katakana, mostly stylistic.', mnemonic: 'Matches ラ with an extra center bar.', examples: [{ word: 'ヲタク (slang)', romaji: 'otaku', meaning: 'stylistic spelling' }], related: ['ラ'], steps: ['Top horizontal line', 'Second horizontal line', 'Right side curving down-left'] },
  { char: 'ン', romaji: 'n', row: 'w', strokes: 2, pron: 'Same nasal "n" as ん.', mnemonic: 'One tiny tick + sweeping UP-right curve (looks UP, unlike ソ!).', examples: [{ word: 'パン', romaji: 'pan', meaning: 'bread' }, { word: 'ペン', romaji: 'pen', meaning: 'pen' }], related: ['ソ', 'シ', 'ツ'], steps: ['Short horizontal-ish tick on top-left', 'Long curved stroke starting bottom-left sweeping UP-right'] },
];

export const KATAKANA_DAKUTEN = [
  { group: 'G-Row', items: [
    { char: 'ガ', romaji: 'ga' }, { char: 'ギ', romaji: 'gi' }, { char: 'グ', romaji: 'gu' }, { char: 'ゲ', romaji: 'ge' }, { char: 'ゴ', romaji: 'go' },
  ]},
  { group: 'Z-Row', items: [
    { char: 'ザ', romaji: 'za' }, { char: 'ジ', romaji: 'ji' }, { char: 'ズ', romaji: 'zu' }, { char: 'ゼ', romaji: 'ze' }, { char: 'ゾ', romaji: 'zo' },
  ]},
  { group: 'D-Row', items: [
    { char: 'ダ', romaji: 'da' }, { char: 'ヂ', romaji: 'ji' }, { char: 'ヅ', romaji: 'zu' }, { char: 'デ', romaji: 'de' }, { char: 'ド', romaji: 'do' },
  ]},
  { group: 'B-Row', items: [
    { char: 'バ', romaji: 'ba' }, { char: 'ビ', romaji: 'bi' }, { char: 'ブ', romaji: 'bu' }, { char: 'ベ', romaji: 'be' }, { char: 'ボ', romaji: 'bo' },
  ]},
  { group: 'P-Row', items: [
    { char: 'パ', romaji: 'pa' }, { char: 'ピ', romaji: 'pi' }, { char: 'プ', romaji: 'pu' }, { char: 'ペ', romaji: 'pe' }, { char: 'ポ', romaji: 'po' },
  ]},
];

export const KATAKANA_YOON = [
  ['キャ (kya)', 'キュ (kyu)', 'キョ (kyo)'],
  ['シャ (sha)', 'シュ (shu)', 'ショ (sho)'],
  ['チャ (cha)', 'チュ (chu)', 'チョ (cho)'],
  ['ニャ (nya)', 'ニュ (nyu)', 'ニョ (nyo)'],
  ['ヒャ (hya)', 'ヒュ (hyu)', 'ヒョ (hyo)'],
  ['ミャ (mya)', 'ミュ (myu)', 'ミョ (myo)'],
  ['リャ (rya)', 'リュ (ryu)', 'リョ (ryo)'],
  ['ジャ (ja)', 'ジュ (ju)', 'ジョ (jo)'],
  ['ファ (fa)', 'フィ (fi)', 'フェ (fe)', 'フォ (fo)'],
  ['ティ (ti)', 'ディ (di)', 'ウィ (wi)', 'ウェ (we)'],
  ['ヴァ (va)', 'ヴィ (vi)', 'ヴ (vu)', 'ヴェ (ve)'],
];

export const KATAKANA_RULES = [
  {
    title: 'Long Vowel Mark ー (Chōonpu)',
    summary: 'In Katakana, long vowels are stretched with a clean bar ー (horizontal in left-to-right text).',
    examples: [
      { jp: 'コーヒー', romaji: 'koohii', meaning: 'coffee' },
      { jp: 'ケーキ', romaji: 'keeki', meaning: 'cake' },
      { jp: 'スーパー', romaji: 'suupaa', meaning: 'supermarket' },
    ],
  },
  {
    title: 'Frequently Confused Pairs (Super Important!)',
    summary: 'Use the "UP vs DOWN sweep" trick: シ & ン sweep UP toward top-right; ツ & ソ sweep DOWN toward bottom-left!',
    examples: [
      { jp: 'シ (shi) vs ツ (tsu)', romaji: 'shi vs tsu', meaning: 'シ has stacked ticks & sweeps UP. ツ has side-by-side ticks & sweeps DOWN.' },
      { jp: 'ン (n) vs ソ (so)', romaji: 'n vs so', meaning: 'ン sweeps UP from bottom-left. ソ sweeps DOWN from top-right.' },
      { jp: 'ワ (wa) vs フ (fu) vs ウ (u)', romaji: 'wa vs fu vs u', meaning: 'ワ has a left vertical bar; フ is just the hook; ウ has a tiny top hat.' },
      { jp: 'ク (ku) vs タ (ta)', romaji: 'ku vs ta', meaning: 'タ has a middle tick inside; ク is open.' },
    ],
  },
  {
    title: 'Foreign Word Sound Adaptations',
    summary: 'Japanese syllables usually end in a vowel (except ん), so English clusters expand gently:',
    examples: [
      { jp: 'アイスクリーム', romaji: 'aisukuriimu', meaning: 'ice cream' },
      { jp: 'チョコレート', romaji: 'chokoreeto', meaning: 'chocolate' },
      { jp: 'バス', romaji: 'basu', meaning: 'bus' },
      { jp: 'ベッド', romaji: 'beddo', meaning: 'bed (small ッ for sharp ending!)' },
    ],
  },
];

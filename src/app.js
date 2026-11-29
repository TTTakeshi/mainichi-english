const lessons = [
  {
    title: "be動詞", subtitle: "「〜です」「〜にいます」を言ってみよう", time: "約5分",
    intro: "be動詞は「〜です」「〜にいます」を表す言葉です。主語によって am / are / is を使い分けます。",
    heading: "主語に合わせて使い分けよう",
    detail: "I（わたし）には am、you（あなた）や複数には are、それ以外のひとり・ひとつには is を使います。",
    example: "I am a student.", translation: "わたしは学生です。",
    tip: "I am は I'm、You are は You're のように短く言うこともできます。",
    question: "「彼は先生です。」を英語にすると？", options: ["He are a teacher.", "He is a teacher.", "He am a teacher."], answer: 1,
    explanation: "He はひとりの人なので is を使います。"
  },
  {
    title: "一般動詞", subtitle: "日常の動作を英語で言おう", time: "約6分",
    intro: "play（遊ぶ）、like（好き）など、動作や気持ちを表す言葉を一般動詞といいます。",
    heading: "三人称単数の s に注目",
    detail: "I / you / 複数のときはそのまま。he / she / it のときは、動詞に s をつけるのが基本です。",
    example: "She likes music.", translation: "彼女は音楽が好きです。",
    tip: "主語が he / she / it なら、動詞に s。まずはこのセットで覚えましょう。",
    question: "「彼女はテニスをします。」はどれ？", options: ["She play tennis.", "She plays tennis.", "She playing tennis."], answer: 1,
    explanation: "She はひとりなので、play に s をつけて plays にします。"
  },
  {
    title: "否定文と疑問文", subtitle: "「〜しません」「〜しますか？」", time: "約6分",
    intro: "一般動詞の文を否定文や疑問文にするときは、do / does が大活躍します。",
    heading: "do / does を文の前に",
    detail: "否定文は don't / doesn't を使います。疑問文は Do / Does を文の先頭に置きます。",
    example: "Do you like coffee?", translation: "あなたはコーヒーが好きですか？",
    tip: "does を使ったら、動詞の s は外して原形に戻します。Does she like...? が正解。",
    question: "「彼は犬が好きではありません。」はどれ？", options: ["He don't like dogs.", "He doesn't likes dogs.", "He doesn't like dogs."], answer: 2,
    explanation: "He には doesn't を使い、その後の動詞は原形 like になります。"
  },
  {
    title: "過去形", subtitle: "昨日のことを話してみよう", time: "約6分",
    intro: "過去のことを話すとき、動詞の形を過去形に変えます。",
    heading: "動詞に ed をつけるのが基本",
    detail: "多くの動詞は最後に ed をつけます。go → went のように形が変わる不規則動詞もあります。",
    example: "I watched a movie yesterday.", translation: "わたしは昨日、映画を見ました。",
    tip: "be動詞の過去形は am / is → was、are → were です。",
    question: "「わたしは昨日、テニスをしました。」はどれ？", options: ["I play tennis yesterday.", "I played tennis yesterday.", "I plays tennis yesterday."], answer: 1,
    explanation: "yesterday（昨日）があるので、play の過去形 played を使います。"
  },
  {
    title: "未来形", subtitle: "これからすることを伝えよう", time: "約5分",
    intro: "これからする予定や未来のことは、will を使って表せます。",
    heading: "will ＋ 動詞の原形",
    detail: "主語が何であっても will の形は同じです。will の後ろの動詞は原形になります。",
    example: "I will call you tomorrow.", translation: "明日あなたに電話します。",
    tip: "will not は won't と短くできます。疑問文は Will を文の先頭に置きます。",
    question: "「彼女は明日来るでしょう。」はどれ？", options: ["She will come tomorrow.", "She will comes tomorrow.", "She came tomorrow."], answer: 0,
    explanation: "will の後ろは動詞の原形なので、come を使います。"
  },
  {
    title: "can の使い方", subtitle: "できることを伝えてみよう", time: "約5分",
    intro: "can は「〜できる」という意味で、能力や可能性を表します。",
    heading: "can ＋ 動詞の原形",
    detail: "主語が誰でも can の形は変わりません。can の後ろは動詞の原形です。",
    example: "I can speak English.", translation: "わたしは英語を話せます。",
    tip: "「できません」は cannot または can't。疑問文は Can you...? です。",
    question: "「彼は泳ぐことができます。」はどれ？", options: ["He cans swim.", "He can swims.", "He can swim."], answer: 2,
    explanation: "can の後ろは動詞の原形。主語が he でも cans にはなりません。"
  },
  {
    title: "現在進行形", subtitle: "今していることを伝えよう", time: "約5分",
    intro: "今まさにしていることは、be動詞と動詞の ing形で表します。",
    heading: "am / are / is ＋ 動詞の ing形",
    detail: "主語に合うbe動詞の後ろに、動詞の ing形を置きます。read は reading、run は running です。",
    example: "They are playing soccer now.", translation: "彼らは今サッカーをしています。",
    tip: "now（今）や Look!（見て！）は、現在進行形の目印になることがあります。",
    question: "「彼女は今、本を読んでいます。」はどれ？", options: ["She reads a book now.", "She is reading a book now.", "She reading a book now."], answer: 1,
    explanation: "今していることなので、is ＋ reading の形にします。"
  },
  {
    title: "be going to", subtitle: "予定や計画を話そう", time: "約5分",
    intro: "すでに決めている予定や、起こりそうなことは be going to で表せます。",
    heading: "be going to ＋ 動詞の原形",
    detail: "主語に合わせて am / are / is を選びます。疑問文はbe動詞を前に出します。",
    example: "We are going to visit Kyoto.", translation: "わたしたちは京都を訪れる予定です。",
    tip: "will と be going to はどちらも未来を表します。be going to の後ろも動詞の原形です。",
    question: "「わたしは明日、料理をする予定です。」はどれ？", options: ["I am going to cook tomorrow.", "I going to cook tomorrow.", "I am going cook tomorrow."], answer: 0,
    explanation: "I のbe動詞 am と going to の後ろの動詞の原形 cook を使います。"
  },
  {
    title: "want to", subtitle: "したいことを伝えよう", time: "約5分",
    intro: "「〜したい」は want to ＋ 動詞の原形で表します。",
    heading: "want to ＋ 動詞の原形",
    detail: "主語が he / she のときは wants to になります。to の後ろは動詞の原形です。",
    example: "I want to be a doctor.", translation: "わたしは医者になりたいです。",
    tip: "「〜することが好き」は like ＋ 動詞の ing形、または like to ＋ 動詞の原形で表せます。",
    question: "「彼は日本を訪れたいです。」はどれ？", options: ["He want to visit Japan.", "He wants to visit Japan.", "He wants visit Japan."], answer: 1,
    explanation: "主語が He なので wants to。to の後ろは visit のままです。"
  },
  {
    title: "have to", subtitle: "しなければならないことを話そう", time: "約5分",
    intro: "have to は「〜しなければならない」という必要や義務を表します。",
    heading: "have to ＋ 動詞の原形",
    detail: "he / she / it では has to を使います。否定形 don't have to は「〜する必要がない」です。",
    example: "She has to get up early.", translation: "彼女は早く起きなければなりません。",
    tip: "must も「〜しなければならない」です。don't have to は「してはいけない」ではありません。",
    question: "「わたしは宿題をしなければなりません。」はどれ？", options: ["I have to do my homework.", "I has to do my homework.", "I have do my homework."], answer: 0,
    explanation: "I には have to を使い、その後ろは動詞の原形 do です。"
  },
  {
    title: "There is / are", subtitle: "「〜があります」と言おう", time: "約5分",
    intro: "人や物が「ある」「いる」と言うときは There is / are を使います。",
    heading: "ひとつなら is、複数なら are",
    detail: "There is の後ろには単数、There are の後ろには複数の名詞を置きます。",
    example: "There are two parks near my house.", translation: "わたしの家の近くに公園が2つあります。",
    tip: "疑問文は Is there...? / Are there...?。数をたずねるときは How many...? を使います。",
    question: "「箱の中にりんごが3つあります。」はどれ？", options: ["There is three apples in the box.", "There are three apples in the box.", "They are three apples in the box."], answer: 1,
    explanation: "apples は複数なので There are を使います。"
  },
  {
    title: "比較級", subtitle: "2つのものを比べよう", time: "約5分",
    intro: "2つを比べて「より〜」と言うときは、形容詞の比較級を使います。",
    heading: "比較級 ＋ than",
    detail: "多くの短い形容詞には er をつけます。長い形容詞では more を前につけます。",
    example: "This book is more interesting than that one.", translation: "この本はあの本よりおもしろいです。",
    tip: "good の比較級は better、many / much の比較級は more です。",
    question: "「わたしの犬はあなたの犬より大きいです。」はどれ？", options: ["My dog is big than yours.", "My dog is bigger than yours.", "My dog is biggest than yours."], answer: 1,
    explanation: "big の比較級 bigger の後ろに than を置きます。"
  },
  {
    title: "最上級", subtitle: "いちばんを伝えよう", time: "約5分",
    intro: "3つ以上の中で「いちばん〜」と言うときは最上級を使います。",
    heading: "the ＋ 最上級",
    detail: "多くの短い形容詞には est をつけます。長い形容詞では the most を使います。",
    example: "Mt. Fuji is the highest mountain in Japan.", translation: "富士山は日本でいちばん高い山です。",
    tip: "in Japan（日本で）や of the three（3つの中で）のような範囲と一緒によく使います。",
    question: "「彼女はクラスでいちばん速く走ります。」はどれ？", options: ["She runs the fastest in her class.", "She runs faster in her class.", "She runs the most fast in her class."], answer: 0,
    explanation: "fast の最上級は fastest。最上級の前には the をつけます。"
  },
  {
    title: "不定詞", subtitle: "「〜すること」「〜するために」", time: "約6分",
    intro: "to ＋ 動詞の原形（不定詞）は、「〜すること」「〜するために」などを表します。",
    heading: "to ＋ 動詞の原形",
    detail: "I like to read.（読むことが好き）や I went to the library to study.（勉強するために図書館へ行った）のように使います。",
    example: "I went to the store to buy some milk.", translation: "牛乳を買うために店へ行きました。",
    tip: "want to ～ は「〜したい」、It is fun to ～ は「〜することは楽しい」です。",
    question: "「英語を話すことはおもしろいです。」はどれ？", options: ["It is interesting speak English.", "It is interesting to speak English.", "It interesting to speak English."], answer: 1,
    explanation: "「〜すること」を表す不定詞 to speak を使います。"
  },
  {
    title: "動名詞", subtitle: "動詞を「〜すること」にしよう", time: "約5分",
    intro: "動詞に ing をつけた動名詞は、文の中で「〜すること」という名詞の働きをします。",
    heading: "動詞の ing形を名詞として使う",
    detail: "enjoy や finish の後ろには動名詞を置きます。enjoy to play ではなく enjoy playing です。",
    example: "He enjoys cooking for his family.", translation: "彼は家族のために料理をすることを楽しんでいます。",
    tip: "動名詞と不定詞のどちらも使える動詞もあります。まずは enjoy ＋ ing を覚えましょう。",
    question: "「わたしは音楽を聞くことを楽しみます。」はどれ？", options: ["I enjoy listen to music.", "I enjoy listening to music.", "I enjoying to listen to music."], answer: 1,
    explanation: "enjoy の後ろには動名詞 listening を置きます。"
  },
  {
    title: "接続詞", subtitle: "文と文をつなごう", time: "約5分",
    intro: "and、but、because などの接続詞を使うと、文と文をつなげられます。",
    heading: "理由・逆接・時間を表す",
    detail: "because は「〜なので」、but は「しかし」、when は「〜するとき」、if は「もし〜なら」です。",
    example: "I stayed home because it was rainy.", translation: "雨だったので、わたしは家にいました。",
    tip: "because の後ろには主語と動詞のある文を置きます。",
    question: "「疲れていたので、わたしは早く寝ました。」に合うのは？", options: ["I went to bed early because I was tired.", "I went to bed early but I was tired.", "I went to bed early when I was tired because."], answer: 0,
    explanation: "理由を表す because を使い、その後ろに I was tired を置きます。"
  },
  {
    title: "疑問詞", subtitle: "詳しくたずねよう", time: "約5分",
    intro: "疑問詞を使うと、時間・場所・理由・方法などをたずねられます。",
    heading: "疑問詞 ＋ 疑問文の語順",
    detail: "when はいつ、where はどこ、why はなぜ、how はどのように、who はだれ、what は何です。",
    example: "How do you go to school?", translation: "あなたはどうやって学校へ行きますか？",
    tip: "How often...? は「どのくらいの頻度で？」、How long...? は「どのくらいの長さ・期間？」です。",
    question: "「あなたはなぜ英語を勉強するのですか？」はどれ？", options: ["Why you study English?", "Why do you study English?", "What do you study English?"], answer: 1,
    explanation: "一般動詞の疑問文なので、Why の後ろに do you を置きます。"
  },
  {
    title: "現在完了形", subtitle: "経験や続いていることを話そう", time: "約6分",
    intro: "現在完了形は have / has と過去分詞を使い、経験・継続・完了を表します。",
    heading: "have / has ＋ 過去分詞",
    detail: "経験は ever / never、継続は for / since、完了は just / already / yet などとよく使います。",
    example: "I have visited Osaka twice.", translation: "わたしは大阪を2回訪れたことがあります。",
    tip: "規則動詞の過去分詞は多くの場合 ed形。不規則動詞は go-gone、see-seen のように覚えます。",
    question: "「彼女は一度も寿司を食べたことがありません。」はどれ？", options: ["She has never eaten sushi.", "She have never ate sushi.", "She never has eat sushi."], answer: 0,
    explanation: "She には has、eat の過去分詞 eaten を使います。"
  },
  {
    title: "受け身", subtitle: "「〜される」と言おう", time: "約5分",
    intro: "「〜される」「〜されています」は be動詞と過去分詞で表します。",
    heading: "主語 ＋ be動詞 ＋ 過去分詞",
    detail: "行う人よりも、される物や人に注目するときに使います。必要なら by ～ で行う人を表します。",
    example: "This book was written by a famous writer.", translation: "この本は有名な作家によって書かれました。",
    tip: "時制に合わせて be動詞を変えます。現在なら is / are、過去なら was / were です。",
    question: "「この車は日本で作られています。」はどれ？", options: ["This car makes in Japan.", "This car is made in Japan.", "This car is make in Japan."], answer: 1,
    explanation: "現在の受け身は is ＋ 過去分詞 made です。"
  },
  {
    title: "関係代名詞 who / which", subtitle: "名詞に説明を加えよう", time: "約6分",
    intro: "who や which を使うと、人や物について追加で説明できます。",
    heading: "人には who、物には which",
    detail: "I know a boy who can speak French.（フランス語を話せる少年を知っています）のように、説明する文を名詞の後ろに続けます。",
    example: "This is the dog which my sister found.", translation: "これは姉が見つけた犬です。",
    tip: "説明する名詞が人なら who、物や動物なら which を使うのが基本です。",
    question: "「英語を教えてくれる先生」はどれ？", options: ["a teacher which teaches English", "a teacher who teaches English", "a teacher teaches who English"], answer: 1,
    explanation: "人（a teacher）を説明するので who を使います。"
  },
  {
    title: "助動詞 should", subtitle: "アドバイスをしてみよう", time: "約5分",
    intro: "should は「〜したほうがよい」という助言を表します。",
    heading: "should ＋ 動詞の原形",
    detail: "主語が誰でも should の形は同じです。否定文は should not、疑問文は Should を文の先頭に置きます。",
    example: "You should see a doctor.", translation: "あなたは医者に診てもらったほうがよいです。",
    tip: "must よりもやわらかいアドバイスです。should の後ろは必ず動詞の原形です。",
    question: "「あなたはもっと水を飲んだほうがよいです。」はどれ？", options: ["You should drink more water.", "You should drinks more water.", "You are should drink more water."], answer: 0,
    explanation: "should の後ろは主語に関係なく動詞の原形 drink です。"
  }
];

const words = [
  { word: "be", reading: "ビー", meaning: "〜です、〜にいます", category: "基本の動詞" },
  { word: "have", reading: "ハヴ", meaning: "持っている、飼っている", category: "基本の動詞" },
  { word: "like", reading: "ライク", meaning: "好き、好む", category: "基本の動詞" },
  { word: "go", reading: "ゴウ", meaning: "行く", category: "基本の動詞" },
  { word: "come", reading: "カム", meaning: "来る", category: "基本の動詞" },
  { word: "want", reading: "ウォント", meaning: "欲しい、〜したい", category: "基本の動詞" },
  { word: "make", reading: "メイク", meaning: "作る", category: "基本の動詞" },
  { word: "study", reading: "スタディ", meaning: "勉強する", category: "基本の動詞" },
  { word: "friend", reading: "フレンド", meaning: "友だち", category: "身近な名詞" },
  { word: "school", reading: "スクール", meaning: "学校", category: "身近な名詞" },
  { word: "today", reading: "トゥデイ", meaning: "今日", category: "よく使う言葉" },
  { word: "happy", reading: "ハッピー", meaning: "うれしい、幸せな", category: "気持ちを表す言葉" },
  { word: "always", reading: "オールウェイズ", meaning: "いつも", category: "よく使う言葉" },
  { word: "sometimes", reading: "サムタイムズ", meaning: "ときどき", category: "よく使う言葉" },
  { word: "often", reading: "オーフン", meaning: "よく、しばしば", category: "よく使う言葉" },
  { word: "never", reading: "ネヴァー", meaning: "決して〜ない、一度も〜ない", category: "よく使う言葉" },
  { word: "before", reading: "ビフォー", meaning: "〜の前に、以前に", category: "よく使う言葉" },
  { word: "after", reading: "アフター", meaning: "〜の後に", category: "よく使う言葉" },
  { word: "during", reading: "デュアリング", meaning: "〜の間に", category: "よく使う言葉" },
  { word: "together", reading: "トゥゲザー", meaning: "いっしょに", category: "よく使う言葉" },
  { word: "usually", reading: "ユージュアリー", meaning: "たいてい、ふつうは", category: "よく使う言葉" },
  { word: "because", reading: "ビコーズ", meaning: "なぜなら、〜なので", category: "つなぐ言葉" },
  { word: "when", reading: "ウェン", meaning: "〜するとき", category: "つなぐ言葉" },
  { word: "if", reading: "イフ", meaning: "もし〜なら", category: "つなぐ言葉" },
  { word: "while", reading: "ワイル", meaning: "〜している間", category: "つなぐ言葉" },
  { word: "although", reading: "オールゾウ", meaning: "〜だけれども", category: "つなぐ言葉" },
  { word: "also", reading: "オールソウ", meaning: "〜もまた", category: "つなぐ言葉" },
  { word: "then", reading: "ゼン", meaning: "そのとき、それから", category: "つなぐ言葉" },
  { word: "another", reading: "アナザー", meaning: "もうひとつの、別の", category: "よく使う言葉" },
  { word: "country", reading: "カントリー", meaning: "国、田舎", category: "身近な名詞" },
  { word: "world", reading: "ワールド", meaning: "世界", category: "身近な名詞" },
  { word: "language", reading: "ランゲージ", meaning: "言語", category: "身近な名詞" },
  { word: "culture", reading: "カルチャー", meaning: "文化", category: "身近な名詞" },
  { word: "history", reading: "ヒストリー", meaning: "歴史", category: "身近な名詞" },
  { word: "future", reading: "フューチャー", meaning: "未来", category: "身近な名詞" },
  { word: "experience", reading: "エクスペリエンス", meaning: "経験", category: "身近な名詞" },
  { word: "information", reading: "インフォメーション", meaning: "情報", category: "身近な名詞" },
  { word: "museum", reading: "ミュージアム", meaning: "博物館、美術館", category: "場所" },
  { word: "library", reading: "ライブラリー", meaning: "図書館", category: "場所" },
  { word: "station", reading: "ステイション", meaning: "駅", category: "場所" },
  { word: "airport", reading: "エアポート", meaning: "空港", category: "場所" },
  { word: "hospital", reading: "ホスピタル", meaning: "病院", category: "場所" },
  { word: "restaurant", reading: "レストラン", meaning: "レストラン", category: "場所" },
  { word: "village", reading: "ヴィレッジ", meaning: "村", category: "場所" },
  { word: "building", reading: "ビルディング", meaning: "建物", category: "場所" },
  { word: "environment", reading: "エンヴァイロンメント", meaning: "環境", category: "身近な名詞" },
  { word: "weather", reading: "ウェザー", meaning: "天気", category: "身近な名詞" },
  { word: "season", reading: "シーズン", meaning: "季節", category: "身近な名詞" },
  { word: "vacation", reading: "ヴァケイション", meaning: "休暇", category: "身近な名詞" },
  { word: "festival", reading: "フェスティヴァル", meaning: "祭り", category: "身近な名詞" },
  { word: "question", reading: "クエスチョン", meaning: "質問、問題", category: "身近な名詞" },
  { word: "answer", reading: "アンサー", meaning: "答え、答える", category: "身近な名詞" },
  { word: "problem", reading: "プロブレム", meaning: "問題", category: "身近な名詞" },
  { word: "example", reading: "イグザンプル", meaning: "例", category: "身近な名詞" },
  { word: "idea", reading: "アイディア", meaning: "考え、アイデア", category: "身近な名詞" },
  { word: "story", reading: "ストーリー", meaning: "物語、話", category: "身近な名詞" },
  { word: "holiday", reading: "ホリデイ", meaning: "休日、祝日", category: "身近な名詞" },
  { word: "message", reading: "メッセージ", meaning: "伝言、メッセージ", category: "身近な名詞" },
  { word: "important", reading: "インポータント", meaning: "大切な", category: "様子を表す言葉" },
  { word: "interesting", reading: "インタレスティング", meaning: "おもしろい、興味深い", category: "様子を表す言葉" },
  { word: "beautiful", reading: "ビューティフル", meaning: "美しい", category: "様子を表す言葉" },
  { word: "famous", reading: "フェイマス", meaning: "有名な", category: "様子を表す言葉" },
  { word: "different", reading: "ディファレント", meaning: "異なる、ちがった", category: "様子を表す言葉" },
  { word: "popular", reading: "ポピュラー", meaning: "人気のある", category: "様子を表す言葉" },
  { word: "delicious", reading: "デリシャス", meaning: "おいしい", category: "様子を表す言葉" },
  { word: "careful", reading: "ケアフル", meaning: "注意深い", category: "様子を表す言葉" },
  { word: "friendly", reading: "フレンドリー", meaning: "親しみやすい", category: "様子を表す言葉" },
  { word: "difficult", reading: "ディフィカルト", meaning: "難しい", category: "様子を表す言葉" },
  { word: "easy", reading: "イージー", meaning: "簡単な", category: "様子を表す言葉" },
  { word: "healthy", reading: "ヘルシー", meaning: "健康な", category: "様子を表す言葉" },
  { word: "excited", reading: "エキサイティッド", meaning: "わくわくした", category: "気持ちを表す言葉" },
  { word: "worried", reading: "ウォーリード", meaning: "心配している", category: "気持ちを表す言葉" },
  { word: "surprised", reading: "サプライズド", meaning: "驚いた", category: "気持ちを表す言葉" },
  { word: "tired", reading: "タイアード", meaning: "疲れた", category: "気持ちを表す言葉" },
  { word: "afraid", reading: "アフレイド", meaning: "おそれて、こわがって", category: "気持ちを表す言葉" },
  { word: "believe", reading: "ビリーヴ", meaning: "信じる", category: "基本の動詞" },
  { word: "become", reading: "ビカム", meaning: "〜になる", category: "基本の動詞" },
  { word: "bring", reading: "ブリング", meaning: "持ってくる、連れてくる", category: "基本の動詞" },
  { word: "build", reading: "ビルド", meaning: "建てる、作る", category: "基本の動詞" },
  { word: "choose", reading: "チューズ", meaning: "選ぶ", category: "基本の動詞" },
  { word: "decide", reading: "ディサイド", meaning: "決める", category: "基本の動詞" },
  { word: "explain", reading: "イクスプレイン", meaning: "説明する", category: "基本の動詞" },
  { word: "forget", reading: "フォーゲット", meaning: "忘れる", category: "基本の動詞" },
  { word: "happen", reading: "ハプン", meaning: "起こる", category: "基本の動詞" },
  { word: "invite", reading: "インヴァイト", meaning: "招待する", category: "基本の動詞" },
  { word: "leave", reading: "リーヴ", meaning: "去る、出発する", category: "基本の動詞" },
  { word: "mean", reading: "ミーン", meaning: "意味する", category: "基本の動詞" },
  { word: "return", reading: "リターン", meaning: "戻る、返す", category: "基本の動詞" },
  { word: "teach", reading: "ティーチ", meaning: "教える", category: "基本の動詞" },
  { word: "travel", reading: "トラベル", meaning: "旅行する", category: "基本の動詞" },
  { word: "understand", reading: "アンダスタンド", meaning: "理解する", category: "基本の動詞" },
  { word: "visit", reading: "ヴィジット", meaning: "訪れる", category: "基本の動詞" },
  { word: "wait", reading: "ウェイト", meaning: "待つ", category: "基本の動詞" },
  { word: "wear", reading: "ウェア", meaning: "身につける、着ている", category: "基本の動詞" },
  { word: "win", reading: "ウィン", meaning: "勝つ", category: "基本の動詞" },
  { word: "save", reading: "セイヴ", meaning: "救う、節約する、保存する", category: "基本の動詞" },
  { word: "spend", reading: "スペンド", meaning: "（時間・お金を）使う", category: "基本の動詞" },
  { word: "grow", reading: "グロウ", meaning: "育つ、育てる", category: "基本の動詞" },
  { word: "keep", reading: "キープ", meaning: "保つ、持ち続ける", category: "基本の動詞" },
  { word: "carry", reading: "キャリー", meaning: "運ぶ、持ち歩く", category: "基本の動詞" },
  { word: "finish", reading: "フィニッシュ", meaning: "終える", category: "基本の動詞" },
  { word: "practice", reading: "プラクティス", meaning: "練習する", category: "基本の動詞" },
  { word: "plan", reading: "プラン", meaning: "計画する、計画", category: "基本の動詞" },
  { word: "hope", reading: "ホウプ", meaning: "望む、希望", category: "基本の動詞" },
  { word: "protect", reading: "プロテクト", meaning: "守る", category: "基本の動詞" },
  { word: "receive", reading: "リシーヴ", meaning: "受け取る", category: "基本の動詞" },
  { word: "climate", reading: "クライメット", meaning: "気候", category: "身近な名詞" },
  { word: "nature", reading: "ネイチャー", meaning: "自然", category: "身近な名詞" },
  { word: "animal", reading: "アニマル", meaning: "動物", category: "身近な名詞" },
  { word: "plant", reading: "プラント", meaning: "植物、植える", category: "身近な名詞" },
  { word: "volunteer", reading: "ヴォランティア", meaning: "ボランティア", category: "身近な名詞" },
  { word: "chance", reading: "チャンス", meaning: "機会、可能性", category: "身近な名詞" },
  { word: "contest", reading: "コンテスト", meaning: "コンテスト、競技会", category: "身近な名詞" },
  { word: "member", reading: "メンバー", meaning: "一員、会員", category: "身近な名詞" },
  { word: "neighbor", reading: "ネイバー", meaning: "近所の人", category: "身近な名詞" },
  { word: "business", reading: "ビジネス", meaning: "仕事、商売", category: "身近な名詞" },
  { word: "medicine", reading: "メディスン", meaning: "薬、医学", category: "身近な名詞" },
  { word: "letter", reading: "レター", meaning: "手紙、文字", category: "身近な名詞" },
  { word: "concert", reading: "コンサート", meaning: "演奏会", category: "身近な名詞" },
  { word: "machine", reading: "マシーン", meaning: "機械", category: "身近な名詞" },
  { word: "traffic", reading: "トラフィック", meaning: "交通、交通量", category: "身近な名詞" },
  { word: "energy", reading: "エナジー", meaning: "エネルギー、活力", category: "身近な名詞" },
  { word: "smile", reading: "スマイル", meaning: "ほほえみ、ほほえむ", category: "身近な名詞" },
  { word: "dream", reading: "ドリーム", meaning: "夢、夢を見る", category: "身近な名詞" },
  { word: "hobby", reading: "ホビー", meaning: "趣味", category: "身近な名詞" },
];

const idioms = [
  { phrase: "get up", type: "句動詞", meaning: "起きる", example: "I get up at seven every morning.", translation: "わたしは毎朝7時に起きます。" },
  { phrase: "wake up", type: "句動詞", meaning: "目を覚ます", example: "She woke up early today.", translation: "彼女は今日早く目を覚ましました。" },
  { phrase: "look for", type: "句動詞", meaning: "〜を探す", example: "I'm looking for my bag.", translation: "わたしはかばんを探しています。" },
  { phrase: "look after", type: "句動詞", meaning: "〜の世話をする", example: "He looks after his little sister.", translation: "彼は妹の世話をします。" },
  { phrase: "take care of", type: "熟語", meaning: "〜の世話をする、大切にする", example: "Please take care of this plant.", translation: "この植物の世話をしてください。" },
  { phrase: "find out", type: "句動詞", meaning: "〜を知る、見つけ出す", example: "I found out the answer.", translation: "わたしは答えが分かりました。" },
  { phrase: "get along with", type: "熟語", meaning: "〜と仲良くする", example: "Mika gets along with her classmates.", translation: "ミカはクラスメートと仲良くしています。" },
  { phrase: "turn on", type: "句動詞", meaning: "（明かり・機械など）をつける", example: "Can you turn on the light?", translation: "明かりをつけてくれますか？" },
  { phrase: "turn off", type: "句動詞", meaning: "（明かり・機械など）を消す", example: "Please turn off the TV.", translation: "テレビを消してください。" },
  { phrase: "put on", type: "句動詞", meaning: "〜を身につける", example: "Put on your coat. It's cold.", translation: "コートを着て。寒いよ。" },
  { phrase: "take off", type: "句動詞", meaning: "〜を脱ぐ", example: "He took off his shoes.", translation: "彼は靴を脱ぎました。" },
  { phrase: "pick up", type: "句動詞", meaning: "〜を拾う、迎えに行く", example: "I picked up a coin.", translation: "わたしは硬貨を拾いました。" },
  { phrase: "wait for", type: "熟語", meaning: "〜を待つ", example: "We are waiting for the bus.", translation: "わたしたちはバスを待っています。" },
  { phrase: "listen to", type: "熟語", meaning: "〜を聞く", example: "I listen to music after school.", translation: "わたしは放課後に音楽を聞きます。" },
  { phrase: "be interested in", type: "熟語", meaning: "〜に興味がある", example: "She is interested in science.", translation: "彼女は科学に興味があります。" },
  { phrase: "be good at", type: "熟語", meaning: "〜が得意だ", example: "Taro is good at cooking.", translation: "タロウは料理が得意です。" },
  { phrase: "be afraid of", type: "熟語", meaning: "〜をこわがる", example: "The child is afraid of dogs.", translation: "その子どもは犬をこわがっています。" },
  { phrase: "be proud of", type: "熟語", meaning: "〜を誇りに思う", example: "I am proud of my team.", translation: "わたしは自分のチームを誇りに思います。" },
  { phrase: "be different from", type: "熟語", meaning: "〜と異なる", example: "My idea is different from yours.", translation: "わたしの考えはあなたのものとは違います。" },
  { phrase: "be famous for", type: "熟語", meaning: "〜で有名だ", example: "Kyoto is famous for its temples.", translation: "京都は寺で有名です。" },
  { phrase: "be full of", type: "熟語", meaning: "〜でいっぱいだ", example: "The box is full of old photos.", translation: "その箱は古い写真でいっぱいです。" },
  { phrase: "in front of", type: "熟語", meaning: "〜の前に", example: "A bus stopped in front of the school.", translation: "バスが学校の前に止まりました。" },
  { phrase: "next to", type: "熟語", meaning: "〜の隣に", example: "The library is next to the park.", translation: "図書館は公園の隣にあります。" },
  { phrase: "across from", type: "熟語", meaning: "〜の向かいに", example: "The bank is across from the station.", translation: "銀行は駅の向かいにあります。" },
  { phrase: "a lot of", type: "熟語", meaning: "たくさんの", example: "There are a lot of books in the room.", translation: "部屋にはたくさんの本があります。" },
  { phrase: "at first", type: "熟語", meaning: "最初は", example: "At first, I was nervous.", translation: "最初、わたしは緊張していました。" },
  { phrase: "by the way", type: "熟語", meaning: "ところで", example: "By the way, what time is it?", translation: "ところで、今何時ですか？" },
  { phrase: "for example", type: "熟語", meaning: "たとえば", example: "I like sports, for example, tennis.", translation: "わたしはスポーツが好きです。たとえばテニスです。" },
  { phrase: "have a good time", type: "熟語", meaning: "楽しい時間を過ごす", example: "We had a good time at the festival.", translation: "わたしたちは祭りで楽しい時間を過ごしました。" },
  { phrase: "take a walk", type: "熟語", meaning: "散歩する", example: "My father takes a walk every evening.", translation: "父は毎晩散歩をします。" }
];

const readingPassages = [
  {
    title: "A New Library",
    passage: "Last month, a new library opened near Emma's house. It has many books about animals and nature. Emma visits it every Saturday with her brother. They read books there and sometimes borrow them. Emma wants to learn more about sea animals, so she chose a book about dolphins.",
    questions: [
      { prompt: "When does Emma visit the library?", options: ["Every Monday.", "Every Saturday.", "Every Sunday."], answer: 1, explanation: "本文に every Saturday とあります。" },
      { prompt: "What kind of book did Emma choose?", options: ["A book about dolphins.", "A book about trains.", "A book about cooking."], answer: 0, explanation: "Emma chose a book about dolphins とあります。" }
    ]
  },
  {
    title: "Cleaning the Beach",
    passage: "Ken's school held a beach-cleaning day last Sunday. About thirty students joined the activity. They picked up plastic bottles and cans for two hours. After cleaning, their teacher talked about keeping the ocean clean. Ken was tired, but he was happy because the beach looked much better.",
    questions: [
      { prompt: "How long did the students clean the beach?", options: ["For one hour.", "For two hours.", "For three hours."], answer: 1, explanation: "They picked up trash for two hours とあります。" },
      { prompt: "Why was Ken happy?", options: ["He found a new friend.", "The beach looked much better.", "He went swimming."], answer: 1, explanation: "Ken was happy because the beach looked much better とあります。" }
    ]
  },
  {
    title: "A Cooking Class",
    passage: "Maria enjoys cooking with her grandmother. Last weekend, they made vegetable soup together. Maria washed the vegetables, and her grandmother cut them. The soup was delicious. Maria wants to make it for her friends next time, so she wrote the recipe in her notebook.",
    questions: [
      { prompt: "Who cut the vegetables?", options: ["Maria.", "Her grandmother.", "Her friends."], answer: 1, explanation: "her grandmother cut them とあります。" },
      { prompt: "Why did Maria write the recipe?", options: ["She wants to cook the soup for her friends.", "She wants to sell her notebook.", "She forgot how to wash vegetables."], answer: 0, explanation: "Maria wants to make it for her friends next time とあります。" }
    ]
  }
];

const listeningQuestions = [
  {
    title: "週末の予定",
    script: "A: What are you going to do this Saturday, Lisa? B: I'm going to visit my grandmother. A: How will you get there? B: My father will drive me.",
    prompt: "How will Lisa get to her grandmother's house?",
    options: ["By bus.", "By train.", "By car."], answer: 2,
    explanation: "My father will drive me と言っているので、車で行きます。"
  },
  {
    title: "図書館で",
    script: "A: Excuse me. Where can I find books about music? B: They are on the second floor. A: Thank you. Is the elevator near here? B: Yes, it's next to the stairs.",
    prompt: "Where are the books about music?",
    options: ["On the first floor.", "On the second floor.", "Near the entrance."], answer: 1,
    explanation: "They are on the second floor と案内しています。"
  },
  {
    title: "放課後の活動",
    script: "A: Did you enjoy the cooking club today, Tom? B: Yes. We made cookies for the school festival. A: Who helped you? B: Ms. Brown did. She taught us how to make them.",
    prompt: "What did Tom make in the club?",
    options: ["A cake.", "Sandwiches.", "Cookies."], answer: 2,
    explanation: "We made cookies と言っています。"
  }
];

const writingPrompts = [
  {
    type: "Eメール返信", min: 15, max: 25,
    prompt: "友人から「What do you usually do after school?」とメールが届きました。放課後にすることを答え、相手に関する質問を1つ加えて返信しましょう。",
    sample: "I usually play basketball with my friends after school. It is fun. What sport do you like to play?",
    translation: "わたしは放課後、たいてい友だちとバスケットボールをします。楽しいです。あなたはどんなスポーツをするのが好きですか？",
    checks: ["相手の質問に答えた", "関連する質問を1つ加えた", "語数と文の形を確認した"]
  },
  {
    type: "意見文", min: 25, max: 35,
    prompt: "Do you think students should read books during their free time? 自分の意見と理由を2つ書きましょう。",
    sample: "I think students should read books in their free time. First, they can learn many new things. Second, reading is relaxing. I enjoy reading stories at home.",
    translation: "生徒は自由時間に本を読むべきだと思います。第一に、新しいことをたくさん学べます。第二に、読書は気持ちを落ち着かせます。わたしは家で物語を読むのが好きです。",
    checks: ["最初に自分の意見を書いた", "理由を2つ書いた", "語数と文の形を確認した"]
  }
];

const interviewQuestions = [
  {
    kind: "音読", prompt: "Many people enjoy visiting parks. They can see flowers and spend time with their family. Some parks also have places to play sports.",
    model: "英文を、意味のまとまりごとに区切って、はっきり音読しましょう。", check: "単語を飛ばさず、聞き取りやすい速さで読めたか確認しましょう。"
  },
  {
    kind: "文章についての質問", prompt: "According to the passage, what can people see in parks?",
    model: "They can see flowers.", check: "質問の what に対応する内容を、本文から答えられたか確認しましょう。"
  },
  {
    kind: "絵の状況を説明", scene: "公園の絵です。男の子、女の子、自転車、犬が見えます。",
    sceneArt: "🌳　🌷\n👦　🚲\n👧　🐕",
    prompt: "What is the boy doing?", model: "He is riding a bicycle.", check: "主語と be動詞、動詞の ing形を使って答えましょう。"
  },
  {
    kind: "自分のことを答える", prompt: "Do you like reading books?",
    model: "Yes, I do. I like reading books because I can learn many new things.", check: "Yes / No だけで終わらず、理由や情報を加えて答えましょう。"
  },
  {
    kind: "自分のことを答える", prompt: "What do you like to do on weekends?",
    model: "I like to play soccer with my friends on weekends.", check: "質問に合うことを、主語と動詞のある文で答えましょう。"
  }
];

const STORAGE_KEY = "mainichi-english-progress-v1";
const defaultProgress = { completed: [], learned: [], idiomsLearned: [], completedSkills: [], writingDrafts: { email: "", opinion: "" }, lastStudy: null, streak: 0 };
let progress = loadProgress();
let activeLesson = 0;
let currentWord = 0;
let currentIdiom = 0;
let activePracticeMode = "";
let activeReading = 0;
let activeReadingQuestion = 0;
let readingAnswered = false;
let activeListening = 0;
let listeningAnswered = false;
let activeWriting = 0;
let activeInterviewQuestion = 0;
let idiomRevealed = false;
let answered = false;

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!saved || typeof saved !== "object") return { ...defaultProgress };
    return {
      completed: Array.isArray(saved.completed) ? saved.completed.filter(Number.isInteger) : [],
      learned: Array.isArray(saved.learned) ? saved.learned.filter(Number.isInteger) : [],
      idiomsLearned: Array.isArray(saved.idiomsLearned) ? saved.idiomsLearned.filter(Number.isInteger) : [],
      completedSkills: Array.isArray(saved.completedSkills) ? saved.completedSkills.filter(skill => ["reading", "listening", "writing", "speaking"].includes(skill)) : [],
      writingDrafts: saved.writingDrafts && typeof saved.writingDrafts === "object"
        ? { email: typeof saved.writingDrafts.email === "string" ? saved.writingDrafts.email : "", opinion: typeof saved.writingDrafts.opinion === "string" ? saved.writingDrafts.opinion : "" }
        : { email: "", opinion: "" },
      lastStudy: typeof saved.lastStudy === "string" ? saved.lastStudy : null,
      streak: Number.isInteger(saved.streak) && saved.streak > 0 ? saved.streak : 0
    };
  } catch (error) {
    console.error("学習記録を読み込めませんでした。", error);
    return { ...defaultProgress };
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error("学習記録を保存できませんでした。", error);
    window.alert("学習記録を保存できませんでした。端末の空き容量をご確認ください。");
  }
}

function localDateKey(date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}

function recordStudy() {
  const today = localDateKey(new Date());
  if (progress.lastStudy !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    progress.streak = progress.lastStudy === localDateKey(yesterday) ? progress.streak + 1 : 1;
    progress.lastStudy = today;
  }
  saveProgress();
  renderProgress();
}

function showView(viewId) {
  document.querySelectorAll(".view").forEach(view => view.classList.toggle("active", view.id === viewId));
  const navView = viewId === "lesson-view" ? "learn-view" : ["idioms-view", "skill-view"].includes(viewId) ? "practice-view" : viewId;
  document.querySelectorAll(".nav-item").forEach(item => item.classList.toggle("active", item.dataset.view === navView));
  document.getElementById("app-main").focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderLessons() {
  const list = document.getElementById("lesson-list");
  list.innerHTML = lessons.map((lesson, index) => {
    const complete = progress.completed.includes(index);
    const next = !complete && progress.completed.length === index;
    const state = complete ? "complete" : next ? "in-progress" : "";
    const status = complete ? "完了 ✓" : next ? "次のレッスン" : "未学習";
    return `<button class="lesson-row ${state}" data-lesson="${index}">
      <span class="lesson-number">${complete ? "✓" : String(index + 1).padStart(2, "0")}</span>
      <span class="lesson-details"><strong>${lesson.title}</strong><small>${lesson.subtitle}</small></span>
      <span class="lesson-status">${status}</span>
    </button>`;
  }).join("");
  list.querySelectorAll("[data-lesson]").forEach(button => button.addEventListener("click", () => openLesson(Number(button.dataset.lesson))));
}

function openLesson(index) {
  activeLesson = index;
  answered = false;
  renderLessonContent();
  showView("lesson-view");
}

function renderLessonContent() {
  const lesson = lessons[activeLesson];
  document.getElementById("lesson-content").innerHTML = `
    <div class="lesson-intro"><span class="lesson-tag">LESSON ${String(activeLesson + 1).padStart(2, "0")} ・ ${lesson.time}</span><h1 id="lesson-title">${lesson.title}</h1><p>${lesson.subtitle}</p></div>
    <article class="lesson-box"><h2>今日のポイント</h2><p>${lesson.intro}</p><div class="example-line"><strong>${lesson.example}</strong><small>${lesson.translation}</small></div></article>
    <article class="lesson-box"><h2>${lesson.heading}</h2><p>${lesson.detail}</p><div class="tip-line">💡 ${lesson.tip}</div></article>
    <section class="quiz-box"><h2>理解度チェック</h2><p class="quiz-prompt">${lesson.question}</p><div class="quiz-options">${lesson.options.map((option, index) => `<button class="quiz-option" data-answer="${index}">${option}</button>`).join("")}</div><div class="quiz-feedback" id="quiz-feedback" aria-live="polite"></div></section>
    <button class="lesson-next" id="lesson-next" disabled>${activeLesson === lessons.length - 1 ? "レッスンを完了する" : "完了して次へ進む　→"}</button>`;

  document.querySelectorAll(".quiz-option").forEach(button => button.addEventListener("click", () => checkAnswer(Number(button.dataset.answer))));
  document.getElementById("lesson-next").addEventListener("click", finishLesson);
}

function checkAnswer(selected) {
  if (answered) return;
  answered = true;
  const lesson = lessons[activeLesson];
  document.querySelectorAll(".quiz-option").forEach((button, index) => {
    button.disabled = true;
    if (index === lesson.answer) button.classList.add("correct");
    else if (index === selected) button.classList.add("incorrect");
  });
  const feedback = document.getElementById("quiz-feedback");
  const correct = selected === lesson.answer;
  feedback.textContent = correct ? `正解！ ${lesson.explanation}` : `おしい！ 正解は「${lesson.options[lesson.answer]}」です。${lesson.explanation}`;
  feedback.className = `quiz-feedback ${correct ? "good" : "bad"}`;
  document.getElementById("lesson-next").disabled = false;
}

function finishLesson() {
  if (!progress.completed.includes(activeLesson)) progress.completed.push(activeLesson);
  progress.completed.sort((a, b) => a - b);
  recordStudy();
  renderAll();
  if (activeLesson < lessons.length - 1) openLesson(activeLesson + 1);
  else showView("learn-view");
}

function renderWord() {
  const word = words[currentWord];
  document.getElementById("word-position").textContent = `${currentWord + 1} / ${words.length}`;
  document.getElementById("word-category").textContent = word.category;
  document.getElementById("word-english").textContent = word.word;
  document.getElementById("word-reading").textContent = word.reading;
  document.getElementById("word-meaning").textContent = word.meaning;
  document.getElementById("card-hint").textContent = "タップして意味を確認";
  const isLearned = progress.learned.includes(currentWord);
  const markButton = document.getElementById("mark-learned");
  markButton.textContent = isLearned ? "✓　覚えた単語" : "✓　覚えた！";
  markButton.classList.toggle("done", isLearned);
  document.getElementById("word-learned-count").textContent = `${progress.learned.length}個習得`;
  document.getElementById("word-progress-fill").style.width = `${progress.learned.length / words.length * 100}%`;
}

function renderIdiom() {
  const idiom = idioms[currentIdiom];
  const learned = progress.idiomsLearned.includes(currentIdiom);
  idiomRevealed = false;
  document.getElementById("idiom-position").textContent = `${currentIdiom + 1} / ${idioms.length}`;
  document.getElementById("idiom-category").textContent = idiom.type;
  document.getElementById("idiom-english").textContent = idiom.phrase;
  document.getElementById("idiom-meaning").textContent = idiom.meaning;
  document.getElementById("idiom-example").textContent = `${idiom.example}　${idiom.translation}`;
  document.getElementById("idiom-hint").textContent = "タップして意味を確認";
  document.getElementById("idiom-meaning").hidden = true;
  document.getElementById("idiom-example").hidden = true;
  document.getElementById("idiom-card").setAttribute("aria-expanded", "false");
  const markButton = document.getElementById("mark-idiom-learned");
  markButton.textContent = learned ? "✓　覚えた熟語" : "✓　覚えた！";
  markButton.classList.toggle("done", learned);
  document.getElementById("idiom-progress").textContent = `${progress.idiomsLearned.length} / ${idioms.length} 覚えた`;
}

function renderPracticeProgress() {
  document.getElementById("skill-progress").textContent = `4技能の練習: ${progress.completedSkills.length} / 4 完了`;
}

function openPracticeMode(mode) {
  if (mode === "idioms") {
    renderIdiom();
    showView("idioms-view");
    return;
  }
  activePracticeMode = mode;
  activeReading = 0;
  activeReadingQuestion = 0;
  readingAnswered = false;
  activeListening = 0;
  listeningAnswered = false;
  activeInterviewQuestion = 0;
  renderSkillPractice();
  showView("skill-view");
}

function skillHeading(title, subtitle) {
  return `<div class="page-heading"><p class="eyebrow">EIKEN GRADE 3 PRACTICE</p><h1 id="skill-title">${title}</h1><p>${subtitle}</p></div>`;
}

function renderReadingPractice() {
  const passage = readingPassages[activeReading];
  const question = passage.questions[activeReadingQuestion];
  document.getElementById("skill-content").innerHTML = `
    ${skillHeading("リーディング", `${activeReading + 1} / ${readingPassages.length}　${passage.title}`)}
    <article class="skill-panel"><h2>英文を読もう</h2><p class="skill-passage">${passage.passage}</p></article>
    <section class="quiz-box"><h2>内容を確認しよう</h2><p class="quiz-prompt">${activeReadingQuestion + 1}問目 / ${passage.questions.length}問</p><p class="quiz-prompt">${question.prompt}</p>
      <div class="quiz-options">${question.options.map((option, index) => `<button class="quiz-option" data-reading-answer="${index}">${option}</button>`).join("")}</div>
      <div class="quiz-feedback" id="reading-feedback" aria-live="polite"></div>
    </section>
    <button class="lesson-next" id="reading-next" disabled>次へ進む　→</button>`;
  document.querySelectorAll("[data-reading-answer]").forEach(button => button.addEventListener("click", () => checkReadingAnswer(Number(button.dataset.readingAnswer))));
  document.getElementById("reading-next").addEventListener("click", advanceReading);
}

function checkReadingAnswer(selected) {
  if (readingAnswered) return;
  readingAnswered = true;
  const question = readingPassages[activeReading].questions[activeReadingQuestion];
  const correct = selected === question.answer;
  document.querySelectorAll("[data-reading-answer]").forEach((button, index) => {
    button.disabled = true;
    if (index === question.answer) button.classList.add("correct");
    else if (index === selected) button.classList.add("incorrect");
  });
  const feedback = document.getElementById("reading-feedback");
  feedback.textContent = `${correct ? "正解！ " : `正解は「${question.options[question.answer]}」です。`}${question.explanation}`;
  feedback.className = `quiz-feedback ${correct ? "good" : "bad"}`;
  const finalQuestion = activeReadingQuestion === readingPassages[activeReading].questions.length - 1;
  document.getElementById("reading-next").textContent = finalQuestion
    ? activeReading === readingPassages.length - 1 ? "読解練習をもう一度" : "次の文章へ　→"
    : "次の問題へ　→";
  document.getElementById("reading-next").disabled = false;
}

function advanceReading() {
  const finalQuestion = activeReadingQuestion === readingPassages[activeReading].questions.length - 1;
  if (!finalQuestion) {
    activeReadingQuestion += 1;
  } else {
    if (activeReading === readingPassages.length - 1) completeSkill("reading");
    activeReading = (activeReading + 1) % readingPassages.length;
    activeReadingQuestion = 0;
  }
  readingAnswered = false;
  renderReadingPractice();
}

function renderListeningPractice() {
  const item = listeningQuestions[activeListening];
  document.getElementById("skill-content").innerHTML = `
    ${skillHeading("リスニング", `${activeListening + 1} / ${listeningQuestions.length}　${item.title}`)}
    <div class="practice-notice">音声を聞いてから答えましょう。端末に英語音声がない場合は「スクリプトを表示」を利用してください。</div>
    <article class="skill-panel"><h2>会話を聞こう</h2><p>必要なら何度でも聞き直せます。</p>
      <div class="skill-actions"><button class="learned-button" id="play-listening">🔊　会話を再生</button><button class="secondary-action" id="toggle-listening-script">スクリプトを表示</button></div>
      <p class="answer-example" id="listening-script" hidden>${item.script}</p>
    </article>
    <section class="quiz-box"><h2>聞き取れたかな？</h2><p class="quiz-prompt">${item.prompt}</p>
      <div class="quiz-options">${item.options.map((option, index) => `<button class="quiz-option" data-listening-answer="${index}">${option}</button>`).join("")}</div>
      <div class="quiz-feedback" id="listening-feedback" aria-live="polite"></div>
    </section>
    <button class="lesson-next" id="listening-next" disabled>次の会話へ　→</button>`;
  document.getElementById("play-listening").addEventListener("click", () => speakEnglishText(item.script.replace(/[AB]: /g, ""), 0.78));
  document.getElementById("toggle-listening-script").addEventListener("click", event => {
    const script = document.getElementById("listening-script");
    script.hidden = !script.hidden;
    event.currentTarget.textContent = script.hidden ? "スクリプトを表示" : "スクリプトを隠す";
  });
  document.querySelectorAll("[data-listening-answer]").forEach(button => button.addEventListener("click", () => checkListeningAnswer(Number(button.dataset.listeningAnswer))));
  document.getElementById("listening-next").addEventListener("click", advanceListening);
}

function checkListeningAnswer(selected) {
  if (listeningAnswered) return;
  listeningAnswered = true;
  const item = listeningQuestions[activeListening];
  const correct = selected === item.answer;
  document.querySelectorAll("[data-listening-answer]").forEach((button, index) => {
    button.disabled = true;
    if (index === item.answer) button.classList.add("correct");
    else if (index === selected) button.classList.add("incorrect");
  });
  const feedback = document.getElementById("listening-feedback");
  feedback.textContent = `${correct ? "正解！ " : `正解は「${item.options[item.answer]}」です。`}${item.explanation}`;
  feedback.className = `quiz-feedback ${correct ? "good" : "bad"}`;
  document.getElementById("listening-next").textContent = activeListening === listeningQuestions.length - 1 ? "もう一度リスニング" : "次の会話へ　→";
  document.getElementById("listening-next").disabled = false;
}

function advanceListening() {
  if (activeListening === listeningQuestions.length - 1) completeSkill("listening");
  activeListening = (activeListening + 1) % listeningQuestions.length;
  listeningAnswered = false;
  renderListeningPractice();
}

function renderWritingPractice() {
  const isEmail = activeWriting === 0;
  const prompt = writingPrompts[activeWriting];
  const draftKey = isEmail ? "email" : "opinion";
  document.getElementById("skill-content").innerHTML = `
    ${skillHeading("ライティング", "課題に答えてから、語数とチェック項目を確認しましょう。")}
    <div class="card-controls writing-tabs">
      <button class="secondary-action" data-writing-mode="0" aria-pressed="${isEmail}">Eメール返信</button>
      <button class="secondary-action" data-writing-mode="1" aria-pressed="${!isEmail}">意見文</button>
    </div>
    <article class="skill-panel"><h2>${prompt.type}のお題</h2><p>${prompt.prompt}</p></article>
    <article class="skill-panel"><h2>あなたの英文</h2><textarea id="writing-answer" class="skill-textarea" placeholder="英語で書いてみましょう。" aria-label="英作文の回答"></textarea>
      <div class="word-count" id="writing-word-count"><span>語数: 0語</span><span>目安: ${prompt.min}〜${prompt.max}語</span></div>
      <p class="micro-copy">下書きはこの端末に保存されます。外部には送信しません。</p>
    </article>
    <article class="skill-panel"><h2>見直しチェック</h2><div class="self-check">${prompt.checks.map((check, index) => `<label><input type="checkbox" class="writing-check" data-check="${index}"><span>${check}</span></label>`).join("")}</div>
      <button class="secondary-action" id="show-writing-sample" style="margin-top:12px">解答例を見る</button><div id="writing-sample" class="answer-example" hidden>${prompt.sample}<small>${prompt.translation}</small></div>
    </article>
    <div class="skill-feedback" id="writing-feedback" aria-live="polite"></div>
    <button class="lesson-next" id="finish-writing">見直しを完了する</button>`;
  document.querySelectorAll("[data-writing-mode]").forEach(button => button.addEventListener("click", () => {
    saveWritingDraft();
    activeWriting = Number(button.dataset.writingMode);
    renderWritingPractice();
  }));
  const textarea = document.getElementById("writing-answer");
  textarea.value = progress.writingDrafts[draftKey];
  textarea.addEventListener("input", () => {
    updateWritingCount();
    saveWritingDraft();
  });
  updateWritingCount();
  document.getElementById("show-writing-sample").addEventListener("click", event => {
    const sample = document.getElementById("writing-sample");
    sample.hidden = !sample.hidden;
    event.currentTarget.textContent = sample.hidden ? "解答例を見る" : "解答例を隠す";
  });
  document.getElementById("finish-writing").addEventListener("click", () => {
    saveWritingDraft();
    const wordCount = textarea.value.trim() ? textarea.value.trim().split(/\s+/).length : 0;
    const checksComplete = [...document.querySelectorAll(".writing-check")].every(check => check.checked);
    const feedback = document.getElementById("writing-feedback");
    if (wordCount < prompt.min || wordCount > prompt.max) {
      feedback.textContent = `語数を${prompt.min}〜${prompt.max}語に整えてから、もう一度確認しましょう。`;
      textarea.focus();
      return;
    }
    if (!checksComplete) {
      feedback.textContent = "見直し項目を確認して、チェックを入れましょう。";
      return;
    }
    completeSkill("writing");
    feedback.textContent = "見直し完了！解答例と比べながら、さらに推敲してみましょう。";
  });
}

function updateWritingCount() {
  const textarea = document.getElementById("writing-answer");
  const count = textarea.value.trim() ? textarea.value.trim().split(/\s+/).length : 0;
  const prompt = writingPrompts[activeWriting];
  const withinRange = count >= prompt.min && count <= prompt.max;
  const counter = document.getElementById("writing-word-count");
  counter.className = `word-count ${withinRange ? "in-range" : "out-range"}`;
  counter.firstElementChild.textContent = `語数: ${count}語${withinRange ? " ✓" : ""}`;
}

function saveWritingDraft() {
  const textarea = document.getElementById("writing-answer");
  if (!textarea) return;
  progress.writingDrafts[activeWriting === 0 ? "email" : "opinion"] = textarea.value;
  saveProgress();
}

function renderSpeakingPractice() {
  const question = interviewQuestions[activeInterviewQuestion];
  const isReading = activeInterviewQuestion === 0;
  document.getElementById("skill-content").innerHTML = `
    ${skillHeading("面接スピーキング", `面接形式の練習　${activeInterviewQuestion + 1} / ${interviewQuestions.length}`)}
    <div class="level-banner"><span>🗣️</span><div><strong>${question.kind}</strong><small>声に出して答え、自分でチェックしましょう。</small></div></div>
    ${question.scene ? `<article class="skill-panel"><h2>絵の場面</h2><div class="scene-card">${question.scene}<div class="scene-art" role="img" aria-label="${question.scene}">${question.sceneArt}</div></div></article>` : ""}
    <article class="skill-panel"><h2>${isReading ? "この英文を音読しましょう" : "面接官の質問"}</h2><p class="skill-passage">${question.prompt}</p>
      ${!isReading ? `<button class="secondary-action" id="play-interview-question" style="margin-top:12px">🔊 質問を聞く</button>` : ""}
    </article>
    <article class="skill-panel"><h2>セルフチェック</h2><p>${question.check}</p>
      <button class="secondary-action" id="toggle-speaking-model" style="margin-top:12px">解答例・ポイントを見る</button>
      <div class="answer-example" id="speaking-model" hidden>${question.model}</div>
    </article>
    <button class="lesson-next" id="next-interview">${isReading ? "音読できた・次へ　→" : "回答できた・次へ　→"}</button>`;
  if (!isReading) document.getElementById("play-interview-question").addEventListener("click", () => speakEnglishText(question.prompt, 0.82));
  document.getElementById("toggle-speaking-model").addEventListener("click", event => {
    const model = document.getElementById("speaking-model");
    model.hidden = !model.hidden;
    event.currentTarget.textContent = model.hidden ? "解答例・ポイントを見る" : "解答例・ポイントを隠す";
  });
  document.getElementById("next-interview").addEventListener("click", advanceInterview);
}

function advanceInterview() {
  if (activeInterviewQuestion === interviewQuestions.length - 1) {
    completeSkill("speaking");
    window.alert("面接練習を完了しました。苦手な質問は、解答例を参考にもう一度声に出してみましょう。");
    activeInterviewQuestion = 0;
  } else {
    activeInterviewQuestion += 1;
  }
  renderSpeakingPractice();
}

function renderSkillPractice() {
  if (activePracticeMode === "reading") renderReadingPractice();
  else if (activePracticeMode === "listening") renderListeningPractice();
  else if (activePracticeMode === "writing") renderWritingPractice();
  else if (activePracticeMode === "speaking") renderSpeakingPractice();
}

function completeSkill(skill) {
  if (!progress.completedSkills.includes(skill)) {
    progress.completedSkills.push(skill);
    recordStudy();
    renderPracticeProgress();
  }
}

function renderProgress() {
  const count = progress.completed.length;
  const learned = progress.learned.length;
  document.getElementById("streak-count").textContent = progress.streak;
  document.getElementById("home-completed").textContent = count;
  document.getElementById("home-words").textContent = learned;
  document.getElementById("home-days").textContent = progress.streak;
  document.getElementById("home-progress-label").textContent = `${count} / ${lessons.length}`;
  document.getElementById("home-progress-fill").style.width = `${count / lessons.length * 100}%`;
  const homeProgress = document.querySelector(".home-progress-track");
  homeProgress.setAttribute("aria-valuemax", String(lessons.length));
  homeProgress.setAttribute("aria-valuenow", String(count));
  document.getElementById("record-lessons").textContent = count;
  document.getElementById("record-words").textContent = learned;
  document.getElementById("record-streak").textContent = `${progress.streak}日`;
  document.getElementById("progress-encouragement").textContent = count === lessons.length ? "全レッスン達成！すばらしい！" : count > 0 ? "いい調子！このまま続けよう。" : "今日から始めましょう！";
  document.getElementById("progress-lessons").innerHTML = lessons.map((lesson, index) =>
    `<div class="record-lesson"><span>${progress.completed.includes(index) ? "✓" : "○"}</span><span>${lesson.title}</span><small>${progress.completed.includes(index) ? "完了" : "これから"}</small></div>`
  ).join("");
}

function renderAll() {
  renderLessons();
  renderWord();
  renderIdiom();
  renderPracticeProgress();
  renderProgress();
  const nextLesson = lessons.findIndex((_, index) => !progress.completed.includes(index));
  const index = nextLesson === -1 ? 0 : nextLesson;
  document.getElementById("daily-number").textContent = String(index + 1).padStart(2, "0");
  document.getElementById("daily-title").textContent = `Lesson ${index + 1}　${lessons[index].title}`;
  document.getElementById("daily-subtitle").textContent = nextLesson === -1 ? "もう一度復習してみましょう" : lessons[index].subtitle;
}

document.querySelectorAll(".nav-item").forEach(item => item.addEventListener("click", () => showView(item.dataset.view)));
document.querySelectorAll("[data-go]").forEach(button => button.addEventListener("click", () => showView(button.dataset.go)));
document.querySelectorAll("[data-back]").forEach(button => button.addEventListener("click", () => showView(button.dataset.back)));
document.getElementById("continue-learning").addEventListener("click", () => {
  const index = lessons.findIndex((_, lessonIndex) => !progress.completed.includes(lessonIndex));
  openLesson(index === -1 ? 0 : index);
});
document.getElementById("flashcard").addEventListener("click", () => {
  document.getElementById("card-hint").textContent = "意味を声に出してみよう！";
});
document.getElementById("previous-word").addEventListener("click", () => { currentWord = (currentWord - 1 + words.length) % words.length; renderWord(); });
document.getElementById("next-word").addEventListener("click", () => { currentWord = (currentWord + 1) % words.length; renderWord(); });
document.getElementById("mark-learned").addEventListener("click", () => {
  if (!progress.learned.includes(currentWord)) progress.learned.push(currentWord);
  recordStudy();
  renderWord();
});
document.getElementById("idiom-card").addEventListener("click", () => {
  idiomRevealed = !idiomRevealed;
  document.getElementById("idiom-meaning").hidden = !idiomRevealed;
  document.getElementById("idiom-example").hidden = !idiomRevealed;
  document.getElementById("idiom-hint").textContent = idiomRevealed ? "例文を声に出してみよう！" : "タップして意味を確認";
  document.getElementById("idiom-card").setAttribute("aria-expanded", String(idiomRevealed));
});
document.getElementById("previous-idiom").addEventListener("click", () => {
  currentIdiom = (currentIdiom - 1 + idioms.length) % idioms.length;
  renderIdiom();
});
document.getElementById("next-idiom").addEventListener("click", () => {
  currentIdiom = (currentIdiom + 1) % idioms.length;
  renderIdiom();
});
document.getElementById("mark-idiom-learned").addEventListener("click", () => {
  if (!progress.idiomsLearned.includes(currentIdiom)) progress.idiomsLearned.push(currentIdiom);
  recordStudy();
  renderIdiom();
});
document.querySelectorAll("[data-practice]").forEach(button => button.addEventListener("click", () => openPracticeMode(button.dataset.practice)));
let availableVoices = [];

function getEnglishVoices() {
  availableVoices = window.speechSynthesis.getVoices();
  return availableVoices.filter(voice => /^en[-_]/i.test(voice.lang));
}

function getPreferredEnglishVoice() {
  const englishVoices = getEnglishVoices();

  const scoreVoice = (voice) => {
    const name = `${voice.name} ${voice.voiceURI}`.toLowerCase();
    const lang = voice.lang.toLowerCase();
    let score = lang === "en-us" ? 100 : /^en-gb/i.test(lang) ? 95 : 80;

    if (/(natural|neural|aria|ava|jenny|samantha|daniel|google us english|microsoft)/i.test(name)) score += 60;
    if (/siri|premium|enhanced/i.test(name)) score += 50;
    if (/google|chrome|espeak|compact|robot/i.test(name)) score -= 30;
    if (voice.localService) score += 15;
    return score;
  };

  return englishVoices.sort((a, b) => scoreVoice(b) - scoreVoice(a))[0] || null;
}

function speakEnglishText(text, rate) {
  if (!("speechSynthesis" in window)) {
    window.alert("このブラウザーでは音声読み上げに対応していません。スクリプトを表示して練習してください。");
    return false;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = rate;
  utterance.pitch = 1.02;
  utterance.volume = 1;
  const preferredVoice = getPreferredEnglishVoice();
  if (preferredVoice) utterance.voice = preferredVoice;
  window.speechSynthesis.speak(utterance);
  return true;
}

window.speechSynthesis?.addEventListener?.("voiceschanged", getEnglishVoices);
getEnglishVoices();

document.getElementById("speak-word").addEventListener("click", () => {
  speakEnglishText(words[currentWord].word, 0.82);
});

renderAll();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(error => {
      console.error("オフライン利用の設定に失敗しました。", error);
    });
  });
}

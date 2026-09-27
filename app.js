/* ------------------------------------------------------------------
 * English Reading Coach — 8ステップで「英語の語順のまま」読む
 *
 * 本文は次の記法で書いています。
 *   " / "      … チャンク（意味のかたまり）の区切り
 *   {いつ}     … チャンクの役割ラベル（誰が→どうした→何を→どこで→いつ）
 *   [S ...]    … 主語（Subject）
 *   [V ...]    … 動詞（Verb）
 * ------------------------------------------------------------------ */

const STEPS = [
  {
    short: "予想",
    title: "読む前に予想する",
    lead: "タイトル・挿絵・前回の内容から「誰が、何について話しそうか」を予想します。背景知識があるだけで理解度は大きく変わります。"
  },
  {
    short: "目的読み",
    title: "目的を持って1回目を読む",
    lead: "先に問いを見てから読みます（スキミング）。細かいところは気にしなくてOK。全体の概要をつかみましょう。"
  },
  {
    short: "チャンク",
    title: "意味のかたまり（チャンク）で区切る",
    lead: "単語のすき間をタップしてスラッシュ（/）を入れ、前から順に意味をとります。「誰が→どうした→何を→どこで→いつ」の流れを体に染み込ませるイメージです。",
    important: true
  },
  {
    short: "主語と動詞",
    title: "主語と動詞を必ず押さえる",
    lead: "長い文でも「誰が・どうする」を最初に見つけます。ここが分かれば文の骨格が見えます。"
  },
  {
    short: "代名詞・つなぎ言葉",
    title: "代名詞とつなぎ言葉に注目する",
    lead: "it, they, this が何を指すか、but, so, because で話がどう展開するかを確認すると、文と文のつながりが分かります。"
  },
  {
    short: "単語の推測",
    title: "知らない単語は文脈から推測する",
    lead: "すぐ辞書や日本語訳に頼らず、前後から意味を想像します。推測する力が、初見の英文に強くなる力です。"
  },
  {
    short: "音読",
    title: "音読で定着させる",
    lead: "Listen & Repeat → Chorus Reading → Buddy Reading → Read & Look up → Shadowing と段階を上げると、チャンク感覚と語順の感覚が自然に身につきます。",
    important: true
  },
  {
    short: "Retelling",
    title: "Retellingで理解を確かめる",
    lead: "キーワードだけを見て、自分の言葉で内容を話します。本当に理解しているかが一番はっきり分かる活動です。"
  }
];

const READ_STAGES = [
  {
    key: "repeat",
    name: "Listen & Repeat",
    desc: "お手本をチャンクごとに聞き、すぐにまねして言います。「🗣 あなたの番」の間に声に出しましょう。"
  },
  {
    key: "chorus",
    name: "Chorus Reading",
    desc: "お手本と声をそろえて、一緒に読みます。光っているチャンクを追いかけましょう。"
  },
  {
    key: "buddy",
    name: "Buddy Reading",
    desc: "ペアで1チャンクずつ交代で読みます。アプリがパートナー役です。「役割を交代」で担当チャンクを入れかえられます。"
  },
  {
    key: "lookup",
    name: "Read & Look up",
    desc: "チャンクを黙読 → 顔を上げて（文字を見ないで）言います。チャンクが短い意味のまとまりだから覚えられます。"
  },
  {
    key: "shadow",
    name: "Shadowing",
    desc: "文字をかくして、お手本の少し後ろを影のように追いかけて言います。語順のまま意味をとる総仕上げです。"
  }
];

const ROLE_FLOW = ["誰が", "どうした", "何を", "どこで", "いつ"];

/* ------------------------------------------------------------------
 * レッスンデータ
 * ------------------------------------------------------------------ */

const gradeOneTopics = [
  ["A New Friend at School", "Emma", "Ren", "pencil case", "library", "cats and music", "🏫"],
  ["The Blue Notebook", "Yuki", "Mia", "blue notebook", "art room", "drawings and colors", "📓"],
  ["A Small Garden", "Sota", "Leo", "tomato plant", "school garden", "plants and sunny days", "🍅"],
  ["The Lost Ticket", "Hana", "Ken", "train ticket", "station office", "weekend plans", "🎫"],
  ["Music After Class", "Aoi", "Sara", "flute", "music room", "favorite songs", "🎵"],
  ["The Soccer Ball", "Taku", "Ben", "soccer ball", "playground", "teams and practice", "⚽"],
  ["A Rainy Morning", "Mei", "Lina", "yellow umbrella", "classroom", "rain and books", "☔"],
  ["The Photo Contest", "Riku", "Noah", "camera", "park", "birds and photos", "📷"],
  ["A Letter from Canada", "Nana", "Olivia", "letter", "English room", "school life", "✉️"],
  ["The Cookie Box", "Daichi", "Tom", "cookie box", "home economics room", "recipes", "🍪"],
  ["The Red Cap", "Mika", "Ella", "red cap", "gym", "sports day", "🧢"],
  ["The Library Card", "Kaito", "Sam", "library card", "city library", "mystery books", "📚"],
  ["A Clean Beach", "Rin", "Jack", "blue bag", "beach", "sea animals", "🏖️"],
  ["The Robot Kit", "Haruto", "Alex", "robot kit", "science room", "machines", "🤖"],
  ["A Busy Morning", "Yuna", "Sophie", "bus pass", "bus stop", "morning routines", "🚌"],
  ["The Green Poster", "Sho", "Mike", "green poster", "hallway", "school events", "🖼️"],
  ["The Birthday Song", "Aya", "Kate", "small guitar", "music hall", "birthday parties", "🎸"],
  ["A Map for Visitors", "Ren", "Chris", "town map", "community center", "favorite places", "🗺️"],
  ["The Snowy Path", "Nao", "Emily", "warm scarf", "school gate", "winter days", "❄️"],
  ["The Science Fair", "Mina", "Grace", "glass bottle", "science fair", "experiments", "🧪"]
];

const gradeTwoTopics = [
  ["The Lunch Box Project", "reduce food waste", "leftover food", "eat everything", "make smaller portions", "food", "waste", "🍱"],
  ["The Morning Reading Plan", "read more English books", "our reading time", "finish a book quickly", "choose short books first", "books", "reading", "📖"],
  ["The Bike Safety Map", "make roads safer", "dangerous corners", "stop riding bikes", "mark safe routes", "roads", "safety", "🚲"],
  ["The Water Bottle Campaign", "use fewer plastic bottles", "plastic trash", "stop bringing drinks", "use water stations", "plastic", "water", "🚰"],
  ["The Kind Words Board", "make the class friendlier", "unkind words", "speak in front of everyone", "write short thank-you notes", "words", "class", "💬"],
  ["The School Light Check", "save electricity", "empty classrooms", "study in the dark", "turn off unused lights", "electricity", "lights", "💡"],
  ["The Local Shop Interview", "learn about the town", "old shops", "copy information online", "ask shop owners questions", "town", "shops", "🏪"],
  ["The Park Clean-up Plan", "keep the park clean", "trash near benches", "stay out of the park", "put signs near bins", "park", "trash", "🌳"],
  ["The Breakfast Survey", "help students eat better", "skipped breakfasts", "eat the same food", "share easy breakfast ideas", "breakfast", "health", "🍞"],
  ["The Noise Level Challenge", "make lunch time calmer", "loud voices", "stop talking", "use a quiet music signal", "noise", "lunch", "🔇"],
  ["The Animal Shelter Visit", "support shelter animals", "the shelter's supplies", "bring pets to school", "collect towels and food", "animals", "shelter", "🐶"],
  ["The Library Display", "help students find books", "unused shelves", "read only new books", "make theme corners", "books", "library", "📚"],
  ["The Weather Report Team", "prepare for sudden rain", "wet uniforms", "stay inside all day", "share morning weather reports", "weather", "rain", "🌦️"],
  ["The Recycling Station", "sort trash better", "mixed cans and paper", "take all trash home", "use color labels", "recycling", "trash", "♻️"],
  ["The Welcome Video", "help new students", "their many questions", "read a long rule book", "make a short school tour video", "students", "video", "🎥"],
  ["The Flower Path", "make the entrance brighter", "empty flower beds", "buy expensive decorations", "plant easy flowers", "flowers", "entrance", "🌷"],
  ["The Sports Helper System", "include beginners", "new players", "practice alone", "pair beginners with helpers", "sports", "beginners", "🏅"],
  ["The Lost-and-Found Shelf", "return lost items faster", "many unnamed items", "write names on everything", "make photo cards", "items", "photos", "🔍"],
  ["The Local History Walk", "understand the town", "unknown old buildings", "memorize dates only", "walk with community guides", "history", "town", "🏛️"],
  ["The Class Podcast", "practice speaking English", "shy speakers", "give long speeches", "make short pair episodes", "English", "speaking", "🎙️"]
];

const gradeThreeTopics = [
  ["Learning from Empty Spaces", "empty spaces in a painting", "silence in a conversation", "bright colors", "answer before we understand", "thoughtful words", "🖼️"],
  ["The Strength of Slow Practice", "slow practice in music", "careful study", "fast performances", "rush before we understand", "stronger skills", "🎹"],
  ["Windows in a City", "windows in old buildings", "different opinions", "new walls", "judge before we listen", "wider views", "🪟"],
  ["The Value of Small Pauses", "pauses in a song", "quiet moments in discussion", "loud sounds", "speak before we think", "better ideas", "⏸️"],
  ["Roots Under the Tree", "roots under a tree", "hidden effort", "green leaves", "praise before we notice effort", "deeper respect", "🌳"],
  ["Bridges Between Ideas", "bridges over a river", "links between cultures", "wide roads", "decide before we compare", "richer understanding", "🌉"],
  ["The Shape of Questions", "a key for a door", "good questions", "quick answers", "reply before we ask why", "clearer thinking", "🔑"],
  ["Learning from Shadows", "shadows in a photo", "mistakes in learning", "bright lights", "hide before we review", "honest growth", "🌗"],
  ["The Map and the Walk", "a map for a trip", "plans for the future", "short roads", "follow before we choose", "better decisions", "🗺️"],
  ["The Space Between Notes", "spaces between notes", "listening in teamwork", "popular songs", "interrupt before we hear", "shared ideas", "🎼"],
  ["Old Tools, New Hands", "old tools in a workshop", "traditional knowledge", "new machines", "replace before we understand", "creative solutions", "🔨"],
  ["The Quiet Page", "blank space on a page", "time before writing", "beautiful letters", "write before we think", "clearer messages", "📄"],
  ["The River's Curve", "curves in a river", "changes in life", "straight lines", "fear before we try", "flexible minds", "🏞️"],
  ["The Garden Path", "paths in a garden", "choices in learning", "tall flowers", "copy before we choose", "personal goals", "🌿"],
  ["The Weight of One Word", "one word in a poem", "careful comments", "long sentences", "post before we consider", "kind communication", "✒️"],
  ["The Quiet Museum", "space around one artwork", "attention in daily life", "crowded rooms", "move on before we notice", "deeper observation", "🏛️"],
  ["The Compass and the Star", "a compass on a journey", "values in hard choices", "travel bags", "act before we reflect", "steadier choices", "🧭"],
  ["The Sound of Waiting", "waiting before a race", "preparation before action", "cheering voices", "start before we are ready", "calmer action", "🏃"],
  ["The Color of Memory", "faded colors in photos", "memories of people", "new cameras", "forget before we ask", "warmer connections", "📸"],
  ["The Door Left Open", "an open door", "chances to learn", "locked rooms", "refuse before we try", "new possibilities", "🚪"]
];

function cap(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function buildGradeOneLesson(topic) {
  const [title, p, f, item, place, talk, emoji] = topic;
  return {
    level: "中1 基礎",
    title,
    emoji,
    skimSeconds: 60,
    paragraphs: [
      [
        `{いつ}On the first day, / {誰が・どうだった}[S ${p}] [V was] new / {どこで}at school.`,
        `{誰が・どう感じた}[S ${p}] [V felt] nervous / {なぜ}because ${p} did not know / {だれを}many students.`,
        `{いつ}During lunch, / {誰が・どうした}[S ${p}] [V sat] / {どこに}near the window / {そして・どうした}and looked at / {何を}a ${item}.`
      ],
      [
        `{誰が}[S A student] / {どんな}[S named ${f}] / {どうした}[V came] / {どこへ}to the table.`,
        `{誰が・言った}[S ${f}] [V said], / {好きだ}"I like / {何が}your ${item}. / {見てもいい？}Can I see it?"`,
        `{誰が・話した}[S They] [V talked] / {何について}about ${talk} / {どのくらい}for a long time.`
      ],
      [
        `{いつ}After school, / {誰が・見せた・誰に}[S ${f}] [V showed] ${p} / {何を}the way / {どこへの}to the ${place}.`,
        `{誰が・どう感じた}[S ${p}] [V felt] happy / {なぜ}because there was someone / {どんな人}to talk with.`,
        `{何が}[S The new school] / {どうだった}[V did not feel] / {どれくらい}so big / {もう〜ない}anymore.`
      ]
    ],
    predict: [
      { q: "誰が出てきそう？", options: ["学校に通う中学生", "有名な料理人", "動物園の動物"], actual: 0 },
      { q: "何についての話になりそう？", options: [`${item} をきっかけに、新しい友だちができる話`, `${place} で大事件が起きる話`, "家族で海外旅行をする話"], actual: 0 }
    ],
    skim: [
      { q: "Who is new at school?", options: [p, f, "the teacher"], answer: 0 },
      { q: "Where do they meet?", options: ["at the lunch table", "at the station", "at a hospital"], answer: 0 },
      { q: `How does ${p} feel at the end?`, options: ["happy", "angry", "sleepy"], answer: 0 }
    ],
    slashTargets: [2, 7],
    svTargets: [3, 6, 8],
    links: [
      {
        type: "pronoun", sentence: 4, target: "it",
        q: "it は何を指している？",
        options: [`${p} の ${item}`, `the ${place}`, `${f} の昼ごはん`], answer: 0,
        explain: `直前の your ${item} を指しています。代名詞は、少し前に戻って名詞を探します。`
      },
      {
        type: "pronoun", sentence: 5, target: "They",
        q: "They は誰と誰？",
        options: [`${p} と ${f}`, "クラスの生徒全員", "先生たち"], answer: 0,
        explain: `前の文で話していた ${p} と ${f} の2人です。`
      },
      {
        type: "connector", sentence: 1, target: "because",
        q: "because の後ろには何が書かれている？",
        options: ["nervous だった理由", "nervous の反対の気持ち", "次の日に起きたこと"], answer: 0,
        explain: "because は「なぜなら」。後ろに理由が来ます。"
      },
      {
        type: "connector", sentence: 2, target: "and",
        q: "and looked at の and は何をつないでいる？",
        options: ["sat（座った）と looked at（見た）の2つの動作", "window と lunch", "2人の人物"], answer: 0,
        explain: "and の後ろに動詞が来ているので、同じ人の動作が続いています。"
      }
    ],
    guess: [
      {
        sentence: 1, word: "nervous",
        options: ["緊張して・不安で", "うれしくて", "眠くて"], answer: 0,
        hint: "because の後ろ → 知っている生徒が少なかった。初日にそんなとき、どんな気持ち？"
      },
      {
        sentence: 3, word: "named",
        options: ["〜という名前の", "〜を呼んだ", "〜を忘れた"], answer: 0,
        hint: `A student named ${f} → 「生徒」のすぐ後ろに人の名前が続いています。`
      }
    ],
    retell: {
      keywords: ["first day", "nervous", "lunch", item, f, "talked", "after school", place, "happy"],
      model: `${p} was new at school and felt nervous. During lunch, ${f} liked ${p}'s ${item}, and they talked for a long time. After school, ${f} showed ${p} the way to the ${place}. ${p} felt happy.`
    }
  };
}

function buildGradeTwoLesson(topic) {
  const [title, goal, checked, rejected, action, key1, key2, emoji] = topic;
  return {
    level: "中2 標準",
    title,
    emoji,
    skimSeconds: 75,
    paragraphs: [
      [
        `{いつ}Last month, / {誰が・始めた・何を}[S our class] [V started] a project / {何のために}to ${goal}.`,
        `{まず}First, / {誰が・調べた}[S we] [V checked] / {何を}${checked} / {どのくらい}for one week.`,
        `{何が・どうだった}[S The number] [V was] larger / {何より}than we expected, / {だから・分かった}so we knew / {何を}that our class needed / {何が}a better plan.`
      ],
      [
        `{しかし}However, / {誰が・選ばなかった}[S we] [V did not choose] / {何を}the easiest rule.`,
        `{誰が・言わなかった・誰に}[S We] [V did not simply tell] everyone / {何をするように}to ${rejected}.`,
        `{誰が・持っていた・何を}[S Some students] [V had] different needs, / {そして・何が}and a strict rule / {どうなる}would not help them.`,
        `{そのかわり}Instead, / {誰が・決めた}[S we] [V decided] / {何をすることに}to ${action}.`
      ],
      [
        `{いつ}Two weeks later, / {何が・なった}[S the situation] [V became] / {どう}much better.`,
        `{誰が・言った}[S Many students] [V said] / {何を}they thought / {いつ}before acting.`,
        `{何が・教えた・誰に}[S The project] [V taught] us / {何を}that a small choice / {どうなる}can make a big difference / {いつ}when many people make it together.`
      ]
    ],
    predict: [
      { q: "誰が書いていそう？", options: ["クラスの生徒（私たち）", "ニュースのアナウンサー", "物語の王様"], actual: 0 },
      { q: "何についての話になりそう？", options: [`クラスで「${key1}」に関する問題を解決しようとする話`, "有名なスポーツ選手の一生", "昔から伝わる伝説"], actual: 0 }
    ],
    skim: [
      { q: "Who started the project?", options: ["our class", "the principal", "a shop owner"], answer: 0 },
      { q: "Did the class choose the easiest rule?", options: ["No, they didn't.", "Yes, they did.", "The text doesn't say."], answer: 0 },
      { q: "What happened two weeks later?", options: ["Things became much better.", "Things became worse.", "Nothing changed."], answer: 0 }
    ],
    slashTargets: [2, 9],
    svTargets: [2, 5, 9],
    links: [
      {
        type: "connector", sentence: 2, target: "so",
        q: "so の後ろには何が書かれている？",
        options: ["数が予想より多かった結果、分かったこと", "数が多かった理由", "前の文と反対の内容"], answer: 0,
        explain: "so は「だから」。前が原因、後ろが結果です。"
      },
      {
        type: "connector", sentence: 3, target: "However",
        q: "However はどんな流れを作っている？",
        options: ["「よい計画が必要」→ でも、いちばん簡単なルールは選ばなかった", "前の内容と同じ例を足している", "プロジェクトが失敗したことを示す"], answer: 0,
        explain: "However は逆接（しかし）。予想される流れとちがう方向に話が進みます。"
      },
      {
        type: "pronoun", sentence: 5, target: "them",
        q: "them は誰を指している？",
        options: ["some students（事情がちがう生徒たち）", "the easiest rule", "the teachers"], answer: 0,
        explain: "同じ文の前半にある Some students を指しています。"
      },
      {
        type: "connector", sentence: 6, target: "Instead",
        q: "Instead のあとには何が来る？",
        options: ["厳しいルールの代わりに選んだ方法", "ルールを選ばなかった理由", "2週間後の結果"], answer: 0,
        explain: "Instead は「その代わりに」。前で否定したものの代わりが後ろに来ます。"
      },
      {
        type: "pronoun", sentence: 8, target: "they",
        q: "they は誰を指している？",
        options: ["many students", "the teachers", "our parents"], answer: 0,
        explain: "直前の Many students を指しています。"
      }
    ],
    guess: [
      {
        sentence: 5, word: "strict",
        options: ["厳しい", "やさしい", "新しい"], answer: 0,
        hint: "前の文で「全員に〜するように言うだけ」はしなかった、とあります。みんなに同じことを強いるルールは…？"
      },
      {
        sentence: 7, word: "situation",
        options: ["状況・ようす", "駅", "問題用紙"], answer: 0,
        hint: "Two weeks later（2週間後）に much better（ずっとよく）なったもの。プロジェクトで変えたかったのは？"
      }
    ],
    retell: {
      keywords: ["last month", "project", key1, key2, "checked", "however", "instead", "better", "small choice"],
      model: `Last month, our class started a project to ${goal}. First, we checked ${checked}. We didn't choose a strict rule because some students had different needs. Instead, we decided to ${action}. Two weeks later, the situation became much better.`
    }
  };
}

function buildGradeThreeLesson(topic) {
  const [title, image, idea, noticed, problem, result, emoji] = topic;
  const beforeAt = problem.indexOf(" before ");
  const problemVerb = problem.slice(0, beforeAt);
  const problemWhen = problem.slice(beforeAt + 1);
  return {
    level: "中3 入試準備",
    title,
    emoji,
    skimSeconds: 90,
    paragraphs: [
      [
        `{〜するとき}When people think / {何について}about ${image}, / {誰が・気づく}[S they] often [V notice] / {何に}${noticed} / {最初に}first.`,
        `{それは簡単だ}[S It] [V is] easy / {〜を見ることは}to see / {何を}what is bright, loud, or close to us.`,
        `{しかし}But / {何が}[S the parts] / {どんな}we do not notice at first / {導ける}[V can also guide] / {何を}our understanding.`
      ],
      [
        `{何が・意味しない}[S These hidden parts] [V do not mean] / {何を}that nothing is happening.`,
        `{何が・与える}[S They] [V give] us time / {何のための}to look again / {そして}and find / {何を}what is important.`,
        `{同じように}In the same way, / {何が}[S ${idea}] / {助けられる・誰を}[V can help] us / {ゆっくりする}slow down, / {よく聞く}listen carefully, / {そして選ぶ}and choose / {何を}better words or actions.`
      ],
      [
        `{今日}Today, / {何が・動く}[S many messages and decisions] [V move] / {どのように}quickly.`,
        `{理由}Because of this speed, / {誰が・〜してしまう}[S we] sometimes [V ${problemVerb}] / {いつ}${problemWhen}.`,
        `{何が}[S ${cap(image)} and ${idea}] / {思い出させる・誰に}[V remind] us / {何を}that thinking takes time.`,
        `{もし〜なら}If we accept that time, / {誰が・作れる}[S we] [V can make] / {何を}${result}.`
      ]
    ],
    predict: [
      { q: "どんな人が書いていそう？", options: ["自分の考えを伝える筆者", "物語の主人公の子ども", "料理番組の司会者"], actual: 0 },
      { q: "何についての文章になりそう？", options: [`「${image}」を例にして、ものの見方・考え方を語る文章`, "新しい商品の宣伝", "スポーツの試合結果"], actual: 0 }
    ],
    skim: [
      { q: "What example does the writer use first?", options: [image, "shopping on the Internet", "a soccer game"], answer: 0 },
      { q: "What does the writer say about thinking?", options: ["It takes time.", "It should always be fast.", "It is not important."], answer: 0 },
      { q: "What is the text?", options: ["the writer's opinion", "a diary about a trip", "a news report about a fire"], answer: 0 }
    ],
    slashTargets: [2, 5],
    svTargets: [2, 5, 8],
    links: [
      {
        type: "pronoun", sentence: 0, target: "they",
        q: "they は何を指している？",
        options: ["people（人々）", noticed, image], answer: 0,
        explain: "同じ文の前半の people を指しています。"
      },
      {
        type: "connector", sentence: 2, target: "But",
        q: "But でどんな流れになる？",
        options: ["目立つものは見やすい → でも、気づかない部分も理解の手がかりになる", "前の文の例をもう1つ足している", "話題がまったく別のことに変わる"], answer: 0,
        explain: "But は逆接。筆者の言いたいことは But の後ろに来ることが多いです。"
      },
      {
        type: "pronoun", sentence: 4, target: "They",
        q: "They は何を指している？",
        options: ["these hidden parts（見えにくい部分）", "people", "messages and decisions"], answer: 0,
        explain: "前の文の主語 These hidden parts を受けています。"
      },
      {
        type: "connector", sentence: 5, target: "In the same way",
        q: "In the same way は何をしている？",
        options: [`${image} の話と同じように、${idea} にも当てはまると説明している`, "前の内容を否定している", "時間の順番を表している"], answer: 0,
        explain: "In the same way は「同じように」。具体例（たとえ）と、筆者の考えを重ねています。"
      },
      {
        type: "pronoun", sentence: 7, target: "this speed",
        q: "this speed は何のスピード？",
        options: ["メッセージや決定がすばやく動くこと", "人が走る速さ", "音楽のテンポ"], answer: 0,
        explain: "this は直前の文の内容（many messages and decisions move quickly）を指しています。"
      }
    ],
    guess: [
      {
        sentence: 2, word: "guide",
        options: ["導く・手がかりになる", "こわす", "かくす"], answer: 0,
        hint: "But の後ろ。「気づかない部分も、私たちの理解を ___ できる」。筆者は見えにくい部分をよいものとして話しています。"
      },
      {
        sentence: 9, word: "accept",
        options: ["受け入れる", "こばむ", "忘れる"], answer: 0,
        hint: "前の文は thinking takes time（考えるには時間がかかる）。その時間を ___ すれば、よいものが作れる。"
      }
    ],
    retell: {
      keywords: [image, "notice", "hidden parts", "in the same way", idea, "quickly", "thinking takes time", result],
      model: `People often notice ${noticed} first when they think about ${image}. But hidden parts give us time to look again. In the same way, ${idea} can help us slow down and listen. Today, things move quickly, but thinking takes time. If we accept that time, we can make ${result}.`
    }
  };
}

/* ------------------------------------------------------------------
 * 本文の解析
 * ------------------------------------------------------------------ */

function parseSentence(source) {
  const words = [];
  const chunks = source.split(" / ").map((raw) => {
    let text = raw.trim();
    let role = "";
    const roleMatch = text.match(/^\{([^}]*)\}\s*/);
    if (roleMatch) {
      role = roleMatch[1];
      text = text.slice(roleMatch[0].length);
    }
    const start = words.length;
    const re = /\[(S|V) ([^\]]+)\]|(\S+)/g;
    let m;
    while ((m = re.exec(text))) {
      if (m[1]) {
        m[2].split(/\s+/).forEach((w) => words.push({ text: w, tag: m[1] }));
      } else if (/^[,.!?;:"]+$/.test(m[3]) && words.length > start) {
        words[words.length - 1].text += m[3];
      } else {
        words.push({ text: m[3], tag: "" });
      }
    }
    return { role, start, end: words.length - 1 };
  });
  chunks.forEach((chunk) => {
    chunk.text = words.slice(chunk.start, chunk.end + 1).map((w) => w.text).join(" ");
  });
  return {
    words,
    chunks,
    text: words.map((w) => w.text).join(" "),
    cuts: new Set(chunks.slice(0, -1).map((c) => c.end))
  };
}

function prepareLesson(lesson) {
  const sentences = [];
  const paragraphs = lesson.paragraphs.map((para) =>
    para.map((src) => {
      sentences.push(parseSentence(src));
      return sentences.length - 1;
    })
  );
  return { ...lesson, sentences, paragraphs };
}

const lessons = {
  1: gradeOneTopics.map(buildGradeOneLesson).map(prepareLesson),
  2: gradeTwoTopics.map(buildGradeTwoLesson).map(prepareLesson),
  3: gradeThreeTopics.map(buildGradeThreeLesson).map(prepareLesson)
};

/* ------------------------------------------------------------------
 * 状態と保存
 * ------------------------------------------------------------------ */

const STORAGE_KEY = "english-reading-coach-v2";

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    /* 保存できない環境でもそのまま使えるようにする */
  }
}

const progress = loadProgress();

function freshWork() {
  return {
    predict: [null, null],
    predictDone: false,
    skim: { answers: [], started: false, checked: false, remaining: 0 },
    chunk: { cuts: {}, checked: false },
    sv: { marks: {}, mode: "S", checked: false },
    links: { answers: [], checked: false },
    guess: { answers: [], hints: [], checked: false },
    read: { stage: 0, rate: 0.85, swap: false, hideText: false, lookK: 0, lookHidden: false, doneStages: [] },
    retell: { text: "", checked: false, self: [] },
    results: {}
  };
}

const state = {
  grade: 1,
  lessonIndex: 0,
  step: 0,
  work: freshWork()
};

function lessonKey() {
  return `${state.grade}-${state.lessonIndex}`;
}

function doneSteps(key = lessonKey()) {
  return progress[key] || Array(STEPS.length).fill(false);
}

function markDone(stepIndex) {
  const done = doneSteps().slice();
  done[stepIndex] = true;
  progress[lessonKey()] = done;
  saveProgress();
}

function currentLesson() {
  return lessons[state.grade][state.lessonIndex];
}

/* ------------------------------------------------------------------
 * DOMユーティリティ
 * ------------------------------------------------------------------ */

function h(tag, props, ...children) {
  const el = document.createElement(tag);
  Object.entries(props || {}).forEach(([key, value]) => {
    if (value == null || value === false) return;
    if (key === "class") el.className = value;
    else if (key === "html") el.innerHTML = value;
    else if (key.startsWith("on")) el.addEventListener(key.slice(2), value);
    else el.setAttribute(key, value === true ? "" : value);
  });
  children.flat(Infinity).forEach((child) => {
    if (child == null || child === false) return;
    el.append(child instanceof Node ? child : document.createTextNode(String(child)));
  });
  return el;
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function markFirst(html, target, className) {
  const re = new RegExp(`\\b${escapeRegExp(escapeHtml(target))}\\b`);
  return html.replace(re, (m) => `<mark class="${className}">${m}</mark>`);
}

const els = {
  gradeTabs: document.querySelector("#gradeTabs"),
  lessonList: document.querySelector("#lessonList"),
  lessonLevel: document.querySelector("#lessonLevel"),
  lessonTitle: document.querySelector("#lessonTitle"),
  stepScore: document.querySelector("#stepScore"),
  stepper: document.querySelector("#stepper"),
  readerKicker: document.querySelector("#readerKicker"),
  readerHeading: document.querySelector("#readerHeading"),
  passage: document.querySelector("#passage"),
  coach: document.querySelector("#coach"),
  guideButton: document.querySelector("#guideButton"),
  guideDialog: document.querySelector("#guideDialog"),
  guideClose: document.querySelector("#guideClose"),
  guideList: document.querySelector("#guideList")
};

/* ------------------------------------------------------------------
 * 音声（Web Speech API）
 * ------------------------------------------------------------------ */

const speech = {
  supported: typeof window !== "undefined" && "speechSynthesis" in window,
  voice: null
};

function pickVoice() {
  if (!speech.supported) return;
  const voices = window.speechSynthesis.getVoices();
  speech.voice =
    voices.find((v) => /en[-_]US/i.test(v.lang)) ||
    voices.find((v) => /^en/i.test(v.lang)) ||
    null;
}

if (speech.supported) {
  pickVoice();
  window.speechSynthesis.addEventListener?.("voiceschanged", pickVoice);
}

function estimateMs(text, rate) {
  const count = text.split(/\s+/).length;
  return (count * 380 + 350) / rate;
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function speak(text, rate) {
  const clean = text.replace(/"/g, "");
  return new Promise((resolve) => {
    if (!speech.supported) {
      setTimeout(resolve, estimateMs(clean, rate));
      return;
    }
    const expected = estimateMs(clean, rate);
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(safety);
      resolve();
    };
    // onend が来ないブラウザがあるため、長すぎる場合は打ち切る
    const safety = setTimeout(finish, expected * 3 + 2000);
    const utterance = new SpeechSynthesisUtterance(clean);
    utterance.lang = "en-US";
    if (speech.voice) utterance.voice = speech.voice;
    utterance.rate = rate;
    utterance.onend = finish;
    // 音声が出せなかったときも、読む時間ぶんはハイライトを残す
    utterance.onerror = (e) => {
      if (e.error === "interrupted" || e.error === "canceled") finish();
      else setTimeout(finish, expected);
    };
    window.speechSynthesis.speak(utterance);
  });
}

let playToken = null;
let timerId = null;

function stopPlayer() {
  if (playToken) playToken.cancelled = true;
  playToken = null;
  if (speech.supported) window.speechSynthesis.cancel();
  document.querySelectorAll(".rchunk.active").forEach((el) => el.classList.remove("active", "you", "model"));
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

function flatChunks() {
  const lesson = currentLesson();
  return lesson.sentences.flatMap((s, si) => s.chunks.map((c, ci) => ({ si, ci, text: c.text })));
}

function setActiveChunk(k, who) {
  document.querySelectorAll(".rchunk.active").forEach((el) => el.classList.remove("active", "you", "model"));
  const el = document.querySelector(`[data-k="${k}"]`);
  if (el) {
    el.classList.add("active", who);
    el.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  const status = document.querySelector("#playerStatus");
  if (status) status.textContent = who === "you" ? "🗣 あなたの番！" : "🔊 お手本";
}

async function runStage(stageKey) {
  stopPlayer();
  const token = { cancelled: false };
  playToken = token;
  renderCoach();
  const chunks = flatChunks();
  const { rate, swap } = state.work.read;
  const gap = stageKey === "shadow" ? 0 : 120;

  for (let k = 0; k < chunks.length; k += 1) {
    if (token.cancelled) return;
    const text = chunks[k].text;
    if (stageKey === "repeat") {
      setActiveChunk(k, "model");
      await speak(text, rate);
      if (token.cancelled) return;
      setActiveChunk(k, "you");
      await wait(estimateMs(text, rate) + 700);
    } else if (stageKey === "buddy") {
      const appTurn = (k % 2 === 0) !== swap;
      if (appTurn) {
        setActiveChunk(k, "model");
        await speak(text, rate);
      } else {
        setActiveChunk(k, "you");
        await wait(estimateMs(text, rate) + 500);
      }
    } else {
      setActiveChunk(k, "model");
      await speak(text, rate);
      await wait(gap);
    }
  }
  if (token.cancelled) return;
  playToken = null;
  document.querySelectorAll(".rchunk.active").forEach((el) => el.classList.remove("active", "you", "model"));
  renderCoach();
  const status = document.querySelector("#playerStatus");
  if (status) status.textContent = "おわり！ もう一度やるか、「この段階ができた」にチェックしよう。";
}

/* ------------------------------------------------------------------
 * 本文（左側）の表示
 * ------------------------------------------------------------------ */

function sentenceHtml(s, mode, extra = {}) {
  if (mode === "chunks") {
    return s.chunks
      .map((c) => `<span class="chunk">${extra.roles && c.role ? `<small>${escapeHtml(c.role)}</small>` : ""}<span>${escapeHtml(c.text)}</span></span>`)
      .join('<span class="slash" aria-hidden="true">/</span>');
  }
  if (mode === "sv") {
    const runs = [];
    s.words.forEach((w) => {
      const last = runs[runs.length - 1];
      if (last && last.tag === w.tag) last.words.push(w.text);
      else runs.push({ tag: w.tag, words: [w.text] });
    });
    return runs
      .map((r) => {
        const text = escapeHtml(r.words.join(" "));
        return r.tag ? `<span class="sv-${r.tag.toLowerCase()}">${text}</span>` : text;
      })
      .join(" ");
  }
  let html = escapeHtml(s.text);
  (extra.marks || []).forEach((m) => {
    html = markFirst(html, m.target, m.className);
  });
  return html;
}

function renderPassageParagraphs(mode, extraFor = () => ({})) {
  const lesson = currentLesson();
  return lesson.paragraphs
    .map((para) => `<p>${para.map((si) => sentenceHtml(lesson.sentences[si], mode, extraFor(si))).join(" ")}</p>`)
    .join("");
}

function renderReader() {
  const lesson = currentLesson();
  const w = state.work;
  const step = state.step;
  els.passage.className = "passage";
  els.readerKicker.textContent = "本文";
  els.readerHeading.textContent = lesson.title;

  if (step === 0) {
    els.readerKicker.textContent = "読む前に";
    els.readerHeading.textContent = "タイトルと挿絵から予想しよう";
    const prev = state.lessonIndex > 0 ? lessons[state.grade][state.lessonIndex - 1] : null;
    els.passage.innerHTML = `
      <div class="preview-card">
        <div class="preview-emoji" aria-hidden="true">${lesson.emoji}</div>
        <div>
          <p class="section-kicker">タイトル</p>
          <p class="preview-title">${escapeHtml(lesson.title)}</p>
          <p class="section-kicker">前回の内容</p>
          <p class="preview-prev">${prev ? `${escapeHtml(prev.title)}（${escapeHtml(prev.sentences[0].text)} …）` : "このレッスンが最初です。"}</p>
        </div>
      </div>
      <div class="blurred" aria-hidden="true">${renderPassageParagraphs("plain")}</div>
      <p class="blur-note">本文はまだ読みません。まずは予想から！</p>`;
    return;
  }

  if (step === 1) {
    if (!w.skim.started) {
      els.passage.innerHTML = `<div class="blurred" aria-hidden="true">${renderPassageParagraphs("plain")}</div>
        <p class="blur-note">右の問いを先に読んでから「読みはじめる」を押そう。</p>`;
      return;
    }
    els.passage.innerHTML = renderPassageParagraphs("plain");
    return;
  }

  if (step === 2) {
    els.readerHeading.textContent = w.chunk.checked ? "チャンクで区切った本文（前から順に意味をとる）" : lesson.title;
    els.passage.innerHTML = w.chunk.checked
      ? renderPassageParagraphs("chunks", () => ({ roles: true }))
      : renderPassageParagraphs("plain");
    if (w.chunk.checked) els.passage.classList.add("chunk-view");
    return;
  }

  if (step === 3) {
    els.readerHeading.textContent = w.sv.checked ? "文の骨格ビュー（S = 主語 / V = 動詞）" : lesson.title;
    els.passage.innerHTML = renderPassageParagraphs(w.sv.checked ? "sv" : "plain");
    return;
  }

  if (step === 4) {
    els.readerHeading.textContent = "代名詞（青）とつなぎ言葉（黄）";
    els.passage.innerHTML = renderPassageParagraphs("plain", (si) => ({
      marks: lesson.links
        .filter((l) => l.sentence === si)
        .map((l) => ({ target: l.target, className: l.type === "pronoun" ? "mark-pronoun" : "mark-connector" }))
    }));
    return;
  }

  if (step === 5) {
    els.readerHeading.textContent = "知らない単語（赤）は前後から推測";
    els.passage.innerHTML = renderPassageParagraphs("plain", (si) => ({
      marks: lesson.guess.filter((g) => g.sentence === si).map((g) => ({ target: g.word, className: "mark-guess" }))
    }));
    return;
  }

  if (step === 6) {
    renderReadAloudPassage();
    return;
  }

  if (step === 7) {
    els.readerKicker.textContent = "本文は見ません";
    els.readerHeading.textContent = "キーワードだけを見て話そう";
    els.passage.innerHTML = `<div class="keyword-board">${lesson.retell.keywords
      .map((k, i) => `<span class="keyword-card"><small>${i + 1}</small>${escapeHtml(k)}</span>`)
      .join("")}</div>
      <p class="blur-note">順番どおりに並んでいます。つなぎ言葉（First, However, So …）を使うと話しやすくなります。</p>`;
  }
}

function renderReadAloudPassage() {
  const lesson = currentLesson();
  const r = state.work.read;
  const stageKey = READ_STAGES[r.stage].key;
  const hideAll = stageKey === "shadow" && r.hideText;
  els.readerHeading.textContent = `チャンクごとに音読：${READ_STAGES[r.stage].name}`;
  let k = 0;
  const html = lesson.paragraphs
    .map((para) => {
      const inner = para
        .map((si) =>
          lesson.sentences[si].chunks
            .map((c) => {
              const idx = k;
              k += 1;
              const classes = ["rchunk"];
              if (hideAll) classes.push("masked");
              if (stageKey === "buddy") classes.push((idx % 2 === 0) !== r.swap ? "buddy-a" : "buddy-b");
              if (stageKey === "lookup") {
                if (idx === r.lookK) classes.push("active", r.lookHidden ? "masked" : "focus");
                else classes.push("dim");
              }
              return `<span class="${classes.join(" ")}" data-k="${idx}">${escapeHtml(c.text)}</span>`;
            })
            .join('<span class="slash" aria-hidden="true">/</span>')
        )
        .join(" ");
      return `<p>${inner}</p>`;
    })
    .join("");
  els.passage.innerHTML = html;
  els.passage.classList.add("read-view");
  if (stageKey === "lookup") {
    document.querySelector(`[data-k="${r.lookK}"]`)?.scrollIntoView({ block: "nearest" });
  }
}

/* ------------------------------------------------------------------
 * コーチ（右側）の表示
 * ------------------------------------------------------------------ */

function choiceGroup({ options, selected, answer, checked, onSelect, noGrade = false }) {
  return h(
    "div",
    { class: "answer-area" },
    options.map((option, index) => {
      const classes = ["option-button"];
      if (selected === index) classes.push("selected");
      if (checked && !noGrade) {
        if (index === answer) classes.push("correct");
        else if (selected === index) classes.push("wrong");
      }
      return h(
        "button",
        {
          type: "button",
          class: classes.join(" "),
          disabled: checked && !noGrade ? true : null,
          onclick: () => onSelect(index)
        },
        option
      );
    })
  );
}

function feedback(kind, ...content) {
  return h("div", { class: `feedback ${kind}` }, ...content);
}

function stepHeader() {
  const step = STEPS[state.step];
  return [
    h(
      "div",
      { class: "mission-head" },
      h("p", { class: "section-kicker" }, `STEP ${state.step + 1} / 8${step.important ? "　★最重要" : ""}`),
      doneSteps()[state.step] ? h("span", { class: "done-badge" }, "✓ できた") : null
    ),
    h("h2", null, step.title),
    h("div", { class: "strategy-note" }, step.lead)
  ];
}

function navButtons() {
  const last = state.step === STEPS.length - 1;
  return h(
    "div",
    { class: "coach-actions nav-actions" },
    h("button", { type: "button", class: "secondary-button", disabled: state.step === 0 ? true : null, onclick: () => goStep(state.step - 1) }, "← 前へ"),
    last
      ? h("button", { type: "button", class: "secondary-button", onclick: () => goNextLesson() }, "次のレッスンへ →")
      : h("button", { type: "button", class: "secondary-button", onclick: () => goStep(state.step + 1) }, "次のステップへ →")
  );
}

function renderCoach() {
  const builders = [coachPredict, coachSkim, coachChunk, coachSV, coachLinks, coachGuess, coachRead, coachRetell];
  els.coach.innerHTML = "";
  els.coach.append(...stepHeader(), builders[state.step](), navButtons());
  if (doneSteps().every(Boolean)) els.coach.append(summaryCard());
}

/* STEP 1 予想 */
function coachPredict() {
  const lesson = currentLesson();
  const w = state.work;
  const box = h("div", { class: "step-body" });
  lesson.predict.forEach((item, qi) => {
    box.append(
      h("p", { class: "question" }, `Q${qi + 1}. ${item.q}`),
      choiceGroup({
        options: item.options,
        selected: w.predict[qi],
        noGrade: true,
        onSelect: (index) => {
          w.predict[qi] = index;
          renderCoach();
        }
      })
    );
  });
  const ready = w.predict.every((v) => v !== null);
  box.append(
    h(
      "div",
      { class: "coach-actions single" },
      h(
        "button",
        {
          type: "button",
          class: "primary-button",
          disabled: ready ? null : true,
          onclick: () => {
            w.predictDone = true;
            markDone(0);
            render();
          }
        },
        "予想を決めた！"
      )
    )
  );
  if (w.predictDone) {
    box.append(feedback("correct", "予想をメモしました。予想が当たっているかは、ステップ2で読みながら確かめよう。"));
  } else {
    box.append(feedback("", "予想は当たらなくても大丈夫。「こんな話かな？」と頭の準備をすることが大事です。"));
  }
  return box;
}

/* STEP 2 目的読み（スキミング） */
function coachSkim() {
  const lesson = currentLesson();
  const w = state.work;
  const box = h("div", { class: "step-body" });

  box.append(h("p", { class: "question" }, "この問いの答えだけを探しながら読もう："));
  box.append(h("ul", { class: "purpose-list" }, lesson.skim.map((q) => h("li", null, q.q))));

  if (!w.skim.started) {
    box.append(
      h(
        "div",
        { class: "coach-actions single" },
        h(
          "button",
          {
            type: "button",
            class: "primary-button",
            onclick: () => {
              w.skim.started = true;
              w.skim.remaining = lesson.skimSeconds;
              render();
              startSkimTimer();
            }
          },
          `読みはじめる（目安 ${lesson.skimSeconds} 秒）`
        )
      )
    );
    return box;
  }

  box.append(
    h("div", { class: "timer", id: "skimTimer" }, w.skim.checked ? "読み終わり" : timerText(w.skim.remaining))
  );

  lesson.skim.forEach((item, qi) => {
    box.append(
      h("p", { class: "question" }, `Q${qi + 1}. ${item.q}`),
      choiceGroup({
        options: item.options,
        selected: w.skim.answers[qi],
        answer: item.answer,
        checked: w.skim.checked,
        onSelect: (index) => {
          w.skim.answers[qi] = index;
          renderCoach();
        }
      })
    );
  });

  if (!w.skim.checked) {
    const ready = lesson.skim.every((_, i) => w.skim.answers[i] != null);
    box.append(
      h(
        "div",
        { class: "coach-actions single" },
        h(
          "button",
          {
            type: "button",
            class: "primary-button",
            disabled: ready ? null : true,
            onclick: () => {
              w.skim.checked = true;
              stopTimer();
              const score = lesson.skim.filter((q, i) => w.skim.answers[i] === q.answer).length;
              w.results.skim = `${score} / ${lesson.skim.length}`;
              markDone(1);
              render();
            }
          },
          "答え合わせ"
        )
      )
    );
    return box;
  }

  const score = lesson.skim.filter((q, i) => w.skim.answers[i] === q.answer).length;
  const predictLines = lesson.predict.map((item, qi) => {
    const mine = w.predict[qi];
    const hit = mine === item.actual;
    return h(
      "li",
      null,
      `${item.q} → あなたの予想：${mine == null ? "（未回答）" : item.options[mine]} `,
      h("strong", null, mine == null ? "" : hit ? "◎ 当たり！" : `／ 実際：${item.options[item.actual]}`)
    );
  });
  box.append(
    feedback(
      score === lesson.skim.length ? "correct" : "try",
      h("p", null, `${score} / ${lesson.skim.length} 問正解。細かい部分が分からなくても、概要がつかめればOK！`),
      h("p", null, "ステップ1の予想と比べてみよう："),
      h("ul", null, predictLines)
    )
  );
  return box;
}

function timerText(sec) {
  if (sec <= 0) return "⏱ 時間です！ 分かったところまでで答えよう";
  return `⏱ のこり ${sec} 秒`;
}

function startSkimTimer() {
  stopTimer();
  timerId = setInterval(() => {
    const w = state.work;
    w.skim.remaining -= 1;
    const el = document.querySelector("#skimTimer");
    if (el) el.textContent = timerText(w.skim.remaining);
    if (w.skim.remaining <= 0) stopTimer();
  }, 1000);
}

/* STEP 3 チャンク */
function coachChunk() {
  const lesson = currentLesson();
  const w = state.work;
  const box = h("div", { class: "step-body" });

  box.append(
    h(
      "div",
      { class: "flow-chips" },
      ROLE_FLOW.map((r, i) => [h("span", { class: "flow-chip" }, r), i < ROLE_FLOW.length - 1 ? h("span", { class: "flow-arrow" }, "→") : null])
    ),
    h("p", { class: "hint" }, "例：I went / to the library / with my friend / yesterday.　単語のすき間をタップすると「/」が入ります。")
  );

  let totalHit = 0;
  let totalModel = 0;

  lesson.slashTargets.forEach((si, n) => {
    const s = lesson.sentences[si];
    const cuts = w.chunk.cuts[si] || (w.chunk.cuts[si] = new Set());
    const line = h("div", { class: "slash-line" });
    s.words.forEach((word, i) => {
      line.append(h("span", { class: "slash-word" }, word.text));
      if (i < s.words.length - 1) {
        const classes = ["gap-button"];
        const isCut = cuts.has(i);
        const isModel = s.cuts.has(i);
        if (isCut) classes.push("cut");
        if (w.chunk.checked) {
          if (isCut && isModel) classes.push("hit");
          else if (isCut && !isModel) classes.push("extra");
          else if (!isCut && isModel) classes.push("missed");
        }
        line.append(
          h(
            "button",
            {
              type: "button",
              class: classes.join(" "),
              "aria-label": `${word.text} の後ろで区切る`,
              "aria-pressed": isCut ? "true" : "false",
              disabled: w.chunk.checked ? true : null,
              onclick: () => {
                if (cuts.has(i)) cuts.delete(i);
                else cuts.add(i);
                renderCoach();
              }
            },
            "/"
          )
        );
      }
    });
    box.append(h("p", { class: "question" }, `文 ${n + 1}`), line);

    if (w.chunk.checked) {
      const hit = [...cuts].filter((c) => s.cuts.has(c)).length;
      totalHit += hit;
      totalModel += s.cuts.size;
      box.append(
        h(
          "div",
          { class: "model-chunks" },
          h("p", { class: "section-kicker" }, "お手本のチャンク（前から順に意味をとる）"),
          h(
            "div",
            { class: "chunk-flow" },
            s.chunks.map((c, ci) => [
              h("span", { class: "chunk-card" }, h("small", null, c.role || ""), h("span", null, c.text)),
              ci < s.chunks.length - 1 ? h("span", { class: "flow-arrow" }, "→") : null
            ])
          )
        )
      );
    }
  });

  if (!w.chunk.checked) {
    const anyCut = lesson.slashTargets.some((si) => (w.chunk.cuts[si] || new Set()).size > 0);
    box.append(
      h(
        "div",
        { class: "coach-actions single" },
        h(
          "button",
          {
            type: "button",
            class: "primary-button",
            disabled: anyCut ? null : true,
            onclick: () => {
              w.chunk.checked = true;
              let hit = 0;
              let model = 0;
              lesson.slashTargets.forEach((si) => {
                const s = lesson.sentences[si];
                hit += [...w.chunk.cuts[si]].filter((c) => s.cuts.has(c)).length;
                model += s.cuts.size;
              });
              w.results.chunk = `${Math.round((hit / model) * 100)}%`;
              markDone(2);
              render();
            }
          },
          "お手本とくらべる"
        )
      )
    );
    return box;
  }

  box.append(
    feedback(
      totalHit / totalModel >= 0.7 ? "correct" : "try",
      h("p", null, `お手本と同じ区切り：${totalHit} / ${totalModel}（緑＝同じ、オレンジ＝お手本にない区切り、点線＝お手本にある区切り）`),
      h("p", null, "チャンクの切り方は1つではありません。「意味のまとまり」になっていればOK。左の本文全体もチャンク表示になりました。ステップ7で、このチャンクごとに音読します。")
    )
  );
  return box;
}

/* STEP 4 主語と動詞 */
function coachSV() {
  const lesson = currentLesson();
  const w = state.work;
  const box = h("div", { class: "step-body" });

  box.append(
    h(
      "div",
      { class: "mode-toggle", role: "group", "aria-label": "マークの種類" },
      [
        ["S", "S 主語（誰が・何が）"],
        ["V", "V 動詞（どうする）"],
        ["", "消す"]
      ].map(([mode, label]) =>
        h(
          "button",
          {
            type: "button",
            class: `mode-button mode-${mode || "clear"}${w.sv.mode === mode ? " active" : ""}`,
            "aria-pressed": w.sv.mode === mode ? "true" : "false",
            onclick: () => {
              w.sv.mode = mode;
              renderCoach();
            }
          },
          label
        )
      )
    ),
    h("p", { class: "hint" }, "モードを選んでから単語をタップ。長い文でも、まず「誰が・どうする」を探そう。")
  );

  let okCount = 0;
  lesson.svTargets.forEach((si, n) => {
    const s = lesson.sentences[si];
    const marks = w.sv.marks[si] || (w.sv.marks[si] = {});
    const line = h("div", { class: "sv-line" });
    s.words.forEach((word, i) => {
      const mark = marks[i] || "";
      const classes = ["word-button"];
      if (mark) classes.push(`as-${mark.toLowerCase()}`);
      if (w.sv.checked && word.tag) classes.push(`truth-${word.tag.toLowerCase()}`);
      line.append(
        h(
          "button",
          {
            type: "button",
            class: classes.join(" "),
            disabled: w.sv.checked ? true : null,
            onclick: () => {
              if (w.sv.mode) marks[i] = marks[i] === w.sv.mode ? "" : w.sv.mode;
              else marks[i] = "";
              renderCoach();
            }
          },
          word.text
        )
      );
    });
    box.append(h("p", { class: "question" }, `文 ${n + 1}`), line);

    if (w.sv.checked) {
      const result = judgeSV(s, marks);
      if (result.ok) okCount += 1;
      const subject = s.words.filter((x) => x.tag === "S").map((x) => x.text).join(" ");
      const verb = s.words.filter((x) => x.tag === "V").map((x) => x.text).join(" ");
      box.append(
        h(
          "div",
          { class: `sv-skeleton ${result.ok ? "ok" : "ng"}` },
          h("span", null, result.ok ? "◎ " : "△ "),
          h("span", { class: "sv-s" }, `S: ${subject}`),
          " ＋ ",
          h("span", { class: "sv-v" }, `V: ${verb}`),
          result.ok ? null : h("small", null, result.note)
        )
      );
    }
  });

  if (!w.sv.checked) {
    box.append(
      h(
        "div",
        { class: "coach-actions single" },
        h(
          "button",
          {
            type: "button",
            class: "primary-button",
            onclick: () => {
              w.sv.checked = true;
              const ok = lesson.svTargets.filter((si) => judgeSV(lesson.sentences[si], w.sv.marks[si] || {}).ok).length;
              w.results.sv = `${ok} / ${lesson.svTargets.length}`;
              markDone(3);
              render();
            }
          },
          "答え合わせ"
        )
      )
    );
    return box;
  }

  box.append(
    feedback(
      okCount === lesson.svTargets.length ? "correct" : "try",
      `${okCount} / ${lesson.svTargets.length} 文で骨格をつかめました。左の本文は、全部の文の S と V を表示した「骨格ビュー」です。S と V だけを拾い読みしても、話の流れが見えてきます。`
    )
  );
  return box;
}

function judgeSV(sentence, marks) {
  const picked = { S: [], V: [] };
  Object.entries(marks).forEach(([i, m]) => {
    if (m) picked[m].push(Number(i));
  });
  const inside = (list, tag) => list.every((i) => sentence.words[i].tag === tag);
  if (!picked.S.length || !picked.V.length) return { ok: false, note: "S と V の両方をマークしよう。" };
  if (!inside(picked.S, "S")) return { ok: false, note: "主語ではない単語が S に入っています。" };
  if (!inside(picked.V, "V")) return { ok: false, note: "動詞ではない単語が V に入っています。" };
  return { ok: true };
}

/* STEP 5 代名詞・つなぎ言葉 */
function coachLinks() {
  const lesson = currentLesson();
  const w = state.work;
  const box = h("div", { class: "step-body" });

  lesson.links.forEach((item, qi) => {
    const s = lesson.sentences[item.sentence];
    const context = h("p", {
      class: "context-line",
      html: markFirst(escapeHtml(s.text), item.target, item.type === "pronoun" ? "mark-pronoun" : "mark-connector")
    });
    box.append(
      h(
        "div",
        { class: "qa-block" },
        h("span", { class: `tag tag-${item.type}` }, item.type === "pronoun" ? "代名詞" : "つなぎ言葉"),
        context,
        h("p", { class: "question" }, item.q),
        choiceGroup({
          options: item.options,
          selected: w.links.answers[qi],
          answer: item.answer,
          checked: w.links.checked,
          onSelect: (index) => {
            w.links.answers[qi] = index;
            renderCoach();
          }
        }),
        w.links.checked ? h("p", { class: "explain" }, item.explain) : null
      )
    );
  });

  if (!w.links.checked) {
    const ready = lesson.links.every((_, i) => w.links.answers[i] != null);
    box.append(
      h(
        "div",
        { class: "coach-actions single" },
        h(
          "button",
          {
            type: "button",
            class: "primary-button",
            disabled: ready ? null : true,
            onclick: () => {
              w.links.checked = true;
              const score = lesson.links.filter((q, i) => w.links.answers[i] === q.answer).length;
              w.results.links = `${score} / ${lesson.links.length}`;
              markDone(4);
              render();
            }
          },
          "答え合わせ"
        )
      )
    );
    return box;
  }

  const score = lesson.links.filter((q, i) => w.links.answers[i] === q.answer).length;
  box.append(
    feedback(
      score === lesson.links.length ? "correct" : "try",
      `${score} / ${lesson.links.length} 問正解。代名詞は「前に戻って探す」、つなぎ言葉は「次に何が来るか予想する」のがコツです。`
    )
  );
  return box;
}

/* STEP 6 単語の推測 */
function coachGuess() {
  const lesson = currentLesson();
  const w = state.work;
  const box = h("div", { class: "step-body" });
  box.append(h("p", { class: "hint" }, "辞書はまだ使いません。前後の文をヒントに、意味を想像しよう。"));

  lesson.guess.forEach((item, qi) => {
    const s = lesson.sentences[item.sentence];
    const prev = item.sentence > 0 ? lesson.sentences[item.sentence - 1].text : "";
    const context = h("p", {
      class: "context-line",
      html: `${prev ? `<span class="context-prev">${escapeHtml(prev)}</span> ` : ""}${markFirst(escapeHtml(s.text), item.word, "mark-guess")}`
    });
    box.append(
      h(
        "div",
        { class: "qa-block" },
        h("span", { class: "tag tag-guess" }, item.word),
        context,
        h("p", { class: "question" }, `${item.word} の意味はどれに近い？`),
        w.guess.hints[qi]
          ? h("p", { class: "hint-box" }, `💡 ${item.hint}`)
          : h(
              "button",
              {
                type: "button",
                class: "link-button",
                onclick: () => {
                  w.guess.hints[qi] = true;
                  renderCoach();
                }
              },
              "💡 ヒントを見る"
            ),
        choiceGroup({
          options: item.options,
          selected: w.guess.answers[qi],
          answer: item.answer,
          checked: w.guess.checked,
          onSelect: (index) => {
            w.guess.answers[qi] = index;
            renderCoach();
          }
        })
      )
    );
  });

  if (!w.guess.checked) {
    const ready = lesson.guess.every((_, i) => w.guess.answers[i] != null);
    box.append(
      h(
        "div",
        { class: "coach-actions single" },
        h(
          "button",
          {
            type: "button",
            class: "primary-button",
            disabled: ready ? null : true,
            onclick: () => {
              w.guess.checked = true;
              const score = lesson.guess.filter((q, i) => w.guess.answers[i] === q.answer).length;
              w.results.guess = `${score} / ${lesson.guess.length}`;
              markDone(5);
              render();
            }
          },
          "答え合わせ"
        )
      )
    );
    return box;
  }

  const score = lesson.guess.filter((q, i) => w.guess.answers[i] === q.answer).length;
  box.append(
    feedback(
      score === lesson.guess.length ? "correct" : "try",
      `${score} / ${lesson.guess.length} 問正解。意味を確かめたら、最後に辞書で確認してもOK。「推測 → 確認」の順番が、初見の英文に強くなる力になります。`
    )
  );
  return box;
}

/* STEP 7 音読 */
function coachRead() {
  const w = state.work;
  const r = w.read;
  const stage = READ_STAGES[r.stage];
  const box = h("div", { class: "step-body" });

  box.append(
    h(
      "div",
      { class: "stage-tabs", role: "tablist" },
      READ_STAGES.map((s, i) =>
        h(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": i === r.stage ? "true" : "false",
            class: `stage-tab${i === r.stage ? " active" : ""}${r.doneStages.includes(i) ? " done" : ""}`,
            onclick: () => {
              stopPlayer();
              r.stage = i;
              r.lookK = 0;
              r.lookHidden = false;
              render();
            }
          },
          h("small", null, `${i + 1}`),
          s.name
        )
      )
    ),
    h("p", { class: "stage-desc" }, stage.desc)
  );

  if (!speech.supported) {
    box.append(feedback("try", "このブラウザでは音声読み上げが使えません。先生やペアの人にお手本を読んでもらいましょう（ハイライトは目安の速さで進みます）。"));
  }

  const rateSelect = h(
    "label",
    { class: "rate-select" },
    "速さ ",
    h(
      "select",
      {
        onchange: (e) => {
          r.rate = Number(e.target.value);
        }
      },
      [
        [0.7, "ゆっくり"],
        [0.85, "ふつう"],
        [1, "ナチュラル"]
      ].map(([v, label]) => h("option", { value: v, selected: r.rate === v ? true : null }, label))
    )
  );

  if (stage.key === "lookup") {
    const total = flatChunks().length;
    const current = flatChunks()[r.lookK];
    box.append(
      h("div", { class: "player-status", id: "playerStatus" }, r.lookHidden ? "🙆 顔を上げて、見ないで言おう！" : `👀 チャンク ${r.lookK + 1} / ${total} を黙読しよう`),
      h(
        "div",
        { class: "player-controls" },
        h("button", { type: "button", class: "secondary-button", onclick: () => speak(current.text, r.rate) }, "🔊 お手本"),
        h(
          "button",
          {
            type: "button",
            class: "primary-button",
            onclick: () => {
              r.lookHidden = !r.lookHidden;
              renderReader();
              renderCoach();
            }
          },
          r.lookHidden ? "もう一度見る" : "Look up！"
        ),
        h(
          "button",
          {
            type: "button",
            class: "secondary-button",
            onclick: () => {
              r.lookK = (r.lookK + 1) % total;
              r.lookHidden = false;
              renderReader();
              renderCoach();
            }
          },
          "次のチャンク →"
        )
      ),
      rateSelect
    );
  } else {
    const playing = Boolean(playToken);
    box.append(
      h("div", { class: "player-status", id: "playerStatus" }, playing ? "準備中…" : "▶ を押すと始まります"),
      h(
        "div",
        { class: "player-controls" },
        playing
          ? h(
              "button",
              {
                type: "button",
                class: "primary-button",
                onclick: () => {
                  stopPlayer();
                  renderCoach();
                }
              },
              "■ 止める"
            )
          : h("button", { type: "button", class: "primary-button", onclick: () => runStage(stage.key) }, "▶ スタート"),
        stage.key === "buddy"
          ? h(
              "button",
              {
                type: "button",
                class: "secondary-button",
                onclick: () => {
                  stopPlayer();
                  r.swap = !r.swap;
                  render();
                }
              },
              "役割を交代"
            )
          : null,
        stage.key === "shadow"
          ? h(
              "button",
              {
                type: "button",
                class: "secondary-button",
                "aria-pressed": r.hideText ? "true" : "false",
                onclick: () => {
                  stopPlayer();
                  r.hideText = !r.hideText;
                  render();
                }
              },
              r.hideText ? "文字を見せる" : "文字をかくす"
            )
          : null
      ),
      rateSelect,
      stage.key === "buddy"
        ? h("p", { class: "hint" }, h("span", { class: "legend legend-a" }, "A"), " アプリ（パートナー）　", h("span", { class: "legend legend-b" }, "B"), " あなた")
        : null
    );
  }

  const checked = r.doneStages.includes(r.stage);
  box.append(
    h(
      "label",
      { class: "stage-check" },
      h("input", {
        type: "checkbox",
        checked: checked ? true : null,
        onchange: (e) => {
          if (e.target.checked) r.doneStages.push(r.stage);
          else r.doneStages = r.doneStages.filter((i) => i !== r.stage);
          w.results.read = `${r.doneStages.length} / ${READ_STAGES.length} 段階`;
          if (r.doneStages.length === READ_STAGES.length) markDone(6);
          if (e.target.checked && r.stage < READ_STAGES.length - 1) {
            stopPlayer();
            r.stage += 1;
            r.lookK = 0;
            r.lookHidden = false;
          }
          render();
        }
      }),
      " この段階ができた"
    ),
    h("p", { class: "hint" }, `できた段階：${r.doneStages.length} / ${READ_STAGES.length}（5段階すべてで STEP 7 クリア）`)
  );
  return box;
}

/* STEP 8 Retelling */
function usesKeyword(text, keyword) {
  const t = text.toLowerCase();
  const k = keyword.toLowerCase();
  if (t.includes(k)) return true;
  const parts = k.split(/\s+/).filter((x) => x.length > 3);
  if (parts.length < 2) return false;
  return parts.filter((x) => t.includes(x)).length >= Math.ceil(parts.length / 2);
}

const SELF_CHECKS = ["話の順番どおりに話せた", "本文を見ないで、自分の言葉で言えた", "つなぎ言葉（and, but, so, because など）を使えた"];

function coachRetell() {
  const lesson = currentLesson();
  const w = state.work;
  const box = h("div", { class: "step-body" });

  box.append(
    h("p", { class: "hint" }, "① 左のキーワードだけを見て、声に出して内容を話そう（目安 60 秒）。② 話した内容を英語でメモしよう。"),
    h(
      "div",
      { class: "player-controls" },
      h(
        "button",
        {
          type: "button",
          class: "secondary-button",
          onclick: () => {
            stopTimer();
            let sec = 60;
            const el = document.querySelector("#retellTimer");
            if (el) el.textContent = `⏱ ${sec} 秒`;
            timerId = setInterval(() => {
              sec -= 1;
              const t = document.querySelector("#retellTimer");
              if (t) t.textContent = sec > 0 ? `⏱ ${sec} 秒` : "⏱ おしまい！";
              if (sec <= 0) stopTimer();
            }, 1000);
          }
        },
        "60秒タイマー"
      ),
      h("span", { class: "timer inline", id: "retellTimer" }, "")
    )
  );

  const textarea = h("textarea", {
    class: "short-answer",
    placeholder: "例：Emma was new at school. ...",
    oninput: (e) => {
      w.retell.text = e.target.value;
    }
  });
  textarea.value = w.retell.text;
  box.append(textarea);

  box.append(
    h(
      "div",
      { class: "self-checks" },
      SELF_CHECKS.map((label, i) =>
        h(
          "label",
          null,
          h("input", {
            type: "checkbox",
            checked: w.retell.self[i] ? true : null,
            onchange: (e) => {
              w.retell.self[i] = e.target.checked;
            }
          }),
          ` ${label}`
        )
      )
    )
  );

  box.append(
    h(
      "div",
      { class: "coach-actions single" },
      h(
        "button",
        {
          type: "button",
          class: "primary-button",
          onclick: () => {
            w.retell.checked = true;
            const used = lesson.retell.keywords.filter((k) => usesKeyword(w.retell.text, k)).length;
            w.results.retell = `キーワード ${used} / ${lesson.retell.keywords.length}`;
            stopTimer();
            markDone(7);
            render();
          }
        },
        w.retell.checked ? "もう一度チェック" : "チェックする"
      )
    )
  );

  if (w.retell.checked) {
    const used = lesson.retell.keywords.map((k) => ({ k, ok: usesKeyword(w.retell.text, k) }));
    const count = used.filter((u) => u.ok).length;
    box.append(
      feedback(
        count >= Math.ceil(lesson.retell.keywords.length / 2) ? "correct" : "try",
        h("p", null, `キーワード使用：${count} / ${used.length}`),
        h("div", { class: "keyword-result" }, used.map((u) => h("span", { class: u.ok ? "kw ok" : "kw" }, `${u.ok ? "✓" : "・"} ${u.k}`))),
        h("p", { class: "section-kicker" }, "Retelling の例"),
        h("p", { class: "model-retell" }, lesson.retell.model),
        h("p", null, "キーワードをつなぐ言葉が思いつかなかったところは、本文をもう一度チャンクで音読してから再チャレンジ！")
      )
    );
  }
  return box;
}

function summaryCard() {
  const r = state.work.results;
  const rows = [
    ["目的読み", r.skim],
    ["チャンク", r.chunk],
    ["主語と動詞", r.sv],
    ["代名詞・つなぎ言葉", r.links],
    ["単語の推測", r.guess],
    ["音読", r.read],
    ["Retelling", r.retell]
  ];
  return h(
    "section",
    { class: "result-card" },
    h("p", { class: "section-kicker" }, "レッスン完了"),
    h("h2", null, "🎉 8ステップすべてクリア！"),
    h(
      "div",
      { class: "skill-breakdown" },
      rows.map(([label, value]) => h("div", { class: "skill-row" }, h("span", null, label), h("strong", null, value || "（前回クリア済み）")))
    ),
    h("p", { class: "result-note" }, "次のレッスンでも「チャンクで区切る → チャンクで音読」を続けると、英語を英語の順番で理解する回路が育っていきます。")
  );
}

/* ------------------------------------------------------------------
 * サイドバー・ステッパー
 * ------------------------------------------------------------------ */

function renderGradeTabs() {
  els.gradeTabs.innerHTML = "";
  Object.keys(lessons).forEach((grade) => {
    els.gradeTabs.append(
      h(
        "button",
        {
          type: "button",
          class: `grade-button${Number(grade) === state.grade ? " active" : ""}`,
          onclick: () => selectLesson(Number(grade), 0)
        },
        `中${grade}`
      )
    );
  });
}

function renderLessonList() {
  els.lessonList.innerHTML = "";
  lessons[state.grade].forEach((lesson, index) => {
    const done = doneSteps(`${state.grade}-${index}`).filter(Boolean).length;
    const button = h(
      "button",
      {
        type: "button",
        class: `lesson-button${index === state.lessonIndex ? " active" : ""}`,
        onclick: () => selectLesson(state.grade, index)
      },
      h("strong", null, `${lesson.emoji} ${index + 1}. ${lesson.title}`),
      h("span", null, done === STEPS.length ? "✓ 8ステップ完了" : `${lesson.level}・${done} / 8`)
    );
    els.lessonList.append(button);
  });
}

function renderStepper() {
  const done = doneSteps();
  els.stepper.innerHTML = "";
  STEPS.forEach((step, i) => {
    els.stepper.append(
      h(
        "button",
        {
          type: "button",
          class: `step-button${i === state.step ? " active" : ""}${done[i] ? " done" : ""}${step.important ? " important" : ""}`,
          "aria-current": i === state.step ? "step" : null,
          onclick: () => goStep(i)
        },
        h("span", { class: "step-num" }, done[i] ? "✓" : String(i + 1)),
        h("span", { class: "step-label" }, step.short),
        step.important ? h("span", { class: "step-star", title: "最重要" }, "★") : null
      )
    );
  });
  els.stepScore.textContent = `${done.filter(Boolean).length} / 8`;
}

function renderHeader() {
  const lesson = currentLesson();
  els.lessonLevel.textContent = `${lesson.level}・レッスン ${state.lessonIndex + 1}`;
  els.lessonTitle.textContent = `${lesson.emoji} ${lesson.title}`;
}

function renderGuide() {
  els.guideList.innerHTML = "";
  STEPS.forEach((step) => {
    els.guideList.append(h("li", null, h("strong", null, step.title), h("p", null, step.lead)));
  });
}

/* ------------------------------------------------------------------
 * 画面遷移
 * ------------------------------------------------------------------ */

function goStep(index) {
  if (index < 0 || index >= STEPS.length) return;
  stopPlayer();
  if (state.step === 1 && index !== 1) stopTimer();
  if (state.step === 7) stopTimer();
  state.step = index;
  render();
  if (index === 1 && state.work.skim.started && !state.work.skim.checked && state.work.skim.remaining > 0) startSkimTimer();
  document.querySelector(".workspace").scrollIntoView({ block: "start", behavior: "smooth" });
}

function selectLesson(grade, index) {
  stopPlayer();
  stopTimer();
  state.grade = grade;
  state.lessonIndex = index;
  state.step = 0;
  state.work = freshWork();
  render();
}

function goNextLesson() {
  const list = lessons[state.grade];
  if (state.lessonIndex < list.length - 1) selectLesson(state.grade, state.lessonIndex + 1);
  else if (state.grade < 3) selectLesson(state.grade + 1, 0);
  else selectLesson(1, 0);
}

function render() {
  renderGradeTabs();
  renderLessonList();
  renderHeader();
  renderStepper();
  renderReader();
  renderCoach();
}

els.guideButton.addEventListener("click", () => els.guideDialog.showModal());
els.guideClose.addEventListener("click", () => els.guideDialog.close());
els.guideDialog.addEventListener("click", (e) => {
  if (e.target === els.guideDialog) els.guideDialog.close();
});

renderGuide();
render();

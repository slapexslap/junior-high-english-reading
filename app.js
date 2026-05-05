const strategyGuides = {
  "タイトル予想": "読む前に title と最初の一文を見て、人物・場所・話題を先に予想します。英文全体の迷子防止になります。",
  "代名詞確認": "it, they, he, she, this などは、直前の名詞に戻って何を指すか確認します。",
  "時間順序": "first, during, after, later など時間の合図を追い、出来事を順番に並べます。",
  "根拠探し": "答えを思いつきで選ばず、because や本文中の同じ意味の文を探して答えます。",
  "接続語チェック": "however, instead, because, therefore などで、逆接・理由・結果の流れをつかみます。",
  "理由把握": "Why? と聞かれたら because だけでなく、理由を表す前後の文もまとめて確認します。",
  "推論": "本文に直接書かれていない答えは、複数の事実をつなげて自然に考えます。",
  "要約": "目的、方法、結果を一文に圧縮します。細かい例は入れすぎないのがコツです。",
  "比喩理解": "In the same way や like が出たら、何と何を重ねて説明しているかを確認します。",
  "対比発見": "but, while, not A but B などを見つけ、二つの考えの違いを整理します。",
  "要旨把握": "最終段落や結論文を中心に、筆者が一番言いたいことを選びます。",
  "記述準備": "設問の疑問詞に合わせて、本文の根拠を短く言い換えます。英語でも日本語でも、理由の形にします。"
};

const gradeOneTopics = [
  ["A New Friend at School", "Emma", "Ren", "pencil case", "library", "cats and music"],
  ["The Blue Notebook", "Yuki", "Mia", "blue notebook", "art room", "drawings and colors"],
  ["A Small Garden", "Sota", "Leo", "tomato plant", "school garden", "plants and sunny days"],
  ["The Lost Ticket", "Hana", "Ken", "train ticket", "station office", "weekend plans"],
  ["Music After Class", "Aoi", "Sara", "flute", "music room", "favorite songs"],
  ["The Soccer Ball", "Taku", "Ben", "soccer ball", "playground", "teams and practice"],
  ["A Rainy Morning", "Mei", "Lina", "yellow umbrella", "classroom", "rain and books"],
  ["The Photo Contest", "Riku", "Noah", "camera", "park", "birds and photos"],
  ["A Letter from Canada", "Nana", "Olivia", "letter", "English room", "school life"],
  ["The Cookie Box", "Daichi", "Tom", "cookie box", "home economics room", "recipes"],
  ["The Red Cap", "Mika", "Ella", "red cap", "gym", "sports day"],
  ["The Library Card", "Kaito", "Sam", "library card", "city library", "mystery books"],
  ["A Clean Beach", "Rin", "Jack", "blue bag", "beach", "sea animals"],
  ["The Robot Kit", "Haruto", "Alex", "robot kit", "science room", "machines"],
  ["A Busy Morning", "Yuna", "Sophie", "bus pass", "bus stop", "morning routines"],
  ["The Green Poster", "Sho", "Mike", "green poster", "hallway", "school events"],
  ["The Birthday Song", "Aya", "Kate", "small guitar", "music hall", "birthday parties"],
  ["A Map for Visitors", "Ren", "Chris", "town map", "community center", "favorite places"],
  ["The Snowy Path", "Nao", "Emily", "warm scarf", "school gate", "winter days"],
  ["The Science Fair", "Mina", "Grace", "glass bottle", "science fair", "experiments"]
];

const gradeTwoTopics = [
  ["The Lunch Box Project", "reduce food waste", "leftover food", "eat everything", "make smaller portions", "food", "waste", "choice"],
  ["The Morning Reading Plan", "read more English books", "reading time", "finish a book quickly", "choose short books first", "books", "reading", "choice"],
  ["The Bike Safety Map", "make roads safer", "dangerous corners", "stop riding bikes", "mark safe routes", "roads", "safety", "route"],
  ["The Water Bottle Campaign", "use fewer plastic bottles", "plastic trash", "ban all drinks", "place water stations", "plastic", "water", "choice"],
  ["The Kind Words Board", "make the class friendlier", "quiet students", "force everyone to speak", "write short thank-you notes", "words", "class", "choice"],
  ["The School Light Check", "save electricity", "empty classrooms", "study in the dark", "turn off unused lights", "electricity", "lights", "choice"],
  ["The Local Shop Interview", "learn about the town", "old shops", "copy information online", "ask shop owners questions", "town", "shops", "interview"],
  ["The Park Clean-up Plan", "keep the park clean", "trash near benches", "close the park", "put signs near bins", "park", "trash", "choice"],
  ["The Breakfast Survey", "help students eat better", "skipped breakfasts", "tell everyone to eat the same food", "share easy breakfast ideas", "breakfast", "health", "choice"],
  ["The Noise Level Challenge", "make lunch time calmer", "loud voices", "stop students from talking", "use a quiet music signal", "noise", "lunch", "choice"],
  ["The Animal Shelter Visit", "support shelter animals", "not enough supplies", "bring pets to school", "collect towels and food", "animals", "shelter", "support"],
  ["The Library Display", "help students find books", "unused shelves", "remove old books", "make theme corners", "books", "library", "choice"],
  ["The Weather Report Team", "prepare for sudden rain", "wet uniforms", "cancel outdoor activities", "share morning weather reports", "weather", "rain", "choice"],
  ["The Recycling Station", "sort trash better", "mixed cans and paper", "throw everything away", "use color labels", "recycling", "trash", "choice"],
  ["The Welcome Video", "help new students", "many questions", "give a long rule book", "make a short school tour video", "students", "video", "support"],
  ["The Flower Path", "make the entrance brighter", "empty flower beds", "buy expensive decorations", "plant easy flowers", "flowers", "entrance", "choice"],
  ["The Sports Helper System", "include beginners", "new players", "make teams only by skill", "pair beginners with helpers", "sports", "helpers", "choice"],
  ["The Lost-and-Found Shelf", "return lost items faster", "many unnamed items", "keep items in a box", "make photo cards", "items", "photos", "choice"],
  ["The Local History Walk", "understand the town", "unknown old buildings", "memorize dates only", "walk with community guides", "history", "town", "guide"],
  ["The Class Podcast", "practice speaking English", "shy speakers", "record long speeches", "make short pair episodes", "English", "speaking", "choice"]
];

const gradeThreeTopics = [
  ["Learning from Empty Spaces", "empty spaces in a painting", "silence in a conversation", "bright colors", "answer before we understand", "thoughtful words"],
  ["The Strength of Slow Practice", "slow practice in music", "careful study", "fast performances", "rush before we understand", "stronger skills"],
  ["Windows in a City", "windows in old buildings", "different opinions", "new walls", "judge before we listen", "wider views"],
  ["The Value of Small Pauses", "pauses in a song", "quiet moments in discussion", "loud sounds", "speak before we think", "better ideas"],
  ["Roots Under the Tree", "roots under a tree", "hidden effort", "green leaves", "praise before we notice effort", "deeper respect"],
  ["Bridges Between Ideas", "bridges over a river", "links between cultures", "wide roads", "decide before we compare", "richer understanding"],
  ["The Shape of Questions", "a key for a door", "good questions", "quick answers", "reply before we ask why", "clearer thinking"],
  ["Learning from Shadows", "shadows in a photo", "mistakes in learning", "bright lights", "hide before we review", "honest growth"],
  ["The Map and the Walk", "a map for a trip", "plans for the future", "short roads", "follow before we choose", "better decisions"],
  ["The Space Between Notes", "spaces between notes", "listening in teamwork", "popular songs", "interrupt before we hear", "shared ideas"],
  ["Old Tools, New Hands", "old tools in a workshop", "traditional knowledge", "new machines", "replace before we understand", "creative solutions"],
  ["The Quiet Page", "blank space on a page", "time before writing", "beautiful letters", "write before we think", "clearer messages"],
  ["The River's Curve", "curves in a river", "changes in life", "straight lines", "fear before we try", "flexible minds"],
  ["The Garden Path", "paths in a garden", "choices in learning", "tall flowers", "copy before we choose", "personal goals"],
  ["The Weight of One Word", "one word in a poem", "careful comments", "long sentences", "post before we consider", "kind communication"],
  ["The Quiet Museum", "space around one artwork", "attention in daily life", "crowded rooms", "move before we notice", "deeper observation"],
  ["The Compass and the Star", "a compass on a journey", "values in hard choices", "travel bags", "act before we reflect", "steadier choices"],
  ["The Sound of Waiting", "waiting before a race", "preparation before action", "cheering voices", "start before we are ready", "calmer action"],
  ["The Color of Memory", "faded colors in photos", "memories of people", "new cameras", "forget before we ask", "warmer connections"],
  ["The Door Left Open", "an open door", "chances to learn", "locked rooms", "refuse before we try", "new possibilities"]
];

function buildGradeOneLesson(topic, index) {
  const [title, person, friend, item, place, topicTalk] = topic;
  return {
    level: "中1 基礎",
    title,
    heading: "短い英文で、だれが何をしたかをつかむ",
    focus: ["タイトル予想", "代名詞確認", "時間順序", "根拠探し"],
    passage: [
      `${person} was new at school. On the first day, ${person} did not know many students. During lunch, ${person} sat near the window and looked at a ${item}.`,
      `A student named ${friend} came to the table. ${friend} said, "I like your ${item}. Can I see it?" There was a small sticker on it. They talked about ${topicTalk} for a long time.`,
      `After school, ${friend} showed ${person} the way to the ${place}. ${person} felt happy because there was someone to talk with. The new school did not feel so big anymore.`
    ],
    missions: [
      {
        strategy: "タイトル予想",
        type: "choice",
        prompt: "タイトルから、本文の中心に近いものを選びましょう。",
        options: [`${person} has a new experience with ${friend}.`, `${person} buys a new house.`, `${friend} leaves school forever.`],
        answer: 0,
        highlights: ["new at school"],
        explain: "タイトルと一段落目から、新しい環境での出来事が中心だと予想できます。"
      },
      {
        strategy: "代名詞確認",
        type: "choice",
        prompt: "二段落目の it は何を指していますか。",
        options: [`${person}'s ${item}`, `the ${place}`, `${friend}'s lunch`],
        answer: 0,
        highlights: ["Can I see it?", "on it"],
        explain: `it は直前の ${item} を受けています。代名詞は近くの名詞に戻って確認します。`
      },
      {
        strategy: "時間順序",
        type: "choice",
        prompt: "本文の出来事の順番として正しいものはどれですか。",
        options: [`${person} sits during lunch, talks with ${friend}, then goes to the ${place}.`, `${person} goes to the ${place}, buys lunch, then meets ${friend}.`, `${friend} moves to town, opens lunch, then loses the ${item}.`],
        answer: 0,
        highlights: ["During lunch", "After school"],
        explain: "During lunch と After school が時間の合図です。"
      },
      {
        strategy: "根拠探し",
        type: "text",
        prompt: `${person} が最後に happy だった理由を、日本語または英語で短く書きましょう。`,
        keywords: [friend, "talk", "someone", "話"],
        sample: `${friend} と話せる人ができたから。`,
        highlights: ["because there was someone to talk with"],
        explain: "because の後ろに、気持ちの理由が直接書かれています。"
      }
    ]
  };
}

function buildGradeTwoLesson(topic) {
  const [title, goal, checked, rejected, action, key1, key2, key3] = topic;
  return {
    level: "中2 標準",
    title,
    heading: "接続語と理由を追って、話の流れを読む",
    focus: ["接続語チェック", "理由把握", "推論", "要約"],
    passage: [
      `Last month, our class started a project to ${goal}. First, we checked ${checked} for one week. The number was larger than we expected, so we knew that our class needed a better plan.`,
      `However, we did not choose the easiest rule. We did not simply tell everyone to ${rejected}. Some students had different needs, and a strict rule would not help them. Instead, we decided to ${action}.`,
      `Two weeks later, the situation became much better. Many students said they thought before acting. The project taught us that a small choice can make a big difference when many people do it together.`
    ],
    missions: [
      {
        strategy: "接続語チェック",
        type: "choice",
        prompt: "二段落目の However は、どんな流れを作っていますか。",
        options: ["目的は同じだが、単純で厳しい方法は選ばなかったと示す", "前の内容とまったく同じ例を足す", "プロジェクトが失敗したと示す"],
        answer: 0,
        highlights: ["However"],
        explain: "However は逆接です。問題意識から、別の方法へ視点が移っています。"
      },
      {
        strategy: "理由把握",
        type: "choice",
        prompt: "クラスが一番簡単なルールを選ばなかった理由はどれですか。",
        options: ["生徒にはそれぞれ違う事情があり、厳しいルールでは助けにならないから", "先生がプロジェクトを止めたから", "調査した数が予想より小さかったから"],
        answer: 0,
        highlights: ["Some students had different needs"],
        explain: "Some students had different needs が理由の中心です。"
      },
      {
        strategy: "推論",
        type: "choice",
        prompt: "本文から考えて、プロジェクトがうまくいった一番の理由はどれですか。",
        options: ["生徒が自分で考えて行動できる方法にしたから", "全員に同じ罰を与えたから", "調査を一日でやめたから"],
        answer: 0,
        highlights: ["thought before acting"],
        explain: "Instead の後の方法と、三段落目の結果をつなげて考えます。"
      },
      {
        strategy: "要約",
        type: "text",
        prompt: "本文の内容を一文で要約しましょう。日本語でも英語でもかまいません。",
        keywords: [key1, key2, key3, "project", "choice", "選択"],
        sample: `生徒が自分で考えて選ぶ方法で、${goal} ためのプロジェクトを成功させた話。`,
        highlights: ["a small choice can make a big difference"],
        explain: "目的、方法、結果を一文に入れるとよい要約になります。"
      }
    ]
  };
}

function buildGradeThreeLesson(topic) {
  const [title, image, idea, noticed, problem, result] = topic;
  return {
    level: "中3 入試準備",
    title,
    heading: "抽象的な英文で、筆者の主張を読む",
    focus: ["比喩理解", "対比発見", "要旨把握", "記述準備"],
    passage: [
      `When people think about ${image}, they often notice ${noticed} first. It is easy to see what is bright, loud, or close to us. But the parts we do not notice at first can also guide our understanding.`,
      `These hidden parts do not mean that nothing is happening. They give us time to look again and find what is important. In the same way, ${idea} can help us slow down, listen carefully, and choose better words or actions.`,
      `Today, many messages and decisions move quickly. Because of this speed, we sometimes ${problem}. ${image} and ${idea} remind us that thinking takes time. If we accept that time, we can make ${result}.`
    ],
    missions: [
      {
        strategy: "比喩理解",
        type: "choice",
        prompt: `本文では ${image} と何を重ねて説明していますか。`,
        options: [idea, "shopping on the Internet", "the history of sports"],
        answer: 0,
        highlights: ["In the same way"],
        explain: "In the same way は、前の具体例と後ろの抽象的な考えをつなぐ合図です。"
      },
      {
        strategy: "対比発見",
        type: "choice",
        prompt: "本文で対比されている見方として近いものはどれですか。",
        options: ["すぐに反応することと、考える時間を取ること", "明るい色と高い音", "買う人と売る人"],
        answer: 0,
        highlights: ["quickly", "thinking takes time"],
        explain: "quickly と thinking takes time の対比を押さえます。"
      },
      {
        strategy: "要旨把握",
        type: "choice",
        prompt: "本文全体の要旨として最も適切なものはどれですか。",
        options: ["見えにくい時間や間を大切にすると、よりよい考えや行動につながる。", "速く答える人だけが正しい判断をできる。", "芸術は学校生活と関係がない。"],
        answer: 0,
        highlights: [`make ${result}`],
        explain: `最終文の make ${result} が筆者の主張をまとめています。`
      },
      {
        strategy: "記述準備",
        type: "text",
        prompt: `Why can ${idea} be useful? 日本語または短い英語で答えましょう。`,
        keywords: ["slow", "listen", "choose", "考", "聞", "選"],
        sample: "It helps us slow down, listen carefully, and choose better words or actions.",
        highlights: ["slow down, listen carefully, and choose better words or actions"],
        explain: "二段落目の help us 以降が理由の根拠です。"
      }
    ]
  };
}

const lessons = {
  1: gradeOneTopics.map(buildGradeOneLesson),
  2: gradeTwoTopics.map(buildGradeTwoLesson),
  3: gradeThreeTopics.map(buildGradeThreeLesson)
};

const state = {
  grade: 1,
  lessonIndex: 0,
  missionIndex: 0,
  selectedAnswer: null,
  checked: false,
  scores: []
};

const els = {
  gradeTabs: document.querySelector("#gradeTabs"),
  lessonList: document.querySelector("#lessonList"),
  focusList: document.querySelector("#focusList"),
  lessonLevel: document.querySelector("#lessonLevel"),
  lessonTitle: document.querySelector("#lessonTitle"),
  skillScore: document.querySelector("#skillScore"),
  strategyStrip: document.querySelector("#strategyStrip"),
  passageHeading: document.querySelector("#passageHeading"),
  passage: document.querySelector("#passage"),
  missionProgress: document.querySelector("#missionProgress"),
  missionTitle: document.querySelector("#missionTitle"),
  strategyNote: document.querySelector("#strategyNote"),
  missionPrompt: document.querySelector("#missionPrompt"),
  answerArea: document.querySelector("#answerArea"),
  feedback: document.querySelector("#feedback"),
  checkButton: document.querySelector("#checkButton"),
  nextButton: document.querySelector("#nextButton"),
  resetButton: document.querySelector("#resetButton"),
  resultCard: document.querySelector("#resultCard"),
  resultTitle: document.querySelector("#resultTitle"),
  skillBreakdown: document.querySelector("#skillBreakdown"),
  resultNote: document.querySelector("#resultNote")
};

function currentLesson() {
  return lessons[state.grade][state.lessonIndex];
}

function currentMission() {
  return currentLesson().missions[state.missionIndex];
}

function resetLesson() {
  state.missionIndex = 0;
  state.selectedAnswer = null;
  state.checked = false;
  state.scores = [];
}

function renderGradeTabs() {
  els.gradeTabs.innerHTML = "";
  Object.keys(lessons).forEach((grade) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `grade-button${Number(grade) === state.grade ? " active" : ""}`;
    button.textContent = `中${grade}`;
    button.addEventListener("click", () => {
      state.grade = Number(grade);
      state.lessonIndex = 0;
      resetLesson();
      render();
    });
    els.gradeTabs.appendChild(button);
  });
}

function renderLessonList() {
  els.lessonList.innerHTML = "";
  lessons[state.grade].forEach((lesson, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `lesson-button${index === state.lessonIndex ? " active" : ""}`;
    button.innerHTML = `<strong>${index + 1}. ${lesson.title}</strong><span>${lesson.level}・${index + 1}/20・${lesson.focus.join(" / ")}</span>`;
    button.addEventListener("click", () => {
      state.lessonIndex = index;
      resetLesson();
      render();
    });
    els.lessonList.appendChild(button);
  });
}

function renderFocus() {
  els.focusList.innerHTML = "";
  currentLesson().focus.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    els.focusList.appendChild(li);
  });
}

function renderPassage() {
  const lesson = currentLesson();
  els.lessonLevel.textContent = lesson.level;
  els.lessonTitle.textContent = lesson.title;
  els.passageHeading.textContent = lesson.heading;
  els.passage.innerHTML = lesson.passage
    .map((paragraph, index) => `<p>${decorateParagraph(paragraph, index)}</p>`)
    .join("");
}

function decorateParagraph(text, index) {
  const mission = currentMission();
  const classByStrategy = {
    "タイトル予想": "mark-topic",
    "代名詞確認": "mark-link",
    "時間順序": "mark-link",
    "根拠探し": "mark-claim",
    "接続語チェック": "mark-link",
    "理由把握": "mark-claim",
    "推論": "mark-claim",
    "要約": "mark-claim",
    "比喩理解": "mark-topic",
    "対比発見": "mark-link",
    "要旨把握": "mark-claim",
    "記述準備": "mark-claim"
  };
  return (mission.highlights || []).reduce((paragraph, phrase) => {
    if (!phrase || !paragraph.includes(phrase)) return paragraph;
    return paragraph.replace(phrase, `<mark class="${classByStrategy[mission.strategy] || "mark-topic"}">${phrase}</mark>`);
  }, text);
}

function renderStrategies() {
  const lesson = currentLesson();
  els.strategyStrip.innerHTML = "";
  lesson.missions.forEach((mission, index) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `strategy-chip${index === state.missionIndex ? " active" : ""}`;
    chip.textContent = `${index + 1}. ${mission.strategy}`;
    chip.addEventListener("click", () => {
      state.missionIndex = index;
      state.selectedAnswer = null;
      state.checked = Boolean(state.scores[index]);
      renderMission();
      renderStrategies();
      renderPassage();
    });
    els.strategyStrip.appendChild(chip);
  });
}

function renderMission() {
  const lesson = currentLesson();
  const mission = currentMission();
  state.selectedAnswer = null;
  state.checked = Boolean(state.scores[state.missionIndex]);

  els.missionProgress.textContent = `${state.missionIndex + 1} / ${lesson.missions.length}`;
  els.missionTitle.textContent = mission.strategy;
  els.strategyNote.textContent = strategyGuides[mission.strategy] || "";
  els.missionPrompt.textContent = mission.prompt;
  els.feedback.className = "feedback";
  els.feedback.textContent = state.checked ? mission.explain : "本文のどこを見ればよいかを考えてから答えましょう。";
  els.nextButton.disabled = !state.checked;
  els.checkButton.disabled = state.checked;
  els.resultCard.hidden = state.scores.filter(Boolean).length < lesson.missions.length;
  renderAnswerInput(mission);
}

function renderAnswerInput(mission) {
  els.answerArea.innerHTML = "";
  if (mission.type === "choice") {
    mission.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "option-button";
      button.textContent = option;
      button.addEventListener("click", () => {
        if (state.checked) return;
        state.selectedAnswer = index;
        document.querySelectorAll(".option-button").forEach((item) => item.classList.remove("selected"));
        button.classList.add("selected");
      });
      els.answerArea.appendChild(button);
    });
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.className = "short-answer";
  textarea.placeholder = "ここに自分の答えを書きます";
  textarea.addEventListener("input", () => {
    state.selectedAnswer = textarea.value;
  });
  els.answerArea.appendChild(textarea);
}

function checkAnswer() {
  const mission = currentMission();
  let correct = false;

  if (mission.type === "choice") {
    correct = state.selectedAnswer === mission.answer;
  } else {
    const answer = String(state.selectedAnswer || "").toLowerCase();
    correct = mission.keywords.filter((word) => answer.includes(word.toLowerCase())).length >= 2;
  }

  state.checked = true;
  state.scores[state.missionIndex] = {
    strategy: mission.strategy,
    correct,
    points: correct ? 100 : 55
  };

  els.feedback.className = `feedback ${correct ? "correct" : "try"}`;
  els.feedback.textContent = correct
    ? `よく読めています。${mission.explain}`
    : `惜しいです。例: ${mission.sample || mission.options[mission.answer]}。${mission.explain}`;
  els.nextButton.disabled = false;
  els.checkButton.disabled = true;
  renderScore();
  renderResult();
}

function nextMission() {
  const lesson = currentLesson();
  if (state.missionIndex < lesson.missions.length - 1) {
    state.missionIndex += 1;
    renderMission();
    renderStrategies();
    renderPassage();
    return;
  }
  renderResult(true);
}

function renderScore() {
  const completedScores = state.scores.filter(Boolean);
  if (!completedScores.length) {
    els.skillScore.textContent = "0%";
    return;
  }
  const average = Math.round(completedScores.reduce((sum, item) => sum + item.points, 0) / completedScores.length);
  els.skillScore.textContent = `${average}%`;
}

function renderResult(forceShow = false) {
  const lesson = currentLesson();
  const completedScores = state.scores.filter(Boolean);
  const completed = completedScores.length >= lesson.missions.length;
  els.resultCard.hidden = !(completed || forceShow);
  if (!completed && !forceShow) return;

  const average = completedScores.length
    ? Math.round(completedScores.reduce((sum, item) => sum + item.points, 0) / completedScores.length)
    : 0;

  els.resultTitle.textContent = average >= 85 ? "読み方がかなり安定しています" : "次は根拠を探す速さを上げましょう";
  els.skillBreakdown.innerHTML = "";
  completedScores.forEach((score) => {
    const row = document.createElement("div");
    row.className = "skill-row";
    row.innerHTML = `<span>${score.strategy}</span><div class="meter"><span style="width: ${score.points}%"></span></div><strong>${score.points}</strong>`;
    els.skillBreakdown.appendChild(row);
  });
  els.resultNote.textContent = "次のレッスンでは、間違えた読み方を短く復習してから、新しい英文に入る設計にできます。";
}

function render() {
  renderGradeTabs();
  renderLessonList();
  renderFocus();
  renderPassage();
  renderStrategies();
  renderMission();
  renderScore();
  renderResult();
}

els.checkButton.addEventListener("click", checkAnswer);
els.nextButton.addEventListener("click", nextMission);
els.resetButton.addEventListener("click", () => {
  resetLesson();
  render();
});

render();

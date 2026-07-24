const today = new Date();
const pad = (n) => String(n).padStart(2, "0");
const dateKey = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
const cnDate = (date) => `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
const monthText = (date) => `${date.getFullYear()}年${date.getMonth() + 1}月`;
const weekText = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
const weekHeaderText = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"];

const seedTasks = [
  { text: "发布视频", done: false },
  { text: "复习高数知识点", done: false },
  { text: "健身 40 分钟", done: false },
  { text: "阅读论文一篇", done: false },
  { text: "完成实验分析", done: true, doneAt: "14:30" },
  { text: "整理今日笔记", done: true, doneAt: "20:10" }
];

const quotes = [
  "真正拉开差距的，往往不是爆发力，而是你愿意重复的那一点耐心。",
  "别急着证明自己很厉害，先证明自己很稳定。",
  "今天完成的小事，会在未来替你说话。",
  "你不需要一下子改变人生，只需要认真改变今天的一个动作。",
  "自律不是压迫自己，而是把选择权慢慢拿回来。",
  "低谷里的坚持很安静，但它最能塑造人。",
  "把目标写小一点，把行动做实一点，焦虑就会少一点。",
  "真正的进步，是你开始尊重那些不起眼的积累。",
  "别让情绪决定方向，让行动慢慢恢复秩序。",
  "每天留下一点证据，你会越来越相信自己。",
  "没有白费的认真，只有暂时看不见的沉淀。",
  "你可以慢，但不要让自己一直停在原地。",
  "越是普通的一天，越适合练习成为更好的自己。",
  "不要等状态完美，行动本身会把状态带回来。",
  "把注意力放回自己身上，是成长的开始。",
  "今天不需要赢过所有人，只需要比昨天更清醒一点。",
  "能长期坚持的计划，才是真正有力量的计划。",
  "别轻视微小的改变，生活通常就是被它们悄悄改写的。",
  "你认真过的每一天，都会成为未来的底气。",
  "先完成，再优化；先行动，再调整。",
  "你无法控制所有结果，但可以控制今天是否认真开始。",
  "别把一次失败当成结论，它只是一次反馈。",
  "真正的自信，来自你一次次兑现对自己的承诺。",
  "少一点空想，多一点记录，成长会变得具体。",
  "当你不知道做什么时，就先把手边的小事做好。",
  "坚持不是每天都热血，而是没热血时也愿意继续。",
  "你正在培养的习惯，终有一天会反过来保护你。",
  "别急着和别人比较，先把自己的节奏找回来。",
  "进步有时很慢，但慢不等于没有发生。",
  "今天的专注，是送给未来自己的礼物。",
  "先把生活整理出一个角落，心也会慢慢安静下来。",
  "真正有效的努力，通常朴素得不太好看。",
  "不要因为起点普通，就怀疑终点的可能。",
  "你越能管理小事，越能承受大事。",
  "把难事拆小，勇气就会变得够用。",
  "行动会减少恐惧，拖延只会放大想象。",
  "每天进步一点点，比偶尔拼命更可靠。",
  "别让完美主义伪装成拖延的理由。",
  "真正改变你的，是那些没人看见时的选择。",
  "你不必马上强大，但要开始变得可靠。",
  "把今天过稳，就是在给明天减负。",
  "焦虑的时候，先做一件能完成的小事。",
  "能坚持普通动作的人，最后会拥有不普通的结果。",
  "别急着否定自己，很多能力都是练出来的。",
  "今天多一点秩序，明天就少一点混乱。",
  "好的生活不是等来的，是一点点安排出来的。",
  "你的耐心，会在看不见的地方生根。",
  "先别追求惊艳，先追求持续。",
  "每一次认真复盘，都是下一次进步的入口。",
  "你愿意面对的问题，才有机会被解决。",
  "把情绪放一放，把事情往前推一推。",
  "别让短暂的疲惫，否定长期的方向。",
  "普通人最强的武器，是长期主义。",
  "今天少逃避一点，明天就多自由一点。",
  "你越愿意开始，机会越容易出现。",
  "真正的成长，常常发生在不舒服但可承受的地方。",
  "别等别人提醒，你的人生需要你主动管理。",
  "把想法落到纸上，把计划落到行动里。",
  "你不是没有时间，只是需要更清楚的优先级。",
  "能把简单事做好，本身就是一种能力。",
  "不怕走得慢，只怕一直换方向。",
  "你今天的克制，会变成明天的从容。",
  "自律不是冷冰冰的规则，而是对未来的照顾。",
  "每一个小目标完成后，都在重建你的信心。",
  "与其等待灵感，不如先给自己一个开始。",
  "别把困难想成墙，把它当成台阶。",
  "你认真生活的样子，本身就很有力量。",
  "减少抱怨，增加行动，局面就会慢慢改变。",
  "今天读过的书、做过的题、流过的汗，都不会消失。",
  "真正稳的人，不是没有情绪，而是不被情绪牵着走。",
  "从现在开始，也比继续等待更接近答案。",
  "给自己一点时间，很多东西会在坚持中清晰。",
  "不要小看一次早睡、一次复习、一次运动。",
  "当你愿意负责，生活就开始交还主动权。",
  "别怕重复，重复是能力成形的地方。",
  "保持学习的人，永远给自己留着新可能。",
  "今天的困难不是惩罚，是训练。",
  "把目标放远，把脚步放近。",
  "你不用每天都很厉害，但要每天都不放弃自己。",
  "真正的改变，往往从一个安静的决定开始。",
  "别让手机偷走你最清醒的时间。",
  "把注意力交给重要的事，人生会慢慢变轻。",
  "你能掌控的越具体，焦虑就越少。",
  "不要用想象中的失败，阻止现实中的尝试。",
  "今天的努力可能不起眼，但它正在改变你的惯性。",
  "先让自己动起来，答案会在路上变清楚。",
  "越是忙乱，越要守住一个简单习惯。",
  "你可以休息，但不要长期放弃。",
  "做一点是一点，完成比空想更有价值。",
  "把每天当作样本，观察自己，也调整自己。",
  "别怕承认不足，承认之后才有改进空间。",
  "坚持不是和别人较劲，是和旧习惯谈判。",
  "你今天投入的注意力，决定你明天拥有什么。",
  "生活不会因为计划漂亮而改变，只会因为行动真实而改变。",
  "别急着看结果，先确认方向和动作是对的。",
  "能安静地完成一件事，就是很好的开始。",
  "给重要的事留时间，也是在给自己留未来。",
  "你越认真对待当下，越不会害怕未来。",
  "真正的松弛，来自事情在一点点推进。",
  "每天清理一点混乱，人生就会多一点空间。",
  "不要追求一下子翻盘，先追求今天不失控。",
  "你可以普通地开始，但不要随便地结束。",
  "把每次失败都变成材料，而不是标签。",
  "真正属于你的能力，别人拿不走。",
  "与其责怪昨天，不如利用今天。",
  "清醒比热血更持久，节奏比冲动更可靠。",
  "每一次主动选择，都是在训练人生的方向盘。",
  "别让一时的懒散，偷走你长期想要的生活。",
  "你能坚持多久，很多时候比你开始多猛更重要。",
  "今天完成一件重要小事，就已经赢回一点主动权。",
  "把自己照顾好，不是退缩，是续航。",
  "你不需要向所有人解释，只需要把事情继续做下去。",
  "稳稳地变好，也是一种很高级的速度。",
  "真正的成长不是突然闪光，而是持续变亮。",
  "让行动成为答案，让时间给出证明。",
  "从一件小事开始，重新建立你和自己的信任。",
  "愿你今天比昨天更坚定，也更温和。"
];

const readings = [
  {
    title: "The Library at Midnight",
    en: "At midnight, the old library seemed almost alive. The lamps above the desks made small islands of light, while the shelves disappeared into darkness. Lina opened a book about explorers and found a note between two pages: \"Curiosity is a map, but patience is the journey.\" She smiled because the sentence felt strangely accurate. During the day, she often rushed from one task to another, anxious to prove that she was making progress. Yet in that quiet room, she realized that knowledge was not a race. It was a conversation with people who had lived, failed, observed, and tried again. When she finally left, the city was silent, but her mind felt bright.",
    zh: "午夜时分，那座老图书馆仿佛有了生命。桌上的灯形成一小片一小片光，书架则隐入黑暗。莉娜打开一本关于探险家的书，在两页之间发现一张纸条：“好奇心是地图，但耐心才是旅程。”她笑了，因为这句话出奇地准确。白天，她常常急着从一件事赶到另一件事，焦虑地想证明自己正在进步。但在那个安静的房间里，她意识到知识不是赛跑，而是与那些生活过、失败过、观察过、又重新尝试过的人对话。离开时，城市很安静，她的头脑却很明亮。"
  },
  {
    title: "A Message from the Future",
    en: "Milo found an email scheduled to arrive ten years later, but the sender was himself. It was not dramatic. There were no secret numbers, no warnings about disasters, no promise of sudden wealth. The message simply asked, \"Are you still doing the small things you once considered important?\" He stared at the screen for a long time. He had abandoned several plans because they looked ordinary: reading before sleep, saving a little money, exercising even on busy days. The future version of himself did not sound disappointed, only calm. That calmness was more powerful than pressure. Milo closed the laptop, put on his shoes, and went for a walk.",
    zh: "米洛收到一封设定在十年后送达的邮件，发件人竟然是他自己。邮件并不戏剧化，没有神秘数字，没有灾难警告，也没有突然致富的承诺。它只是问：“你还在做那些你曾经认为重要的小事吗？”他盯着屏幕看了很久。他曾放弃过几个计划，只因为它们看起来太普通：睡前阅读、存一点钱、忙碌时也运动。未来的自己听起来并不失望，只是平静。那种平静比压力更有力量。米洛合上电脑，穿上鞋，出门散步。"
  },
  {
    title: "The Quiet Experiment",
    en: "A psychology teacher gave her students an unusual assignment: for one week, they had to notice every moment when they wanted to complain, but say nothing for ten seconds. At first, the class thought it was easy. By Wednesday, they were surprised by how often irritation appeared. A slow elevator, a careless message, a rainy afternoon, a difficult paragraph; each tiny problem demanded attention. The ten-second pause did not make life perfect, but it created space. Some students laughed before they complained. Others chose a better sentence. The teacher explained that self-control is rarely heroic. More often, it is a small delay between impulse and action.",
    zh: "一位心理学老师给学生布置了一个特别的任务：一周内，每当他们想抱怨时，先沉默十秒。起初，全班都觉得这很简单。到了周三，他们惊讶地发现烦躁出现得如此频繁。慢吞吞的电梯、粗心的信息、下雨的下午、难懂的段落；每个小问题都在争夺注意力。十秒钟的停顿不会让生活变得完美，但它创造了空间。有些学生在抱怨前先笑了出来，有些人换了一种更好的说法。老师解释说，自控很少是英雄式的壮举，它更多时候只是冲动和行动之间的一点延迟。"
  },
  {
    title: "The Cafe Without Wi-Fi",
    en: "A new cafe opened near the university with a strange rule: no Wi-Fi. Many students entered, looked around, and immediately left. But those who stayed discovered something unusual. Without constant notifications, conversations became longer. People noticed the smell of roasted coffee, the sound of rain against the window, and the expressions on their friends' faces. One student, who usually struggled to finish essays, wrote three pages in an hour. Another finally read a letter from her grandmother. The owner said the rule was not against technology. It was a reminder that attention is valuable precisely because it can be stolen so easily.",
    zh: "大学附近开了一家新咖啡馆，规则很奇怪：没有 Wi-Fi。许多学生进来，看了一圈，立刻离开。但留下来的人发现了不一样的东西。没有不断弹出的通知，谈话变长了。人们注意到烘焙咖啡的香气、雨打窗户的声音，以及朋友脸上的表情。一个平时很难写完论文的学生，一个小时写了三页。另一个人终于读完了祖母寄来的信。店主说，这条规则并不是反对科技，而是在提醒人们：注意力之所以珍贵，正是因为它太容易被偷走。"
  },
  {
    title: "The Museum of Ordinary Things",
    en: "In a small town, there was a museum that collected ordinary objects: a cracked bowl, a bus ticket, a pair of worn gloves, and a key that no longer opened anything. Visitors first felt confused. Where were the famous paintings and ancient treasures? Then they read the labels. The bowl had belonged to a family that shared soup during a hard winter. The ticket was from a worker's first trip to the city. The gloves had protected a gardener's hands for twenty years. Slowly, people understood the purpose of the museum. It did not display luxury. It displayed evidence that ordinary life, when observed carefully, is full of meaning.",
    zh: "在一个小镇上，有一座收藏普通物品的博物馆：有裂纹的碗、一张公交车票、一副磨旧的手套，还有一把再也打不开任何门的钥匙。游客起初很困惑。著名画作和古代珍宝在哪里？随后他们读到了标签。那只碗属于一个曾在寒冬里一起喝汤的家庭；那张车票来自一位工人第一次进城；那副手套保护了一位园丁的双手二十年。慢慢地，人们理解了这座博物馆的意义。它展示的不是奢华，而是证明：普通生活只要被认真观察，就充满意义。"
  },
  {
    title: "A Small Rebellion",
    en: "Every morning, Nora used to check her phone before she got out of bed. The habit felt harmless, but it quietly decided the mood of her day. One Monday, she tried a small rebellion: she left the phone on the desk and opened the window first. The air was cool, and the street below was waking up slowly. For five minutes, nothing demanded her opinion, her reply, or her comparison. At first, the silence felt unfamiliar. Then it felt generous. Nora did not become a different person in a single morning, but she discovered a useful truth: the first attention of the day should belong to herself.",
    zh: "诺拉过去每天早上还没起床就先看手机。这个习惯似乎无害，却悄悄决定了她一天的情绪。一个周一，她尝试了一次小小的反抗：把手机留在桌上，先打开窗户。空气很凉，楼下的街道正慢慢醒来。五分钟里，没有任何东西要求她发表看法、立刻回复或进行比较。起初，安静让她不适应；后来，她觉得那是一种慷慨。诺拉并没有在一个早晨变成另一个人，但她发现了一个有用的事实：一天中最早的注意力，应该属于自己。"
  },
  {
    title: "Small Habits",
    en: "Small habits, when repeated consistently, can transform your life in extraordinary ways. It is not about doing everything perfectly, but about showing up every day and making a little progress. Over time, those tiny actions add up to something remarkable.",
    zh: "微小的习惯只要持续重复，就能以惊人的方式改变生活。重点不是把所有事情都做到完美，而是每天出现、每天前进一点点。随着时间积累，这些小行动会变成很了不起的成果。"
  },
  {
    title: "A Clear Morning",
    en: "A clear morning is a quiet invitation to begin again. Choose one important thing, give it your full attention, and let the rest wait. Progress becomes lighter when you stop carrying the whole future at once.",
    zh: "清晨像一次安静的邀请，让你重新开始。选择一件重要的事，全心投入，其它事情先放一放。当你不再一次性背负整个未来，进步就会变得轻一些。"
  },
  {
    title: "Keep Going",
    en: "Some days feel slow, but slow days still count. If you read one page, finish one task, or move your body for ten minutes, you are building trust with yourself. Keep going in a way you can repeat.",
    zh: "有些日子会很慢，但慢的日子也算数。读一页书、完成一个任务、活动十分钟，都是在建立对自己的信任。用一种可以重复的方式继续前进。"
  }
];
const featuredReadingCount = 6;

const defaultState = () => {
  const todayKey = dateKey(today);
  return {
    score: 8.5,
    tasks: seedTasks.map((task, index) => ({ id: crypto.randomUUID(), created: todayKey, ...task, order: index })),
    customHabits: [],
    habitLog: {},
    workouts: {
      [todayKey]: [
        { id: crypto.randomUUID(), name: "卧推", amount: "60kg x 10", note: "胸部训练" },
        { id: crypto.randomUUID(), name: "跑步", amount: "5km", note: "状态很好" }
      ]
    },
    studies: [
      { id: crypto.randomUUID(), date: todayKey, text: "阅读论文：C2Former" },
      { id: crypto.randomUUID(), date: todayKey, text: "学习 Python 资料器" },
      { id: crypto.randomUUID(), date: todayKey, text: "完成实验分析总结" }
    ],
    selectedSportDate: todayKey,
    selectedTaskDate: todayKey,
    selectedStudyDate: todayKey,
    homeWeekStart: dateKey(startOfWeek(today)),
    taskFilter: "todo",
    quoteIndex: 0,
    readingIndex: 0,
    dailyReadingDate: "",
    dailyReading: null,
    readingExpanded: false,
    translationVisible: false
  };
};

let state = loadState();
let currentView = "home";
let calendarCursor = new Date(parseLocalDate(state.selectedSportDate).getFullYear(), parseLocalDate(state.selectedSportDate).getMonth(), 1);

function loadState() {
  const saved = localStorage.getItem("growthPlannerState");
  const base = defaultState();
  if (!saved) return base;
  try {
    const parsed = JSON.parse(saved);
    const merged = { ...base, ...parsed };
    merged.customHabits = Array.isArray(parsed.customHabits) ? parsed.customHabits : [];
    merged.habitLog = parsed.habitLog && typeof parsed.habitLog === "object" ? parsed.habitLog : {};
    merged.workouts = normalizeWorkouts(merged.workouts);
    merged.selectedTaskDate ||= dateKey(today);
    merged.selectedStudyDate ||= dateKey(today);
    merged.homeWeekStart ||= dateKey(startOfWeek(today));
    return merged;
  } catch {
    return base;
  }
}

function normalizeWorkouts(workouts) {
  const normalized = {};
  Object.entries(workouts || {}).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      normalized[key] = value.map((entry) => ({
        id: entry.id || crypto.randomUUID(),
        name: entry.name || "运动",
        amount: entry.amount || "",
        note: entry.note || ""
      }));
      return;
    }
    if (typeof value === "string" && value.trim()) {
      normalized[key] = value
        .split("\n")
        .filter(Boolean)
        .map((line) => ({ id: crypto.randomUUID(), name: line, amount: "", note: "" }));
    }
  });
  return normalized;
}

function saveState() {
  localStorage.setItem("growthPlannerState", JSON.stringify(state));
}

function $(selector) {
  return document.querySelector(selector);
}

function $all(selector) {
  return Array.from(document.querySelectorAll(selector));
}

function on(selector, eventName, handler) {
  const element = $(selector);
  if (element) element.addEventListener(eventName, handler);
}

function startOfWeek(date) {
  const monday = new Date(date);
  const day = monday.getDay() || 7;
  monday.setDate(date.getDate() - day + 1);
  return monday;
}

function addDays(date, amount) {
  const next = new Date(date);
  next.setDate(date.getDate() + amount);
  return next;
}

function addMonths(date, amount) {
  const next = new Date(date);
  next.setMonth(date.getMonth() + amount);
  return next;
}

function isSameDate(a, b) {
  return dateKey(a) === dateKey(b);
}

function getWeekDays() {
  const monday = parseLocalDate(state.homeWeekStart);
  return Array.from({ length: 7 }, (_, index) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + index);
    return d;
  });
}

function updateTime() {
  const now = new Date();
  const time = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  $("#bigClock").textContent = time;
  $("#dateLine").textContent = `${cnDate(now)} ${weekText[now.getDay()]}`;
  const hour = now.getHours();
  $("#greeting").textContent = `${hour < 12 ? "早上好" : hour < 18 ? "下午好" : "晚上好"}，今天也在成为更好的自己`;
}

function render() {
  renderTasks();
  renderHabits();
  renderProgress();
  renderCalendar();
  renderWorkoutDetail();
  renderStudies();
  renderStudyExtras();
  renderStats();
  renderPeriods();
  saveState();
}

function renderProgress() {
  const dayKey = dateKey(today);
  const dayTasks = state.tasks.filter((task) => task.created === dayKey);
  const taskDone = dayTasks.filter((task) => task.done).length;
  const habitTotal = state.customHabits.length;
  const habitDone = state.customHabits.reduce((sum, habit) => sum + (state.habitLog[habit.id]?.[dayKey] ? 1 : 0), 0);
  const total = Math.max(dayTasks.length + habitTotal, 1);
  const done = taskDone + habitDone;
  const percent = Math.round((done / total) * 100);

  $("#progressPercent").textContent = `${percent}%`;
  $("#progressRing").style.setProperty("--deg", `${percent * 3.6}deg`);
  $("#progressCount").textContent = `${done} / ${total} 完成`;
  $("#progressBar").style.width = `${percent}%`;
  $("#scoreValue").textContent = state.score;
  $("#scoreInput").value = state.score;
  $("#stars").textContent = "★".repeat(Math.round(state.score)) + "☆".repeat(10 - Math.round(state.score));
}

function renderTasks() {
  const list = $("#taskList");
  const filter = state.taskFilter;
  const tasks = state.tasks
    .filter((task) => task.created === state.selectedTaskDate && (filter === "done" ? task.done : !task.done))
    .sort((a, b) => a.order - b.order);

  $("#taskFilterTitle").textContent = filter === "done" ? "已完成" : "待完成";
  $("#taskFilterCount").textContent = `${tasks.length}`;
  list.innerHTML = tasks.length
    ? tasks
        .map(
          (task) => `
          <button class="task-item ${task.done ? "done" : ""}" data-task-id="${task.id}" type="button">
            <span class="check">${task.done ? "✓" : ""}</span>
            <span class="task-text">${escapeHtml(task.text)}</span>
            ${task.doneAt ? `<span class="task-time">${task.doneAt}</span>` : ""}
            <span class="task-delete" data-task-delete="${task.id}" aria-label="删除任务">×</span>
          </button>`
        )
        .join("")
    : `<p class="empty">${filter === "done" ? "完成后会出现在这里，保留成就痕迹。" : "今天还没有待办，添加一个明确的小任务。"}</p>`;

  $all("[data-task-filter]").forEach((button) => button.classList.toggle("active", button.dataset.taskFilter === filter));
}

function renderHabits() {
  const rows = $("#habitRows");
  const days = getWeekDays();
  $("#weekHeader").innerHTML = `<span></span>${weekHeaderText
    .map((label, index) => `<button class="${dateKey(days[index]) === dateKey(today) ? "current" : ""}" data-week-date="${dateKey(days[index])}" type="button">${label}</button>`)
    .join("")}<span></span>`;

  if (!state.customHabits.length) {
    rows.innerHTML = `<p class="empty habit-empty">还没有习惯。先添加一个你真正想坚持的事情。</p>`;
    return;
  }

  rows.innerHTML = state.customHabits
    .map((habit) => {
      const dots = days
        .map((day) => {
          const key = dateKey(day);
          const done = Boolean(state.habitLog[habit.id]?.[key]);
          return `<button class="dot ${done ? "done" : ""} ${key === dateKey(today) ? "today" : ""}" data-habit="${habit.id}" data-date="${key}" aria-label="${habit.name} ${cnDate(day)}"></button>`;
        })
        .join("");
      return `<div class="habit-row">
        <span class="habit-name">${escapeHtml(habit.name)}</span>
        <div class="habit-dots">${dots}</div>
        <button class="habit-remove" data-remove-habit="${habit.id}" type="button" aria-label="删除习惯">×</button>
      </div>`;
    })
    .join("");
}

function renderCalendar() {
  const grid = $("#calendarGrid");
  const year = calendarCursor.getFullYear();
  const month = calendarCursor.getMonth();
  const first = new Date(year, month, 1);
  const start = new Date(first);
  start.setDate(first.getDate() - first.getDay());

  const cells = [];
  for (let i = 0; i < 42; i += 1) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const key = dateKey(d);
    const inMonth = d.getMonth() === month;
    const entries = state.workouts[key] || [];
    cells.push(`<button type="button" class="day ${inMonth ? "" : "muted"} ${entries.length ? "has-record" : ""} ${entries.length > 1 ? "star" : ""} ${key === state.selectedSportDate ? "selected" : ""}" data-sport-date="${key}">${d.getDate()}</button>`);
  }
  grid.innerHTML = cells.join("");

  const monthEntries = Object.entries(state.workouts).filter(([key, entries]) => key.startsWith(`${year}-${pad(month + 1)}-`) && entries.length);
  $("#monthWorkoutCount").textContent = `${monthEntries.length}`;
}

function renderWorkoutDetail() {
  const selected = parseLocalDate(state.selectedSportDate);
  $("#selectedSportDate").textContent = cnDate(selected);
  const entries = state.workouts[state.selectedSportDate] || [];
  $("#workoutDetail").innerHTML = entries.length
    ? entries
        .map(
          (entry) => `<div class="workout-entry">
            <span>${lineIcon(`${entry.name} ${entry.note}`)}</span>
            <div><strong>${escapeHtml(entry.name)}</strong>${entry.amount ? `<p>${escapeHtml(entry.amount)}</p>` : ""}${entry.note ? `<small>${escapeHtml(entry.note)}</small>` : ""}</div>
            <button class="workout-delete" data-workout-delete="${entry.id}" type="button" aria-label="删除运动记录">×</button>
          </div>`
        )
        .join("")
    : `<p class="empty">点“添加”，可以给这一天记录多项训练。</p>`;
}

function lineIcon(line) {
  if (line.includes("跑")) return "🏃";
  if (line.includes("胸") || line.includes("腿") || line.includes("背") || line.includes("推")) return "🏋";
  if (line.includes("瑜伽") || line.includes("拉伸")) return "🧘";
  return "↔";
}

function renderStudies() {
  const list = $("#studyList");
  const todayStudies = state.studies.filter((item) => item.date === state.selectedStudyDate);
  list.innerHTML = todayStudies.length
    ? todayStudies
        .map(
          (item) => `<div class="study-item">
            <span class="check" style="background: var(--green); border-color: var(--green)">✓</span>
            <span>${escapeHtml(item.text)}</span>
            <button class="study-delete" data-study-delete="${item.id}" type="button" aria-label="删除学习记录">×</button>
          </div>`
        )
        .join("")
    : `<p class="empty">写下今天完成的学习内容，像 done list 一样积累。</p>`;
}

function renderStudyExtras() {
  const reading = getTodayReading();
  const body = state.readingExpanded ? `<br><span>${escapeHtml(reading.en)}</span>` : "";
  $("#readingText").innerHTML = `<strong>${escapeHtml(reading.title)}</strong>${body}`;
  $("#translationText").textContent = reading.zh;
  $("#translationText").classList.toggle("hidden", !state.translationVisible);
  $("#toggleReading").textContent = state.readingExpanded ? "收起阅读⌃" : "展开阅读⌄";
  $("#toggleTranslation").textContent = state.translationVisible ? "收起翻译⌃" : "查看翻译⌄";
  $("#quoteText").textContent = quotes[state.quoteIndex % quotes.length];
}

function getTodayReading() {
  if (state.dailyReadingDate === dateKey(today) && state.dailyReading?.source === "curated" && state.dailyReading?.en) {
    return state.dailyReading;
  }
  return readings[state.readingIndex % featuredReadingCount];
}

async function refreshDailyReading() {
  const todayKey = dateKey(today);
  if (state.dailyReadingDate === todayKey && state.dailyReading?.source === "curated" && state.dailyReading?.en) return;
  const start = new Date(today.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((today - start) / 86400000);
  state.readingIndex = dayOfYear % featuredReadingCount;
  state.dailyReadingDate = todayKey;
  state.dailyReading = { ...readings[state.readingIndex], source: "curated" };
  state.readingExpanded = false;
  state.translationVisible = false;
  renderStudyExtras();
  saveState();
}

async function loadNextReading({ keepDate = false } = {}) {
  const todayKey = dateKey(today);
  state.readingIndex = (state.readingIndex + 1) % featuredReadingCount;
  state.dailyReadingDate = todayKey;
  state.dailyReading = { ...readings[state.readingIndex], source: "curated" };
  if (!keepDate) {
    state.readingExpanded = false;
    state.translationVisible = false;
  }
  renderStudyExtras();
  saveState();
}

function renderStats() {
  const monthPrefix = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-`;
  const doneTasks = state.tasks.filter((task) => task.done && task.created.startsWith(monthPrefix)).length;
  const workouts = Object.keys(state.workouts).filter((key) => key.startsWith(monthPrefix) && state.workouts[key].length).length;
  const studies = state.studies.filter((item) => item.date.startsWith(monthPrefix)).length;
  const weekHabitCount = state.customHabits.reduce((sum, habit) => sum + getSevenDayCount(habit.id), 0);

  $("#statDone").textContent = `${doneTasks}项`;
  $("#statStreak").textContent = `${getHabitStreak()}天`;
  $("#statWorkout").textContent = `${workouts}次`;
  $("#statStudy").textContent = `${studies}条`;
  $("#habitBadgeA").textContent = state.customHabits[0] ? `${state.customHabits[0].name} ${getSevenDayCount(state.customHabits[0].id)} 天` : "添加习惯后统计";
  $("#habitBadgeB").textContent = `七日打卡 ${weekHabitCount} 次`;
  $("#sportBadge").textContent = `本周运动 ${getWeekWorkoutCount()} 次`;
}

function renderPeriods() {
  const weekStart = parseLocalDate(state.homeWeekStart);
  const weekEnd = addDays(weekStart, 6);
  const taskDate = parseLocalDate(state.selectedTaskDate);
  const studyDate = parseLocalDate(state.selectedStudyDate);
  $("#homePeriod").textContent = `${weekStart.getMonth() + 1}/${weekStart.getDate()}-${weekEnd.getMonth() + 1}/${weekEnd.getDate()} ▾`;
  $("#taskPeriod").textContent = `${isSameDate(taskDate, today) ? "今天" : `${taskDate.getMonth() + 1}/${taskDate.getDate()} ${weekText[taskDate.getDay()]}`} ▾`;
  $("#sportPeriod").textContent = `${monthText(calendarCursor)} ▾`;
  $("#studyPeriod").textContent = `${isSameDate(studyDate, today) ? "今天" : `${studyDate.getMonth() + 1}/${studyDate.getDate()} ${weekText[studyDate.getDay()]}`} ▾`;
}

function getSevenDayCount(habitId) {
  return getWeekDays().reduce((count, d) => count + (state.habitLog[habitId]?.[dateKey(d)] ? 1 : 0), 0);
}

function getWeekWorkoutCount() {
  return getWeekDays().reduce((count, d) => count + ((state.workouts[dateKey(d)] || []).length ? 1 : 0), 0);
}

function getHabitStreak() {
  let streak = 0;
  for (let i = 0; i < 30; i += 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = dateKey(d);
    const anyDone = state.customHabits.some((habit) => state.habitLog[habit.id]?.[key]);
    if (anyDone) streak += 1;
    else break;
  }
  return streak;
}

function openWorkoutModal() {
  showModal(
    "添加运动记录",
    `<form id="workoutForm" class="modal-form">
      <label>训练项目<input id="workoutName" type="text" placeholder="例如：跑步、卧推、瑜伽" autocomplete="off" /></label>
      <label>数量/时长<input id="workoutAmount" type="text" placeholder="例如：5km、40分钟、60kg x 10" autocomplete="off" /></label>
      <label>备注<input id="workoutNote" type="text" placeholder="状态、部位、感受" autocomplete="off" /></label>
      <button type="submit">保存这一项</button>
    </form>`
  );
  $("#workoutName").focus();
  $("#workoutForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = $("#workoutName").value.trim();
    const amount = $("#workoutAmount").value.trim();
    const note = $("#workoutNote").value.trim();
    if (!name) return;
    state.workouts[state.selectedSportDate] ||= [];
    state.workouts[state.selectedSportDate].push({ id: crypto.randomUUID(), name, amount, note });
    $("#modal").close();
    render();
  });
}

function openTool(tool) {
  if (tool === "summary") {
    const done = state.tasks.filter((task) => task.created === state.selectedTaskDate && task.done);
    const study = state.studies.filter((item) => item.date === state.selectedStudyDate);
    const workout = state.workouts[state.selectedSportDate] || [];
    const habitNames = state.customHabits.filter((habit) => state.habitLog[habit.id]?.[dateKey(today)]).map((habit) => habit.name);
    showModal(
      "Done List 总结",
      `<p>今天你留下了这些完成记录：</p>
       <ul>
        <li>完成计划 ${done.length} 项：${done.map((task) => escapeHtml(task.text)).join("、") || "继续推进中"}</li>
        <li>学习记录 ${study.length} 条</li>
        <li>运动记录 ${workout.length} 项：${workout.map((entry) => escapeHtml(entry.name)).join("、") || "今天还没有记录"}</li>
        <li>习惯打卡：${habitNames.join("、") || "还没有打卡"}</li>
       </ul>
       <p>这些都是今天真实发生过的进步，会一直保留下来。</p>`
    );
  }
  if (tool === "quote") {
    state.quoteIndex = (state.quoteIndex + 1) % quotes.length;
    render();
    showModal("随机励志语录", `<p>${quotes[state.quoteIndex]}</p>`);
  }
  if (tool === "reading") {
    const reading = getTodayReading();
    showModal("英语短文", `<p><strong>${reading.title}</strong></p><p>${reading.en}</p><details><summary>查看翻译</summary><p>${reading.zh}</p></details>`);
  }
}

function daysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

function pickerBaseDate(scope) {
  if (scope === "home") return parseLocalDate(state.homeWeekStart);
  if (scope === "tasks") return parseLocalDate(state.selectedTaskDate);
  if (scope === "sport") return parseLocalDate(state.selectedSportDate);
  return parseLocalDate(state.selectedStudyDate);
}

function applyPickedDate(scope, date) {
  const key = dateKey(date);
  if (scope === "home") state.homeWeekStart = dateKey(startOfWeek(date));
  if (scope === "tasks") state.selectedTaskDate = key;
  if (scope === "study") state.selectedStudyDate = key;
  if (scope === "sport") {
    state.selectedSportDate = key;
    calendarCursor = new Date(date.getFullYear(), date.getMonth(), 1);
  }
  $("#modal").close();
  render();
}

function openDateWheel(scope) {
  const base = pickerBaseDate(scope);
  const currentYear = today.getFullYear();
  const years = Array.from({ length: 11 }, (_, index) => currentYear - 5 + index);
  let pickedYear = base.getFullYear();
  let pickedMonth = base.getMonth() + 1;
  let pickedDay = base.getDate();
  const titleMap = {
    home: "选择首页周日期",
    tasks: "选择任务日期",
    sport: "选择运动日期",
    study: "选择学习日期"
  };

  showModal(
    titleMap[scope] || "选择日期",
    `<form id="dateWheelForm" class="date-wheel-form">
      <div class="date-wheel">
        <section><span>年</span><div id="wheelYear" class="wheel-column" data-wheel="year"></div></section>
        <section><span>月</span><div id="wheelMonth" class="wheel-column" data-wheel="month"></div></section>
        <section><span>日</span><div id="wheelDay" class="wheel-column" data-wheel="day"></div></section>
      </div>
      <div class="date-wheel-actions">
        <button id="wheelToday" class="ghost-action" type="button">今天</button>
        <button class="small-action" type="submit">确定</button>
      </div>
    </form>`
  );

  const wheelData = {
    year: years.map((year) => ({ value: year, label: `${year}年` })),
    month: Array.from({ length: 12 }, (_, index) => ({ value: index + 1, label: `${index + 1}月` })),
    day: []
  };
  const wheelState = () => ({ year: pickedYear, month: pickedMonth, day: pickedDay });
  const setWheelState = (type, value) => {
    if (type === "year") pickedYear = value;
    if (type === "month") pickedMonth = value;
    if (type === "day") pickedDay = value;
    pickedDay = Math.min(pickedDay, daysInMonth(pickedYear, pickedMonth));
  };

  const scrollToPicked = (column, value, smooth = false) => {
    const item = column.querySelector(`[data-value="${value}"]`);
    if (!item) return;
    column.scrollTo({ top: item.offsetTop - 78, behavior: smooth ? "smooth" : "auto" });
  };

  const renderColumn = (type) => {
    const column = $(`#wheel${type[0].toUpperCase()}${type.slice(1)}`);
    const selected = wheelState()[type];
    if (type === "day") {
      wheelData.day = Array.from({ length: daysInMonth(pickedYear, pickedMonth) }, (_, index) => ({ value: index + 1, label: `${index + 1}日` }));
    }
    column.innerHTML = `<div class="wheel-spacer"></div>${wheelData[type]
      .map((item) => `<button class="wheel-item ${item.value === selected ? "active" : ""}" data-value="${item.value}" type="button">${item.label}</button>`)
      .join("")}<div class="wheel-spacer"></div>`;
    requestAnimationFrame(() => scrollToPicked(column, selected));
  };

  const syncColumn = (type, smooth = true) => {
    const column = $(`#wheel${type[0].toUpperCase()}${type.slice(1)}`);
    column.querySelectorAll(".wheel-item").forEach((item) => {
      item.classList.toggle("active", Number(item.dataset.value) === wheelState()[type]);
    });
    scrollToPicked(column, wheelState()[type], smooth);
  };

  ["year", "month", "day"].forEach(renderColumn);

  $all(".wheel-column").forEach((column) => {
    let scrollTimer;
    column.addEventListener("click", (event) => {
      const item = event.target.closest(".wheel-item");
      if (!item) return;
      const type = column.dataset.wheel;
      setWheelState(type, Number(item.dataset.value));
      if (type !== "day") renderColumn("day");
      ["year", "month", "day"].forEach((wheelType) => syncColumn(wheelType, true));
    });
    column.addEventListener("scroll", () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const type = column.dataset.wheel;
        const center = column.scrollTop + column.clientHeight / 2;
        const items = [...column.querySelectorAll(".wheel-item")];
        const closest = items.reduce((best, item) => {
          const itemCenter = item.offsetTop + item.offsetHeight / 2;
          const distance = Math.abs(itemCenter - center);
          return distance < best.distance ? { item, distance } : best;
        }, { item: items[0], distance: Infinity }).item;
        if (!closest) return;
        setWheelState(type, Number(closest.dataset.value));
        if (type !== "day") renderColumn("day");
        ["year", "month", "day"].forEach((wheelType) => syncColumn(wheelType, wheelType === type));
      }, 90);
    });
  });

  $("#wheelToday").addEventListener("click", () => {
    applyPickedDate(scope, today);
  });

  $("#dateWheelForm").addEventListener("submit", (event) => {
    event.preventDefault();
    applyPickedDate(scope, new Date(pickedYear, pickedMonth - 1, pickedDay));
  });
}

function showModal(title, body) {
  $("#modalTitle").textContent = title;
  $("#modalBody").innerHTML = body;
  $("#modal").showModal();
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);
}

function parseLocalDate(key) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function setView(viewName) {
  currentView = viewName;
  const shell = $(".phone-shell");
  shell.classList.toggle("view-home", viewName === "home");
  shell.classList.toggle("view-compact", viewName !== "home");
  $all(".tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.view === viewName));
  $all(".view").forEach((view) => view.classList.toggle("active", view.id === viewName));
}

function bindEvents() {
  $all(".tab").forEach((button) => button.addEventListener("click", () => setView(button.dataset.view)));

  on("#scoreInput", "input", (event) => {
    state.score = Number(event.target.value);
    render();
  });

  on("#habitForm", "submit", (event) => {
    event.preventDefault();
    const input = $("#habitInput");
    const name = input.value.trim();
    if (!name) return;
    const habit = { id: crypto.randomUUID(), name };
    state.customHabits.push(habit);
    state.habitLog[habit.id] = {};
    input.value = "";
    render();
  });

  on("#jumpToday", "click", () => {
    state.homeWeekStart = dateKey(startOfWeek(today));
    render();
    const dot = document.querySelector(`.dot.today`);
    dot?.focus();
  });

  on("#habitRows", "click", (event) => {
    const remove = event.target.closest("[data-remove-habit]");
    if (remove) {
      state.customHabits = state.customHabits.filter((habit) => habit.id !== remove.dataset.removeHabit);
      delete state.habitLog[remove.dataset.removeHabit];
      render();
      return;
    }
    const dot = event.target.closest("[data-habit]");
    if (!dot) return;
    state.habitLog[dot.dataset.habit] ||= {};
    state.habitLog[dot.dataset.habit][dot.dataset.date] = !state.habitLog[dot.dataset.habit][dot.dataset.date];
    render();
  });

  on("#weekHeader", "click", (event) => {
    const day = event.target.closest("[data-week-date]");
    if (!day) return;
    const firstHabit = state.customHabits[0];
    if (!firstHabit) return;
    state.habitLog[firstHabit.id] ||= {};
    state.habitLog[firstHabit.id][day.dataset.weekDate] = !state.habitLog[firstHabit.id][day.dataset.weekDate];
    render();
  });

  on("#taskForm", "submit", (event) => {
    event.preventDefault();
    const input = $("#taskInput");
    const text = input.value.trim();
    if (!text) return;
    state.tasks.push({ id: crypto.randomUUID(), text, done: false, created: state.selectedTaskDate, order: Date.now() });
    input.value = "";
    state.taskFilter = "todo";
    render();
  });

  on("#taskList", "click", (event) => {
    const remove = event.target.closest("[data-task-delete]");
    if (remove) {
      state.tasks = state.tasks.filter((entry) => entry.id !== remove.dataset.taskDelete);
      render();
      return;
    }
    const item = event.target.closest("[data-task-id]");
    if (!item) return;
    const task = state.tasks.find((entry) => entry.id === item.dataset.taskId);
    task.done = !task.done;
    task.doneAt = task.done ? `${pad(new Date().getHours())}:${pad(new Date().getMinutes())}` : "";
    render();
  });

  $all("[data-task-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      state.taskFilter = button.dataset.taskFilter;
      render();
    });
  });

  on("#calendarGrid", "click", (event) => {
    const day = event.target.closest("[data-sport-date]");
    if (!day) return;
    state.selectedSportDate = day.dataset.sportDate;
    const d = parseLocalDate(state.selectedSportDate);
    calendarCursor = new Date(d.getFullYear(), d.getMonth(), 1);
    render();
  });

  on("#addWorkout", "click", openWorkoutModal);

  on("#workoutDetail", "click", (event) => {
    const button = event.target.closest("[data-workout-delete]");
    if (!button) return;
    state.workouts[state.selectedSportDate] = (state.workouts[state.selectedSportDate] || []).filter((entry) => entry.id !== button.dataset.workoutDelete);
    if (!state.workouts[state.selectedSportDate].length) delete state.workouts[state.selectedSportDate];
    render();
  });

  on("#studyForm", "submit", (event) => {
    event.preventDefault();
    const input = $("#studyInput");
    const text = input.value.trim();
    if (!text) return;
    state.studies.unshift({ id: crypto.randomUUID(), date: state.selectedStudyDate, text });
    input.value = "";
    render();
  });

  on("#studyList", "click", (event) => {
    const button = event.target.closest("[data-study-delete]");
    if (!button) return;
    state.studies = state.studies.filter((item) => item.id !== button.dataset.studyDelete);
    render();
  });

  on("#toggleReading", "click", () => {
    state.readingExpanded = !state.readingExpanded;
    render();
  });

  on("#toggleTranslation", "click", () => {
    state.translationVisible = !state.translationVisible;
    render();
  });

  on("#newReading", "click", async () => {
    $("#newReading").textContent = "加载中";
    $("#newReading").disabled = true;
    await loadNextReading();
    $("#newReading").textContent = "换一篇";
    $("#newReading").disabled = false;
  });

  on("#newQuote", "click", () => openTool("quote"));
  $all("[data-tool]").forEach((button) => button.addEventListener("click", () => openTool(button.dataset.tool)));
  on("#backupButton", "click", () => {
    showModal("数据备份", `<pre>${escapeHtml(JSON.stringify(state, null, 2))}</pre>`);
  });

  $all("[data-period-prev]").forEach((button) => {
    button.addEventListener("click", () => shiftPeriod(button.dataset.periodPrev, -1));
  });
  $all("[data-period-next]").forEach((button) => {
    button.addEventListener("click", () => shiftPeriod(button.dataset.periodNext, 1));
  });
  $all("[data-period-picker]").forEach((button) => {
    button.addEventListener("click", () => openDateWheel(button.dataset.periodPicker));
  });
  $all(".period-control").forEach((control) => {
    let touchStartX = 0;
    let touchStartY = 0;
    control.addEventListener(
      "touchstart",
      (event) => {
        const touch = event.touches[0];
        touchStartX = touch.clientX;
        touchStartY = touch.clientY;
      },
      { passive: true }
    );
    control.addEventListener(
      "touchend",
      (event) => {
        const touch = event.changedTouches[0];
        const dx = touch.clientX - touchStartX;
        const dy = touch.clientY - touchStartY;
        if (Math.abs(dx) < 36 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
        const prev = control.querySelector("[data-period-prev]");
        const next = control.querySelector("[data-period-next]");
        if (dx > 0 && prev) shiftPeriod(prev.dataset.periodPrev, -1);
        if (dx < 0 && next) shiftPeriod(next.dataset.periodNext, 1);
      },
      { passive: true }
    );
  });
}

function shiftPeriod(scope, direction) {
  if (scope === "home") {
    state.homeWeekStart = dateKey(addDays(parseLocalDate(state.homeWeekStart), direction * 7));
  }
  if (scope === "tasks") {
    state.selectedTaskDate = dateKey(addDays(parseLocalDate(state.selectedTaskDate), direction));
  }
  if (scope === "study") {
    state.selectedStudyDate = dateKey(addDays(parseLocalDate(state.selectedStudyDate), direction));
  }
  if (scope === "sport") {
    calendarCursor = addMonths(calendarCursor, direction);
    const selected = parseLocalDate(state.selectedSportDate);
    if (selected.getFullYear() !== calendarCursor.getFullYear() || selected.getMonth() !== calendarCursor.getMonth()) {
      state.selectedSportDate = dateKey(new Date(calendarCursor.getFullYear(), calendarCursor.getMonth(), 1));
    }
  }
  render();
}

bindEvents();
setView("home");
updateTime();
render();
refreshDailyReading();
setInterval(updateTime, 1000);

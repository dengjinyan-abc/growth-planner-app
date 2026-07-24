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
  "你今天的努力，决定了你明天的高度。",
  "别急着完美，先稳定地出现。",
  "真正的成长，是把普通的一天认真过完。",
  "把计划做小，把行动做实，结果会自己长出来。",
  "每天留下一点证据，你会慢慢相信自己。"
];

const readings = [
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
    readingIndex: 0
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
  $("#clockSmall").textContent = time;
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
  const weekKeys = getWeekDays().map(dateKey);
  const weekTasks = state.tasks.filter((task) => weekKeys.includes(task.created));
  const taskDone = weekTasks.filter((task) => task.done).length;
  const habitTotal = state.customHabits.length * weekKeys.length;
  const habitDone = state.customHabits.reduce((sum, habit) => {
    return sum + weekKeys.reduce((count, key) => count + (state.habitLog[habit.id]?.[key] ? 1 : 0), 0);
  }, 0);
  const total = Math.max(weekTasks.length + habitTotal, 1);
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
  const reading = readings[state.readingIndex % readings.length];
  $("#readingText").innerHTML = `<strong>${reading.title}</strong><br>${reading.en}`;
  $("#translationText").textContent = reading.zh;
  $("#quoteText").textContent = quotes[state.quoteIndex % quotes.length];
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
    state.readingIndex = (state.readingIndex + 1) % readings.length;
    render();
    const reading = readings[state.readingIndex];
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

  on("#toggleTranslation", "click", () => {
    $("#translationText").classList.toggle("hidden");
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
setInterval(updateTime, 1000);

const dimensions = {
  insight: {
    name: "洞察",
    role: "洞察者",
    summary: "你擅长越过表面现象，看见真正的问题。别人还在讨论症状时，你往往已经开始寻找背后的原因。",
    values: ["研究与分析", "用户洞察", "策略判断", "复杂问题拆解"],
    drains: ["只要求服从、不允许追问原因", "长期重复执行却看不到全局"],
    directions: [
      ["职业方向", "策略 / 研究 / 咨询", "在信息混乱的地方提炼判断，帮助团队做对选择。"],
      ["副业切口", "行业分析与诊断", "从熟悉行业的小型分析、复盘或一对一诊断开始。"],
      ["能力产品", "框架与方法论", "把你反复使用的分析过程整理成模板、课程或工具。"]
    ],
    action: "找一位正被某个工作问题困扰的朋友，用 30 分钟帮他梳理问题。不要急着给建议，只输出一页“真正的问题可能是什么”，并请他评价是否有启发。"
  },
  expression: {
    name: "表达",
    role: "翻译者",
    summary: "你能把脑海里的东西说清楚，也能把复杂内容变得容易理解。你的价值常常发生在“大家终于听懂了”的那一刻。",
    values: ["内容表达", "知识转译", "演示说服", "品牌叙事"],
    drains: ["有想法却长期没有表达出口", "只看数量、不在乎内容是否被理解"],
    directions: [
      ["职业方向", "内容 / 培训 / 品牌", "把专业信息转化为清晰、有影响力的内容。"],
      ["副业切口", "写作与表达辅导", "为个人或团队优化文章、演示、课程和表达结构。"],
      ["能力产品", "专栏或微型课程", "围绕一个熟悉主题，持续输出能让人听懂的内容。"]
    ],
    action: "选一个你熟悉、别人常觉得复杂的话题，用 500 字或 3 分钟语音讲清楚。发给三位目标读者，只问一个问题：“哪一段让你突然听懂了？”"
  },
  connection: {
    name: "连接",
    role: "连接者",
    summary: "你很容易理解不同人的需要，并让合适的人彼此靠近。你创造的价值不只在关系本身，更在关系促成的新机会。",
    values: ["关系建立", "需求理解", "资源撮合", "社群经营"],
    drains: ["长期独自工作且缺少真实互动", "把人只当作数字和资源的环境"],
    directions: [
      ["职业方向", "商务 / 招聘 / 客户成功", "在理解人与促成合作中创造可衡量的价值。"],
      ["副业切口", "资源对接与顾问", "围绕熟悉领域，帮助供需双方找到彼此。"],
      ["能力产品", "垂直社群", "聚集一群有共同问题的人，提供筛选、连接和服务。"]
    ],
    action: "列出最近三位向你求助的人，找出他们需求的共同点。试着连接其中两个人，或为其中一人介绍一个真正合适的资源，并记录你促成了什么结果。"
  },
  creation: {
    name: "创造",
    role: "开创者",
    summary: "你习惯从空白处开始，看到新的可能，并把零散灵感变成一个有形的雏形。你需要的不是标准答案，而是创造空间。",
    values: ["概念创意", "产品构思", "从零到一", "体验设计"],
    drains: ["每一步都有固定模板、没有自主空间", "长期维护别人定义好的旧方案"],
    directions: [
      ["职业方向", "产品 / 创意 / 设计", "在不确定中提出新方案，并快速做出可讨论的原型。"],
      ["副业切口", "创意方案与制作", "从一个明确需求出发，交付看得见的新概念或作品。"],
      ["能力产品", "数字产品", "把反复出现的灵感做成模板、工具、内容产品。"]
    ],
    action: "挑一个你反复抱怨“应该有更好办法”的小问题，在七天内做出最粗糙的解决方案。不要完善，只找三个人真实试用并观察他们是否愿意继续用。"
  },
  drive: {
    name: "推进",
    role: "推进者",
    summary: "你能让停在讨论里的事情真正向前走。面对模糊和阻力，你更容易抓住关键动作、调动资源并完成交付。",
    values: ["项目推进", "目标达成", "资源调度", "现场决策"],
    drains: ["反复讨论却迟迟不做决定", "责任模糊、结果与个人贡献脱节"],
    directions: [
      ["职业方向", "运营 / 项目 / 销售", "承担明确目标，在约束下推动团队拿到结果。"],
      ["副业切口", "项目陪跑", "帮助拖延或混乱的个人与小团队建立节奏、完成交付。"],
      ["能力产品", "执行工作坊", "把你的推进节奏整理成短周期挑战或陪跑服务。"]
    ],
    action: "找一个搁置超过两周的小项目，把它拆成七天内能交付的最小结果。邀请一位相关者共同完成，并记录你用了什么方法让事情重新启动。"
  },
  system: {
    name: "系统化",
    role: "架构者",
    summary: "你会自然地整理混乱、建立秩序，让事情不再依赖某个人硬撑。别人看到一堆细节，你更容易看见结构和流程。",
    values: ["流程设计", "效率优化", "知识管理", "标准建立"],
    drains: ["长期救火却没有机会修复根因", "规则随意变化且无人维护秩序"],
    directions: [
      ["职业方向", "流程 / 数据 / 组织效能", "把复杂协作变成稳定、可复制的系统。"],
      ["副业切口", "效率与流程整理", "为个人或小团队梳理工作流、知识库和操作规范。"],
      ["能力产品", "模板与自动化", "把常见工作流程封装成模板、表格或自动化工具。"]
    ],
    action: "找一个身边人每周都在重复、又容易出错的流程，用一页图或一个模板重新整理。让对方实际使用一次，并观察它节省了多少时间。"
  }
};

const baseQuestions = [
  { context: "朋友说想换个活法", text: "他讲了半天，却说不清自己到底怎么了。你更可能怎么回应？", options: [["追问几句，帮他找出真正卡住的地方", "insight"], ["把他刚才的话重新说一遍，让他听清自己", "expression"], ["想起一个经历相似的人，介绍他们聊聊", "connection"], ["和他定一个这周就能试的小动作", "drive"]] },
  { context: "几个人临时约着出门", text: "大家在群里聊了很久，时间地点还没定。你通常会做什么？", options: [["问清每个人最在意什么，再找交集", "connection"], ["发一条消息，把现有选择讲明白", "expression"], ["直接提议一个时间地点，请大家确认", "drive"], ["做个清单，把路线、花费和安排放一起", "system"]] },
  { context: "刚迷上一个新东西", text: "不管是咖啡、运动还是一款软件，你通常怎么入门？", options: [["到处查资料，先弄懂门道和原理", "insight"], ["边学边发给朋友，讲讲自己的发现", "expression"], ["找同好或懂行的人一起玩", "connection"], ["直接动手，做出第一个自己的版本", "creation"]] },
  { context: "家里有一处一直很乱", text: "某天你终于看不下去了，最可能怎么处理？", options: [["先想清楚为什么总会乱，东西是不是太多", "insight"], ["重新分类，给每样东西定一个位置", "system"], ["想到一个原来没试过的收纳办法", "creation"], ["先扔掉或归位一批，今天就让它变好", "drive"]] },
  { context: "别人向你求助", text: "哪一种事情，你身边的人比较自然地会来问你？", options: [["帮他把一件纠结的事想明白", "insight"], ["帮他把话写顺、说清楚", "expression"], ["帮他找一个人或靠谱的信息来源", "connection"], ["帮他把混乱的东西整理好", "system"]] },
  { context: "一起做一件小事", text: "几个人要办聚会、搬家或准备礼物时，你最常自然接手哪一块？", options: [["想一个让人眼前一亮的点子", "creation"], ["把要做的事情列出来、安排顺序", "system"], ["招呼大家、照顾不同人的感受", "connection"], ["催进度、补缺口，确保最后真的完成", "drive"]] },
  { context: "听到一段复杂的说明", text: "别人讲得绕来绕去时，你脑子里最容易冒出什么？", options: [["等等，他真正想解决的是什么？", "insight"], ["其实一句话就能说明白", "expression"], ["要不我画个图或换个新方式呈现", "creation"], ["能不能直接先做第一步？", "drive"]] },
  { context: "突然多出半天空闲", text: "没有人安排你时，哪件事更容易让你不知不觉投入进去？", options: [["研究一个最近好奇的问题", "insight"], ["做点原来没有的新东西", "creation"], ["约人见面或和朋友聊很久", "connection"], ["收拾好一件拖了很久的事", "drive"]] },
  { context: "手机或电脑越来越乱", text: "照片、文件、收藏堆在一起时，你更像下面哪一种？", options: [["会忍不住分组、命名，建立一套规则", "system"], ["会找工具，想办法一次处理掉", "drive"], ["会重新设计一套更顺手的用法", "creation"], ["先判断哪些东西以后真的还有用", "insight"]] },
  { context: "朋友之间闹了别扭", text: "两边都来跟你说自己的委屈，你通常会怎样？", options: [["很快听出他们真正介意的不是同一件事", "insight"], ["找到一种双方都比较听得进去的说法", "expression"], ["让两边都感觉被理解，再找机会缓和", "connection"], ["推动他们尽快说开，别一直拖着", "drive"]] },
  { context: "同一件麻烦反复出现", text: "第三次碰到同样的问题，你更可能做什么？", options: [["做个模板或固定办法，下次直接照着用", "system"], ["换一种完全不同的办法试试", "creation"], ["告诉相关的人怎么做会更简单", "expression"], ["直接把问题的源头处理掉", "drive"]] },
  { context: "回想一次被真心感谢", text: "对方最可能因为什么对你说“幸好有你”？", options: [["我终于知道自己真正的问题在哪了", "insight"], ["你一说，我一下子就懂了", "expression"], ["没有你，我们可能根本不会认识", "connection"], ["你居然真的把它做出来了", "creation"], ["这件事拖这么久，终于被你搞定了", "drive"], ["你整理完以后，所有人都方便多了", "system"]] }
];

const followUpPool = {
  insight: [{ context: "再确认一下 · 洞察", text: "朋友讲一件烦心事时，哪种情况更像你？", options: [["他还没讲完，我已经感觉到事情不只是表面那样", "insight", 2], ["我会先想办法让他心情好一点", "connection"], ["我会直接问他接下来准备怎么办", "drive"]] }],
  expression: [{ context: "再确认一下 · 表达", text: "家人问你一个他完全不懂的问题，你通常怎么解释？", options: [["换成他熟悉的例子，直到他点头说懂了", "expression", 2], ["把靠谱资料找出来给他看", "insight"], ["直接帮他把这件事处理好", "drive"]] }],
  connection: [{ context: "再确认一下 · 连接", text: "聚会里有个人一直插不上话，你比较可能怎么做？", options: [["自然地把话题递给他，让他加入进来", "connection", 2], ["不刻意打扰，他也许更喜欢安静", "insight"], ["提议大家一起玩个游戏", "creation"]] }],
  creation: [{ context: "再确认一下 · 创造", text: "生活里缺一个顺手的东西时，你更可能怎样？", options: [["自己拼一个、改一个，先试试看", "creation", 2], ["认真比较后买一个最合适的", "insight"], ["问朋友都在用什么", "connection"]] }],
  drive: [{ context: "再确认一下 · 推进", text: "搬家当天事情一团乱时，你更像哪一种？", options: [["先抓最要紧的几件，一件件让大家动起来", "drive", 2], ["先重新分箱、标记，免得之后更乱", "system"], ["先照顾每个人的状态，别让气氛崩掉", "connection"]] }],
  system: [{ context: "再确认一下 · 系统化", text: "家里人总忘记同一件事，你更可能怎么解决？", options: [["设一个固定位置、提醒或简单规则，以后不用记", "system", 2], ["这次再提醒他一下就好", "connection"], ["干脆替他把事情做完", "drive"]] }]
};

const state = { phase: "base", index: 0, questions: baseQuestions, answers: [], followUps: [] };
const screens = [...document.querySelectorAll(".screen")];
let currentResult = null;

function showScreen(id) {
  screens.forEach((screen) => screen.classList.toggle("is-active", screen.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function calculateScores(answerList = state.answers) {
  const scores = Object.fromEntries(Object.keys(dimensions).map((key) => [key, 0]));
  const opportunities = Object.fromEntries(Object.keys(dimensions).map((key) => [key, 0]));
  const questions = state.followUps.length ? [...baseQuestions, ...state.followUps] : baseQuestions;

  questions.forEach((question) => {
    question.options.forEach(([, dimension, weight = 1]) => {
      opportunities[dimension] += weight;
    });
  });
  answerList.forEach((answer) => { if (answer) scores[answer.dimension] += answer.weight || 1; });

  return Object.fromEntries(
    Object.keys(scores).map((key) => [key, opportunities[key] ? scores[key] / opportunities[key] : 0])
  );
}

function rankedDimensions() {
  return Object.entries(calculateScores()).sort((a, b) => b[1] - a[1]);
}

function buildFollowUps() {
  const leaders = rankedDimensions().slice(0, 4).map(([key]) => key);
  state.followUps = leaders.flatMap((key) => followUpPool[key]);
}

function renderQuestion() {
  const question = state.questions[state.index];
  const total = state.questions.length;
  document.getElementById("phase-label").textContent = state.phase === "base" ? "直觉初测" : "能力追问";
  document.getElementById("question-number").textContent = state.index + 1;
  document.getElementById("question-total").textContent = total;
  document.getElementById("progress-bar").style.width = `${((state.index + 1) / total) * 100}%`;
  document.getElementById("question-context").textContent = question.context;
  document.getElementById("question-text").textContent = question.text;
  document.getElementById("back-button").style.visibility = state.phase === "base" && state.index === 0 ? "hidden" : "visible";

  const answers = document.getElementById("answers");
  answers.innerHTML = "";
  const existing = state.answers[state.phase === "base" ? state.index : baseQuestions.length + state.index];
  question.options.forEach(([label, dimension, weight = 1], optionIndex) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.dataset.key = String.fromCharCode(65 + optionIndex);
    button.textContent = label;
    if (existing?.optionIndex === optionIndex) button.classList.add("is-selected");
    button.addEventListener("click", () => selectAnswer({ dimension, weight, optionIndex }));
    answers.appendChild(button);
  });
  const skipButton = document.createElement("button");
  skipButton.type = "button";
  skipButton.className = "skip-answer";
  skipButton.textContent = "这个场景不像我，跳过 →";
  skipButton.addEventListener("click", skipAnswer);
  answers.appendChild(skipButton);
  const stage = document.getElementById("question-stage");
  stage.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 300, easing: "ease-out" });
}

function selectAnswer(answer) {
  const offset = state.phase === "base" ? 0 : baseQuestions.length;
  state.answers[offset + state.index] = answer;
  document.querySelectorAll(".answer-button").forEach((button, index) => button.classList.toggle("is-selected", index === answer.optionIndex));
  window.setTimeout(advanceQuestion, 180);
}

function skipAnswer() {
  const offset = state.phase === "base" ? 0 : baseQuestions.length;
  state.answers[offset + state.index] = null;
  advanceQuestion();
}

function advanceQuestion() {
  if (state.index < state.questions.length - 1) {
    state.index += 1;
    renderQuestion();
  } else if (state.phase === "base") {
    buildFollowUps();
    showScreen("transition-screen");
  } else {
    renderResult();
    showScreen("result-screen");
  }
}

function goBack() {
  if (state.index > 0) {
    state.index -= 1;
    renderQuestion();
    return;
  }
  if (state.phase === "followup") {
    state.phase = "base";
    state.questions = baseQuestions;
    state.index = baseQuestions.length - 1;
    renderQuestion();
  }
}

function renderResult(rankedOverride = null) {
  const ranked = rankedOverride || rankedDimensions();
  const [primaryKey] = ranked[0];
  const [secondaryKey] = ranked[1];
  const primary = dimensions[primaryKey];
  const secondary = dimensions[secondaryKey];
  const maxScore = Math.max(...ranked.map(([, score]) => score), 1);

  document.getElementById("result-title").textContent = primary.role;
  document.getElementById("role-combo").textContent = `${primary.role} × ${secondary.role}`;
  document.getElementById("result-summary").textContent = `${primary.summary} 同时，你的${secondary.name}能力让这种价值不只停留在想法里。你不必把所有事都做得一样好，更值得寻找一个能同时使用这两种能力的位置。`;

  document.getElementById("strength-list").innerHTML = ranked.slice(0, 3).map(([key, score]) => {
    const percentage = Math.round(62 + (score / maxScore) * 34);
    return `<div class="strength-item"><span class="strength-name">${dimensions[key].name}</span><div class="strength-bar"><i style="width:${percentage}%"></i></div><span class="strength-score">${percentage}</span></div>`;
  }).join("");

  document.getElementById("value-list").innerHTML = [...new Set([...primary.values, ...secondary.values])].slice(0, 6).map((item) => `<span>${item}</span>`).join("");
  document.getElementById("drain-list").innerHTML = [...new Set([...primary.drains, ...secondary.drains])].slice(0, 4).map((item) => `<li>${item}</li>`).join("");

  const directions = [primary.directions[0], secondary.directions[1], primary.directions[2]];
  document.getElementById("direction-list").innerHTML = directions.map(([type, title, description]) => `<article class="direction-card"><span>${type}</span><h3>${title}</h3><p>${description}</p></article>`).join("");
  document.getElementById("action-text").textContent = primary.action;
  currentResult = { ranked, primaryKey, secondaryKey };

  try {
    localStorage.setItem("effortless-result", JSON.stringify({ ranked, completedAt: new Date().toISOString() }));
    const story = rankedOverride ? "" : localStorage.getItem("effortless-story") || "";
    document.getElementById("story-input").value = story;
    showEvidence(story);
  } catch (_) { /* The report still works when storage is unavailable. */ }
}

function showEvidence(story) {
  const card = document.getElementById("evidence-card");
  card.hidden = !story;
  document.getElementById("evidence-text").textContent = story ? `“${story}”` : "";
}

function getShareUrl() {
  const url = new URL(window.location.href);
  const topKeys = currentResult.ranked.slice(0, 3).map(([key]) => key);
  url.hash = `result=${topKeys.join(",")}`;
  return url.toString();
}

function getShareText() {
  const primary = dimensions[currentResult.primaryKey];
  const secondary = dimensions[currentResult.secondaryKey];
  return `我的自然优势角色是「${primary.role} × ${secondary.role}」。我最容易创造价值的能力是：${currentResult.ranked.slice(0, 3).map(([key]) => dimensions[key].name).join("、")}。`;
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const input = document.createElement("textarea");
  input.value = text;
  document.body.appendChild(input);
  input.select();
  document.execCommand("copy");
  input.remove();
}

async function shareResult() {
  const message = document.getElementById("share-message");
  const shareData = { title: "我的个人赚钱说明书", text: getShareText(), url: getShareUrl() };
  try {
    if (navigator.share) {
      await navigator.share(shareData);
      message.textContent = "分享面板已打开。";
    } else {
      await copyText(`${shareData.text}\n${shareData.url}`);
      message.textContent = "结果文字和链接已复制。";
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      await copyText(`${shareData.text}\n${shareData.url}`);
      message.textContent = "分享面板不可用，结果已复制。";
    }
  }
}

function drawWrappedText(context, text, x, y, maxWidth, lineHeight, maxLines = Infinity) {
  let line = "";
  let lineCount = 0;
  for (const character of text) {
    const testLine = line + character;
    if (context.measureText(testLine).width > maxWidth && line) {
      context.fillText(line, x, y + lineCount * lineHeight);
      line = character;
      lineCount += 1;
      if (lineCount >= maxLines) return y + lineCount * lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line && lineCount < maxLines) {
    context.fillText(line, x, y + lineCount * lineHeight);
    lineCount += 1;
  }
  return y + lineCount * lineHeight;
}

function createPosterBlob() {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1440;
  const context = canvas.getContext("2d");
  const primary = dimensions[currentResult.primaryKey];
  const secondary = dimensions[currentResult.secondaryKey];
  const top = currentResult.ranked.slice(0, 3);

  context.fillStyle = "#f2eee4";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#1d1b17";
  context.fillRect(72, 72, 936, 8);
  context.fillStyle = "#b53a28";
  context.fillRect(72, 112, 74, 74);
  context.fillStyle = "#f2eee4";
  context.font = '700 36px "Songti SC", serif';
  context.textAlign = "center";
  context.fillText("轻", 109, 164);
  context.textAlign = "left";
  context.fillStyle = "#1d1b17";
  context.font = '700 34px "Songti SC", serif';
  context.fillText("轻而易举", 172, 161);
  context.fillStyle = "#716b60";
  context.font = '24px "PingFang SC", sans-serif';
  context.fillText("我的个人赚钱说明书", 72, 262);

  context.fillStyle = "#b53a28";
  context.font = '700 112px "Songti SC", serif';
  context.fillText(primary.role, 68, 395);
  context.fillStyle = "#1d1b17";
  context.font = '32px "Songti SC", serif';
  context.fillText(`${primary.role} × ${secondary.role}`, 72, 452);

  context.strokeStyle = "rgba(29,27,23,.25)";
  context.beginPath();
  context.moveTo(72, 508);
  context.lineTo(1008, 508);
  context.stroke();
  context.fillStyle = "#716b60";
  context.font = '22px "PingFang SC", sans-serif';
  context.fillText("我最自然的三项能力", 72, 566);

  top.forEach(([key], index) => {
    const x = 72 + index * 306;
    context.fillStyle = index === 0 ? "#b53a28" : "#1d1b17";
    context.fillRect(x, 604, 282, 132);
    context.fillStyle = "#f2eee4";
    context.font = '700 40px "Songti SC", serif';
    context.fillText(dimensions[key].name, x + 24, 671);
    context.font = '20px "PingFang SC", sans-serif';
    context.fillText(`0${index + 1}`, x + 24, 708);
  });

  context.fillStyle = "#1d1b17";
  context.font = '38px "Songti SC", serif';
  const summaryEnd = drawWrappedText(context, primary.summary, 72, 820, 910, 62, 4);
  context.fillStyle = "#b53a28";
  context.font = '700 22px "PingFang SC", sans-serif';
  context.fillText("我的七天小实验", 72, summaryEnd + 60);
  context.fillStyle = "#1d1b17";
  context.font = '28px "Songti SC", serif';
  drawWrappedText(context, primary.action, 72, summaryEnd + 112, 910, 46, 4);

  context.fillStyle = "#b53a28";
  context.fillRect(0, 1364, 1080, 76);
  context.fillStyle = "#f2eee4";
  context.font = '22px "PingFang SC", sans-serif';
  context.fillText("找到那些你以为很普通，别人却愿意为之付费的能力", 72, 1412);
  return new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
}

async function downloadPoster() {
  const blob = await createPosterBlob();
  if (!blob) return;
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `轻而易举-${dimensions[currentResult.primaryKey].role}.png`;
  link.click();
  URL.revokeObjectURL(link.href);
  document.getElementById("share-message").textContent = "结果海报已生成。";
}

function restoreSharedResult() {
  const match = window.location.hash.match(/^#result=([a-z,]+)$/);
  if (!match) return;
  const sharedKeys = match[1].split(",").filter((key, index, keys) => dimensions[key] && keys.indexOf(key) === index);
  if (sharedKeys.length < 2) return;
  const remainingKeys = Object.keys(dimensions).filter((key) => !sharedKeys.includes(key));
  const ranked = [...sharedKeys, ...remainingKeys].map((key, index) => [key, Math.max(0.1, 1 - index * 0.15)]);
  renderResult(ranked);
  showScreen("result-screen");
}

function restart() {
  state.phase = "base";
  state.index = 0;
  state.questions = baseQuestions;
  state.answers = [];
  state.followUps = [];
  history.replaceState(null, "", window.location.pathname + window.location.search);
  showScreen("welcome-screen");
}

document.getElementById("start-button").addEventListener("click", () => { showScreen("quiz-screen"); renderQuestion(); });
document.getElementById("back-button").addEventListener("click", goBack);
document.getElementById("continue-button").addEventListener("click", () => {
  state.phase = "followup";
  state.questions = state.followUps;
  state.index = 0;
  showScreen("quiz-screen");
  renderQuestion();
});
document.getElementById("restart-button").addEventListener("click", restart);
document.getElementById("print-button").addEventListener("click", () => window.print());
document.getElementById("share-button").addEventListener("click", shareResult);
document.getElementById("download-button").addEventListener("click", downloadPoster);
document.getElementById("save-story").addEventListener("click", () => {
  const story = document.getElementById("story-input").value.trim();
  const message = document.getElementById("save-message");
  if (!story) {
    message.textContent = "先写下一段真实经历，再保存。";
    return;
  }
  try { localStorage.setItem("effortless-story", story); } catch (_) { /* Keep the interaction usable without storage. */ }
  showEvidence(story);
  message.textContent = "已保存。这是比测试分数更重要的一条能力证据。";
});

restoreSharedResult();

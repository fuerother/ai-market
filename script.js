const USER_NEED_FORM_URL = "";
const TOOL_RECOMMEND_FORM_URL = "";
const JOIN_US_FORM_URL = "";

const tools = [
  {
    name: "Kimi",
    category: "通用助手",
    price: "免费/部分付费",
    description: "适合长文档阅读、资料总结、写作辅助和研究整理。",
    url: "https://www.kimi.com/",
    reason: "长文本处理能力强，适合办公、学习和资料分析场景。",
    tags: ["长文档", "写作", "总结"],
  },
  {
    name: "豆包",
    category: "通用助手",
    price: "免费/部分付费",
    description: "适合日常问答、写作、翻译、创作和轻量办公。",
    url: "https://www.doubao.com/",
    reason: "普通用户上手门槛低，覆盖场景广。",
    tags: ["问答", "写作", "创作"],
  },
  {
    name: "通义千问",
    category: "通用助手",
    price: "免费/部分付费",
    description: "适合办公、学习、文档阅读、PPT、代码和多模态任务。",
    url: "https://tongyi.aliyun.com/",
    reason: "阿里系 AI 助手，适合工作和学习场景。",
    tags: ["办公", "学习", "PPT"],
  },
  {
    name: "秘塔 AI 搜索",
    category: "AI搜索",
    price: "免费/部分付费",
    description: "适合搜索资料、整理信息、查找报告、学术资料和引用来源。",
    url: "https://metaso.cn/",
    reason: "适合用户从“找答案”进入 AI 工具使用。",
    tags: ["搜索", "资料", "研究"],
  },
  {
    name: "WPS AI",
    category: "办公提效",
    price: "免费/会员权益",
    description: "适合文档写作、PPT、表格、PDF 阅读和办公场景处理。",
    url: "https://platform.wps.cn/",
    reason: "办公用户熟悉度高，适合放在首页作为强场景工具。",
    tags: ["文档", "PPT", "表格"],
  },
  {
    name: "Gamma",
    category: "PPT演示",
    price: "免费/部分付费",
    description: "适合快速生成演示文稿、网页和文档型内容。",
    url: "https://gamma.app/",
    reason: "AI 生成 PPT 场景明确，普通用户容易理解。",
    tags: ["PPT", "演示", "网页"],
  },
  {
    name: "即梦 AI",
    category: "图片视频",
    price: "免费/部分付费",
    description: "适合 AI 图片生成、视频生成、局部重绘和视觉创作。",
    url: "https://jimeng.jianying.com/",
    reason: "适合承接 AI 图片和视频创作需求。",
    tags: ["图片", "视频", "创作"],
  },
  {
    name: "剪映",
    category: "视频创作",
    price: "免费/部分付费",
    description: "适合视频剪辑、AI 成片、AI 配音、图文成片和短视频制作。",
    url: "https://www.capcut.cn/",
    reason: "短视频创作用户熟悉度高，适合自媒体场景。",
    tags: ["视频", "剪辑", "成片"],
  },
];

const extraTools = [
  {
    name: "超级简历 WonderCV",
    category: "求职简历",
    price: "免费/部分付费",
    description: "适合制作中文简历、优化简历表达、选择简历模板和导出简历。",
    url: "https://www.wondercv.com/",
    reason: "简历场景明确，适合求职用户快速生成和优化简历。",
    tags: ["简历", "求职", "模板"],
  },
  {
    name: "简单简历 EasyCV",
    category: "求职简历",
    price: "免费/部分付费",
    description: "适合在线制作简历、AI 润色简历、简历翻译和简历内容优化。",
    url: "https://easycv.cn/",
    reason: "适合和超级简历一起作为简历工具候选，后续可做对比测评。",
    tags: ["简历", "润色", "求职"],
  },
  {
    name: "飞书妙记",
    category: "会议纪要",
    price: "免费/部分付费",
    description: "适合会议录音转文字、视频音频转录、会议纪要整理。",
    url: "https://www.feishu.cn/product/minutes",
    reason: "办公会议场景高频，适合做会议纪要类工具推荐。",
    tags: ["会议", "转写", "纪要"],
  },
  {
    name: "讯飞听见",
    category: "语音转写",
    price: "免费/部分付费",
    description: "适合录音转文字、视频转文字、字幕生成和会议内容整理。",
    url: "https://www.iflyrec.com/",
    reason: "语音识别和会议转写场景成熟，适合办公用户。",
    tags: ["录音", "转文字", "字幕"],
  },
  {
    name: "Reditor 红薯编辑器",
    category: "自媒体创作",
    price: "免费/部分付费",
    description: "适合小红书笔记编辑、AI 文案生成、违禁词检测和内容排版。",
    url: "https://reditorapp.com/",
    reason: "小红书创作场景明确，适合自媒体用户验证。",
    tags: ["小红书", "文案", "排版"],
  },
  {
    name: "ProcessOn",
    category: "思维导图",
    price: "免费/部分付费",
    description: "适合制作思维导图、流程图、组织结构图、甘特图等图形内容。",
    url: "https://www.processon.com/",
    reason: "办公和学习场景都常用，适合做 AI 思维导图/流程图工具候选。",
    tags: ["思维导图", "流程图", "办公"],
  },
  {
    name: "Canva 可画",
    category: "设计创作",
    price: "免费/部分付费",
    description: "适合制作海报、社媒图、PPT、封面图、Logo 和视觉素材。",
    url: "https://www.canva.cn/",
    reason: "普通用户容易理解，适合设计和自媒体场景。",
    tags: ["设计", "海报", "社媒图"],
  },
  {
    name: "讯飞智作",
    category: "配音视频",
    price: "免费/部分付费",
    description: "适合 AI 配音、虚拟主播、短视频配音和数字人视频制作。",
    url: "https://www.xfzhizuo.cn/",
    reason: "适合短视频、配音、虚拟人等创作场景。",
    tags: ["配音", "虚拟人", "短视频"],
  },
  {
    name: "必剪",
    category: "视频创作",
    price: "免费/部分付费",
    description: "适合 B 站创作者进行视频剪辑、口播成片、素材匹配和基础视频制作。",
    url: "https://bcut.bilibili.cn/",
    reason: "适合年轻创作者和 B 站内容创作场景。",
    tags: ["视频", "B站", "剪辑"],
  },
  {
    name: "通义灵码",
    category: "编程开发",
    price: "免费/部分付费",
    description: "适合代码生成、智能问答、代码补全、多文件修改和开发辅助。",
    url: "https://lingma.aliyun.com/",
    reason: "适合开发者场景，可以作为 AI 编程工具候选。",
    tags: ["编程", "代码", "开发"],
  },
  {
    name: "CodeGeeX",
    category: "编程开发",
    price: "免费/部分付费",
    description: "适合代码补全、代码生成、自然语言生成代码和开发辅助。",
    url: "https://codegeex.cn/",
    reason: "适合和通义灵码一起做 AI 编程工具对比。",
    tags: ["代码", "补全", "开发"],
  },
  {
    name: "扣子 Coze",
    category: "智能体平台",
    price: "免费/部分付费",
    description: "适合创建 AI 智能体、工作流、插件和知识库应用。",
    url: "https://www.coze.cn/",
    reason: "适合收集个人创作者的智能体和工作流，符合 AI-Market 后续共创方向。",
    tags: ["智能体", "工作流", "创作者"],
  },
  {
    name: "腾讯元器",
    category: "智能体平台",
    price: "免费/部分付费",
    description: "适合零代码创建智能体、工作流应用，并接入腾讯生态分发。",
    url: "https://yuanqi.tencent.com/",
    reason: "适合个人和团队快速创建智能体，后续可作为创作者工具来源。",
    tags: ["智能体", "低代码", "腾讯生态"],
  },
];

tools.push(...extraTools);

const rankings = [
  {
    rank: 1,
    name: "Kimi",
    reason: "长文档与资料总结",
    url: "https://www.kimi.com/",
  },
  {
    rank: 2,
    name: "豆包",
    reason: "日常问答与内容创作",
    url: "https://www.doubao.com/",
  },
  {
    rank: 3,
    name: "秘塔 AI 搜索",
    reason: "资料检索与答案整理",
    url: "https://metaso.cn/",
  },
  {
    rank: 4,
    name: "WPS AI",
    reason: "办公文档与 PPT",
    url: "https://platform.wps.cn/",
  },
  {
    rank: 5,
    name: "Gamma",
    reason: "AI 演示文稿生成",
    url: "https://gamma.app/",
  },
];

const compareArticles = [
  {
    title: "Kimi、豆包、通义千问：普通用户该怎么选？",
    category: "通用助手",
    summary: "从上手难度、办公能力、长文本处理和日常使用场景进行对比。",
    message: "工具对比内容正在整理中，后续会补充真实测试结果。",
    url: "articles/kimi-doubao-qwen.html",
  },
  {
    title: "AI PPT 工具怎么选：WPS AI 和 Gamma 哪个更适合你？",
    category: "PPT",
    summary: "从生成效果、编辑体验、中文场景和导出能力进行对比。",
    message: "PPT 工具测评正在准备中。",
    url: "articles/wps-ai-vs-gamma.html",
  },
  {
    title: "AI 搜索和普通搜索有什么不同？以秘塔 AI 搜索为例",
    category: "AI搜索",
    summary: "看看 AI 搜索在资料整理、答案结构和引用来源方面的优势与限制。",
    message: "AI 搜索测评正在准备中。",
    url: "articles/ai-search-vs-traditional-search.html",
  },
];

const avoidArticles = [
  {
    title: "新手使用 AI 工具最容易踩的 3 个坑",
    type: "避坑指南",
    summary: "AI 工具不是越多越好，也不是越贵越好。先避开常见误区，比盲目尝鲜更重要。",
    message: "避坑内容正在整理中。",
    url: "articles/ai-tools-beginner-pitfalls.html",
  },
  {
    title: "付费前先看：AI 工具购买注意事项",
    type: "消费提醒",
    summary: "先确认免费额度、导出限制、会员权益、退款规则和是否适合自己的场景。",
    message: "消费提醒内容正在整理中。",
  },
  {
    title: "AI 工具不是越多越好，先看它能不能解决你的问题",
    type: "真实反馈",
    summary: "避免为了尝鲜开太多会员，先从明确任务和高频场景开始使用。",
    message: "真实反馈内容正在整理中。",
  },
];

const toolLinkPendingMessage = "工具链接准备中。";
const toolRatingStoragePrefix = "ai-market-tool-rating-";

function getToolRating(toolName) {
  return localStorage.getItem(`${toolRatingStoragePrefix}${toolName}`) || "";
}

function simplifyToolTag(tag) {
  const tagMap = {
    长文档: "文档",
    资料总结: "总结",
    自媒体创作: "自媒体",
    思维导图: "导图",
    编程开发: "编程",
  };
  return tagMap[tag] || tag;
}

function renderTools() {
  const toolsGrid = document.querySelector("#toolsGrid");
  const featuredTools = tools.slice(0, 8);
  toolsGrid.innerHTML = featuredTools
    .map((tool) => {
      const rating = getToolRating(tool.name);
      return `
        <article class="tool-card">
          <div class="tool-meta">
            <span class="tag">${tool.category}</span>
            <span class="tag price">${tool.price}</span>
          </div>
          <h3>${tool.name}</h3>
          <p>${tool.description}</p>
          <div class="tool-tags">
            ${tool.tags.slice(0, 3).map((tag) => `<span class="tool-tag">${simplifyToolTag(tag)}</span>`).join("")}
          </div>
          <div class="card-actions">
            <button class="small-btn primary-action" type="button" data-tool-url="${tool.url}">去使用</button>
            <button class="small-btn" type="button" data-scroll="#avoid">看反馈</button>
          </div>
          <div class="tool-rating" aria-label="${tool.name} 轻评价">
            <button class="rating-btn helpful ${rating === "helpful" ? "is-selected" : ""}" type="button" data-rating="helpful" data-tool-name="${tool.name}">👍 好用</button>
            <button class="rating-btn pitfall ${rating === "pitfall" ? "is-selected" : ""}" type="button" data-rating="pitfall" data-tool-name="${tool.name}">👎 踩坑</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderRankings() {
  const rankingList = document.querySelector("#rankingList");
  rankingList.innerHTML = rankings
    .map(
      (item) => `
        <li class="ranking-item" data-tool-url="${item.url}" role="button" tabindex="0">
          <span class="rank-number">#${String(item.rank).padStart(2, "0")}</span>
          <span class="rank-content">
            <strong>${item.name}</strong>
            <span>${item.reason}</span>
          </span>
        </li>
      `
    )
    .join("");
}

function renderArticles(selector, items, typeKey) {
  const list = document.querySelector(selector);
  list.innerHTML = items
    .map(
      (article) => `
        <button class="article-card" type="button" ${article.url ? `data-article-url="${article.url}"` : `data-message="${article.message}"`}>
          <span class="article-copy">
            <strong>${article.title}</strong>
            <span>${article.summary}</span>
          </span>
          <span class="tag ${selector === "#avoidList" ? "price" : ""}">${article[typeKey]}</span>
        </button>
      `
    )
    .join("");
}

function scrollToTarget(selector) {
  const target = document.querySelector(selector);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function openFormOrNotify(url, fallbackMessage) {
  const formUrl = url.trim();
  if (formUrl) {
    window.open(formUrl, "_blank", "noopener,noreferrer");
    return;
  }

  alert(fallbackMessage);
  scrollToTarget("#join");
}

function openToolUrl(url) {
  const toolUrl = url.trim();
  if (!toolUrl) {
    alert(toolLinkPendingMessage);
    return;
  }

  window.open(toolUrl, "_blank", "noopener,noreferrer");
}

function setToolRating(button) {
  const toolName = button.dataset.toolName;
  const rating = button.dataset.rating;
  if (!toolName || !rating) {
    return;
  }

  localStorage.setItem(`${toolRatingStoragePrefix}${toolName}`, rating);

  const ratingGroup = button.closest(".tool-rating");
  ratingGroup.querySelectorAll(".rating-btn").forEach((item) => item.classList.remove("is-selected"));
  button.classList.add("is-selected");

  if (rating === "helpful") {
    alert("感谢反馈！后续我们会根据用户评价调整工具推荐。");
    return;
  }

  alert("感谢提醒！如果方便，可以通过下方反馈入口补充这个工具哪里不好用。");
  scrollToTarget("#join");
}

function bindInteractions() {
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (event) => {
    const messageButton = event.target.closest("[data-message]");
    const articleLinkButton = event.target.closest("[data-article-url]");
    const scrollButton = event.target.closest("[data-scroll]");
    const aiGuideButton = event.target.closest("[data-action='ai-guide']");
    const formButton = event.target.closest("[data-form]");
    const toolLinkButton = event.target.closest("[data-tool-url]");
    const ratingButton = event.target.closest("[data-rating]");
    const discussionButton = event.target.closest("[data-discussion]");
    const navLink = event.target.closest(".nav-links a");

    if (messageButton) {
      alert(messageButton.dataset.message);
    }

    if (articleLinkButton) {
      window.location.href = articleLinkButton.dataset.articleUrl;
    }

    if (scrollButton) {
      scrollToTarget(scrollButton.dataset.scroll);
    }

    if (aiGuideButton) {
      alert("AI 导购功能正在建设中。你可以先通过下方反馈入口告诉我们你的需求。");
      scrollToTarget("#join");
    }

    if (toolLinkButton) {
      openToolUrl(toolLinkButton.dataset.toolUrl || "");
    }

    if (ratingButton) {
      setToolRating(ratingButton);
    }

    if (discussionButton) {
      alert("AI 工具讨论广场正在建设中，你可以先通过下方反馈入口提交想法。");
      scrollToTarget("#join");
    }

    if (formButton) {
      const formType = formButton.dataset.form;
      const formMap = {
        need: [USER_NEED_FORM_URL, "用户需求收集表准备中，可以先收藏页面，稍后再试。"],
        recommend: [TOOL_RECOMMEND_FORM_URL, "工具推荐表准备中，可以先收藏页面，稍后再试。"],
        join: [JOIN_US_FORM_URL, "共创参与表准备中，可以先收藏页面，稍后再试。"],
      };
      openFormOrNotify(...formMap[formType]);
    }

    if (navLink && navLinks.classList.contains("is-open")) {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  document.querySelector("#searchForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const searchValue = document.querySelector("#toolSearch").value.trim();
    if (!searchValue) {
      alert("请输入你想用 AI 做什么。");
      return;
    }

    alert("我们正在根据你的需求整理工具推荐。你也可以通过下方反馈入口告诉我们更具体的需求。");
    scrollToTarget("#join");
  });

  document.querySelector("#rankingList").addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }

    const rankingItem = event.target.closest("[data-tool-url]");
    if (!rankingItem) {
      return;
    }

    event.preventDefault();
    openToolUrl(rankingItem.dataset.toolUrl || "");
  });
}

renderTools();
renderRankings();
renderArticles("#compareList", compareArticles, "category");
renderArticles("#avoidList", avoidArticles, "type");
bindInteractions();

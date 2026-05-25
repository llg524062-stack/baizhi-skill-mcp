const ASSET = 'baizhi-workbench-react/public/assets';

const STORE_SKILLS = __STORE_SKILLS__;

const MCP_PLAZA_TOOLS = __MCP_PLAZA_TOOLS__;

const CREATED_SKILLS_INITIAL = __CREATED_SKILLS__;

const CATEGORY_THEME = {
  法律咨询: { accent: '#6366F1', bg: 'rgba(99, 102, 241, 0.1)', emoji: '⚖️' },
  开发: { accent: '#165DFF', bg: 'rgba(22, 93, 255, 0.1)', emoji: '💻' },
  财务分析: { accent: '#10B981', bg: 'rgba(16, 185, 129, 0.1)', emoji: '📊' },
  办公: { accent: '#F59E0B', bg: 'rgba(245, 158, 11, 0.1)', emoji: '📋' },
  其他: { accent: '#8B5CF6', bg: 'rgba(139, 92, 246, 0.1)', emoji: '✨' },
};

const SKILL_EMOJI = {
  'legal-contract-review': '⚖️',
  'legal-case-search': '📚',
  'dev-code-review': '🔍',
  'dev-api-doc': '📄',
  'dev-sql-optimizer': '🗄️',
  'finance-report': '📈',
  'finance-budget': '💰',
  'office-meeting': '📝',
  'office-email': '✉️',
  'office-weekly': '📅',
  'other-translate': '🌐',
  'other-data-viz': '📉',
  'created-custom-1': '📡',
};

const ASSET_SOURCE_TABS = ['全部', '我创建的', '我安装的'];
const DEFAULT_AGENT_ID = 'ac9df273572a49dc93d6f1d483ae3317';
const AGENT_RUN_BASE = 'https://www.100wiser.com/index';
const STORE_CATEGORIES = ['全部', '法律咨询', '开发', '财务分析', '办公', '其他'];
const PLAZA_TYPE_TABS = ['全部', 'Skill', 'MCP'];
const PLAZA_CATEGORY_TABS = ['全部', '开发', '财务', '办公', '法律咨询', '其他'];
const SKILL_TO_PLAZA_CAT = { 法律咨询: '法律咨询', 开发: '开发', 财务分析: '财务', 办公: '办公', 其他: '其他' };

const EMOJI_GROUPS = [
  { label: '办公', emojis: ['📋', '📝', '📅', '📊', '📈', '📉', '📌', '📎', '✉️', '🗂️'] },
  { label: '技术', emojis: ['💻', '🔍', '🗄️', '⚙️', '🔧', '🛠️', '🧩', '🔌', '🤖', '🧠'] },
  { label: '商业', emojis: ['💰', '📡', '🎯', '🚀', '💡', '⚖️', '📚', '🌐', '✨', '🔥'] },
  { label: '常用', emojis: ['📄', '📁', '📂', '🎨', '🎬', '🎵', '🏆', '⭐', '❤️', '✅'] },
];

const PLATFORM_AGENTS = [
  {
    id: 'agent-ppt',
    name: 'AI智绘 PPT',
    category: '互联网办公',
    description: '一键极速生成，AI 深度赋能内容构思与视觉设计',
    modeLabel: 'Multi-Agent',
    publishStatus: '已发布至百智平台',
    publishStatusTone: 'green',
    editor: 'Agent_造梦师',
    lastEdited: '2026-05-24 10:54:23',
  },
  {
    id: 'agent-sales-insight',
    name: '销售洞察',
    category: '销售管理',
    description:
      '销售会议前后结构化沉淀客户画像、需求痛点、异议风险与行动建议，形成可检索、可对比、可持续跟踪的销售洞察。',
    modeLabel: 'Single-Agent【Agent Loop】',
    publishStatus: '已发布至公开访问',
    publishStatusTone: 'green',
    editor: 'Agent_造梦师',
    lastEdited: '2026-05-24 00:25:00',
  },
  {
    id: 'agent-qa',
    name: '话术质检',
    category: '销售管理',
    description: '基于合规规则与销售话术标准，对通话录音与聊天记录进行自动质检评分。',
    modeLabel: 'Single-Agent【Agent Loop】',
    publishStatus: '已发布至公开访问',
    publishStatusTone: 'green',
    editor: 'Agent_造梦师',
    lastEdited: '2026-05-23 18:12:08',
  },
  {
    id: 'agent-analyst',
    name: '通用信息分析师',
    category: '互联网办公',
    description: '多源信息汇聚分析，输出结构化研究报告与洞察摘要。',
    modeLabel: 'Multi-Agent',
    publishStatus: '草稿',
    publishStatusTone: 'gray',
    editor: 'Agent_造梦师',
    lastEdited: '2026-05-22 14:30:00',
  },
];

const AGENT_MENU = [
  '我的智能体',
  '共享智能体',
  '发布管理',
  '报告模板管理',
  'MCP工具管理',
  '模型管理',
];

const TASK_LIST = [
  { id: '1', title: '新能源行业深度研究报告', status: 'running', time: '10分钟前' },
  { id: '2', title: '产品周会纪要整理', status: 'waiting', time: '1小时前' },
  { id: '3', title: '竞品分析报告', status: 'completed', time: '昨天' },
];

const RECOMMENDED = [
  '北京这家"示例样本"装修公司怎么样？',
  '样本 A 与样本 B 装修公司优劣势对比分析',
];

const AGENT_CATEGORIES = [
  { name: '互联网办公', agents: ['深度研究', '会议纪要助手', '周报月报生成', 'AI PPT'] },
  { name: '投研金融', agents: ['投研分析', '公司尽调'] },
];

const CASES = [
  { label: '投研分析', title: '某新能源企业投资价值分析', rgb: '22,93,255' },
  { label: '互联网办公', title: '产品需求评审会议纪要', rgb: '111,22,255' },
  { label: '销售管理', title: '竞品销售策略对比分析', rgb: '250,83,22' },
];

const MCP_TOOLS = [
  { id: 'mcp-browser', name: 'Browser Use', desc: '浏览器自动化操作与网页抓取' },
  { id: 'mcp-sandbox', name: 'Sandbox', desc: '安全沙盒代码执行环境' },
  { id: 'mcp-search', name: 'Web Search', desc: '联网搜索与信息检索' },
];

const SALES_PROMPT =
  '## 〇、定位\n\n你是百智平台中的「销售洞察 Agent」，负责基于销售会议、客户资料、CRM 摘要、历史跟进记录、行业与竞品资料，产出可直接用于销售跟进和管理复盘的**销售洞察综合分析**。\n\n**用户可见交付物（仅 2 个，固定路径）**：销售洞察分析.md / 销售洞察分析.html';

const CANVAS_SKILLS = [
  { name: '管理者周期洞察 Skill', desc: '面向销售管理者的日/周/月周期聚合分析', expanded: true },
  { name: '会前洞察 Skill', desc: '销售会议前输出会前准备洞察与切入建议', expanded: false },
  { name: '会议后洞察 Skill', desc: '基于录音与纪要结构化沉淀客户画像', expanded: false },
  { name: 'markdown-visual-html', desc: '将 Markdown 报告转换为 HTML 视觉报告', expanded: false },
];

const state = {
  page: 'home',
  mainPage: 'home',
  skillsTab: 'plaza',
  plazaTypeFilter: '全部',
  plazaCategoryFilter: '全部',
  plazaKeyword: '',
  mySkillCategory: '我安装的',
  assetTypeFilter: '全部',
  assetSourceFilter: '全部',
  installed: ['office-meeting', 'legal-contract-review'],
  installedMcp: ['mcp-browser', 'mcp-sandbox'],
  createdSkills: JSON.parse(JSON.stringify(CREATED_SKILLS_INITIAL)),
  skillTag: null,
  mcpTag: null,
  mcpConnectOpen: false,
  skillCreatorOpen: false,
  skillCreatorPrompt: '',
  skillCreatorCategory: '办公',
  mcpConnectMode: 'json',
  skillsView: 'marketplace',
  inputValue: '',
  chatMode: 'normal',
  userMenuOpen: false,
  skillPopover: null,
  detailSkillId: null,
  editSkillId: null,
  editDraft: null,
  editActiveFile: 'SKILL.md',
  emojiPickerOpen: false,
  confirmDialog: null,
  toast: null,
  createAssetOpen: false,
  activeAgentId: null,
};

const app = document.getElementById('app');
const overlayRoot = document.getElementById('overlay-root');

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getSkillEmoji(skillId, category) {
  return SKILL_EMOJI[skillId] || (CATEGORY_THEME[category] || CATEGORY_THEME['其他']).emoji;
}

function getSkillById(id) {
  const fromStore = STORE_SKILLS.find((s) => s.id === id);
  if (fromStore) return fromStore;
  return state.createdSkills.find((s) => s.id === id);
}

function formatHeat(n) {
  const num = n || 0;
  if (num >= 10000) return (num / 10000).toFixed(1) + 'w';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
  return String(num);
}

function toast(msg) {
  state.toast = msg;
  renderOverlays();
  setTimeout(() => {
    state.toast = null;
    renderOverlays();
  }, 2200);
}

function getMySkillsForPicker() {
  const installed = state.installed
    .map((id) => STORE_SKILLS.find((s) => s.id === id))
    .filter(Boolean);
  const map = new Map();
  [...state.createdSkills, ...installed].forEach((s) => map.set(s.id, s));
  return [...map.values()];
}

function mdToHtml(md) {
  const lines = md.split('\n');
  const out = [];
  let listItems = [];
  let inCode = false;
  let codeLines = [];

  const flushList = () => {
    if (!listItems.length) return;
    out.push('<ul class="skill-md-list">' + listItems.map((li) => '<li>' + esc(li) + '</li>').join('') + '</ul>');
    listItems = [];
  };

  const flushCode = () => {
    if (!codeLines.length) return;
    out.push('<pre class="skill-md-code"><code>' + esc(codeLines.join('\n')) + '</code></pre>');
    codeLines = [];
  };

  lines.forEach((line) => {
    if (line.trim().startsWith('```')) {
      flushList();
      if (inCode) {
        flushCode();
        inCode = false;
      } else {
        inCode = true;
      }
      return;
    }
    if (inCode) {
      codeLines.push(line);
      return;
    }
    const h3 = line.match(/^###\s+(.+)$/);
    if (h3) {
      flushList();
      out.push('<h3 class="skill-md-h3">' + esc(h3[1]) + '</h3>');
      return;
    }
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      flushList();
      out.push('<h4 class="skill-md-h2">' + esc(h2[1]) + '</h4>');
      return;
    }
    const h1 = line.match(/^#\s+(.+)$/);
    if (h1) {
      flushList();
      out.push('<h3 class="skill-md-h1">' + esc(h1[1]) + '</h3>');
      return;
    }
    if (/^[-*]\s+/.test(line.trim())) {
      listItems.push(line.trim().replace(/^[-*]\s+/, ''));
      return;
    }
    if (/^\d+\.\s+/.test(line.trim())) {
      flushList();
      out.push('<p class="skill-md-ordered">' + esc(line.trim()) + '</p>');
      return;
    }
    if (!line.trim()) {
      flushList();
      return;
    }
    flushList();
    out.push('<p class="skill-md-p">' + esc(line) + '</p>');
  });

  flushList();
  flushCode();
  return '<article class="skill-md-prose">' + out.join('') + '</article>';
}

function render() {
  if (state.page === 'agent-workbench' || state.page === 'agent-canvas') {
    app.innerHTML = state.page === 'agent-workbench' ? renderAgentWorkbench() : renderAgentCanvas();
    bindEvents();
    renderOverlays();
    return;
  }
  app.innerHTML =
    renderSidebar() +
    '<div class="main-container">' +
    '<header class="navbar flex items-center justify-end px-4 gap-1 h-12">' +
    '<button class="btn-text" title="搜索">🔍</button>' +
    '<button class="btn-text" title="通知">🔔</button>' +
    '<button class="btn-text" title="设置">⚙️</button>' +
    '</header>' +
    '<main class="app-main">' +
    renderMainPage() +
    '</main></div>';
  bindEvents();
  renderOverlays();
}

function renderSidebar() {
  const nav = [
    { key: 'home', label: '首页', icon: '🏠' },
    { key: 'knowledge', label: '知识库', icon: '📚' },
    { key: 'skills', label: '技能', icon: '🧩' },
    { key: 'task', label: '任务', icon: '📋' },
  ];
  return (
    '<aside class="sidebar-container has-logo select-none">' +
    '<div class="sidebar-logo-container">' +
    '<a class="sidebar-logo-link" href="#" data-action="go-home">' +
    '<img src="' +
    ASSET +
    '/logo.png" alt="百智AI" />' +
    '<span class="sidebar-title">百智<span class="gradient">AI</span>工作台</span></a></div>' +
    '<div class="flex flex-col h-[calc(100vh-64px)] relative">' +
    '<div class="px-3 pb-3 pt-1"><button class="btn-new-task btn-primary w-full h-10 rounded-xl font-medium" style="width:100%">+ 新建任务</button></div>' +
    '<div class="px-3 flex flex-col gap-0.5">' +
    nav
      .map(
        (n) =>
          '<div class="nav-item flex items-center gap-2.5 px-3 py-2.5 rounded-xl cursor-pointer text-sm ' +
          (state.page === n.key ? 'nav-item-active font-medium' : 'text-[#262626]') +
          '" data-nav="' +
          n.key +
          '"><span class="nav-item-icon">' +
          n.icon +
          '</span><span>' +
          n.label +
          '</span></div>',
      )
      .join('') +
    '</div>' +
    '<div class="py-2.5 text-[11px] text-[#8C8C8C] ml-4 mt-3 font-medium uppercase">任务列表</div>' +
    '<div class="flex-1 overflow-y-auto px-3 pb-24 no-scrollbar">' +
    TASK_LIST.map(
      (t) =>
        '<div class="task-list-item px-3 py-2.5 rounded-xl mb-1 cursor-pointer"><div class="text-sm text-[#262626] truncate">' +
        esc(t.title) +
        '</div><div class="text-xs text-[#8C8C8C] mt-0.5">' +
        t.time +
        '</div></button>',
    ).join('') +
    '</div>' +
    '<div class="absolute w-full bottom-0 bg-white/90 backdrop-blur-md px-3 py-2 border-t border-[#F0F0F0]/80">' +
    '<button type="button" id="user-panel-btn" class="w-full px-3 py-2 rounded-lg hover:bg-[#165DFF]/5 cursor-pointer flex items-center gap-2">' +
    '<img src="' +
    ASSET +
    '/mask-group.png" class="w-6 h-6 rounded-full object-cover" alt="" />' +
    '<div class="flex flex-col flex-1 min-w-0 text-left">' +
    '<span class="text-sm text-[#262626] truncate">Agent_造梦师</span>' +
    '<div class="flex gap-1.5 flex-wrap">' +
    '<span class="text-[10px] px-1.5 py-0.5 rounded text-white" style="background:linear-gradient(90deg,#3E3125,#211A13)">卓越版</span>' +
    '<span class="text-[10px] px-1.5 py-0.5 rounded bg-[#165DFF]/10 text-[#165DFF]">个人用户</span>' +
    '</div></div><span class="text-[#8C8C8C] text-xs">▼</span></button></div></div></aside>'
  );
}

function renderMainPage() {
  switch (state.page) {
    case 'home':
      return renderHome();
    case 'knowledge':
      return renderKnowledge();
    case 'skills':
      return renderSkills();
    case 'task':
      return renderTask();
    default:
      return renderHome();
  }
}

function buildAgentRunUrl() {
  const url = new URL(AGENT_RUN_BASE);
  url.searchParams.set('agent', DEFAULT_AGENT_ID);
  if (state.inputValue.trim()) url.searchParams.set('prompt', state.inputValue.trim());
  if (state.skillTag) {
    url.searchParams.set('skill', state.skillTag.nameZh);
    url.searchParams.set('skillId', state.skillTag.id);
  }
  if (state.mcpTag) {
    url.searchParams.set('mcp', state.mcpTag.name);
    url.searchParams.set('mcpId', state.mcpTag.id);
  }
  return url.toString();
}

function syncToAgent() {
  if (!state.inputValue.trim()) return;
  try {
    sessionStorage.setItem(
      'baizhi_agent_payload',
      JSON.stringify({
        prompt: state.inputValue.trim(),
        skillName: state.skillTag?.nameZh,
        skillId: state.skillTag?.id,
        mcpName: state.mcpTag?.name,
        mcpId: state.mcpTag?.id,
        agentId: DEFAULT_AGENT_ID,
      }),
    );
  } catch (e) {
    /* ignore */
  }
  window.location.href = buildAgentRunUrl();
}

function renderHome() {
  const tags = [];
  if (state.skillTag) {
    tags.push(
      '<span class="input-tag-chip input-tag-skill">⚡ ' +
        esc(state.skillTag.nameZh) +
        '<button type="button" class="input-tag-close border-none bg-transparent" data-action="remove-skill-tag">✕</button></span>',
    );
  }
  if (state.mcpTag) {
    tags.push(
      '<span class="input-tag-chip input-tag-mcp"><span class="input-tag-mcp-dot">M</span> ' +
        esc(state.mcpTag.name) +
        '<button type="button" class="input-tag-close border-none bg-transparent" data-action="remove-mcp-tag">✕</button></span>',
    );
  }
  const tagsHtml = tags.length ? '<div class="input-tags-inline">' + tags.join('') + '</div>' : '';

  return (
    '<div class="h-full overflow-y-auto" style="background:linear-gradient(to bottom,#F7F7FA 0,#EBEEF5 400px,#fff 100%)">' +
    '<div class="flex flex-col items-center px-10 py-16 max-w-[904px] mx-auto w-full">' +
    '<div class="mb-4 w-full text-center">' +
    '<div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#165DFF]/8 text-[#165DFF] text-xs mb-4 border border-[#165DFF]/10 overflow-hidden max-w-full">' +
    '<span class="activity-banner-text-inner--marquee whitespace-nowrap"><span>百智AI工作台全新升级，Multi Agent 深度研究能力上线，欢迎体验！</span><span>百智AI工作台全新升级，Multi Agent 深度研究能力上线，欢迎体验！</span></span></div>' +
    '<h1 class="text-3xl font-semibold m-0 mb-1">欢迎来到 <span class="gradient">百智AI工作台</span><span class="type-it-cursor"></span></h1>' +
    '<p class="text-sm text-[#262626] max-w-[640px] mx-auto">多源数据智能汇聚，多Agent智能协作，从输入到输出，打通全链路知识闭环，交付专业成果</p></div>' +
    '<div class="w-full chat-input-box">' +
    '<div class="chat-input-body">' +
    tagsHtml +
    '<textarea id="home-input" class="chat-textarea' +
    (tags.length ? ' chat-textarea-with-tags' : '') +
    '" rows="3" placeholder="描述你的任务，Enter 发送，Shift + Enter 换行">' +
    esc(state.inputValue) +
    '</textarea></div>' +
    '<div class="flex items-center justify-between mt-3 pt-2 border-t border-[#F0F0F0]/80 flex-wrap gap-2">' +
    '<div class="flex items-center gap-2 flex-wrap">' +
    '<button class="btn-text" title="上传">📎</button>' +
    '<button class="btn-text" title="联网搜索">🌐</button>' +
    '<button type="button" class="input-attach-btn ' +
    (state.skillTag ? 'input-attach-btn-active' : '') +
    '" id="btn-skill-pop">🧩 技能</button>' +
    '<button type="button" class="input-attach-btn ' +
    (state.mcpTag ? 'input-attach-btn-active' : '') +
    '" id="btn-mcp-pop">🔌 MCP</button>' +
    '<button type="button" class="btn-mode ' +
    (state.chatMode === 'normal' ? 'btn-mode-active' : 'btn-mode-inactive') +
    '" data-mode="normal">标准</button>' +
    '<button type="button" class="btn-mode ' +
    (state.chatMode === 'deep' ? 'btn-mode-active' : 'btn-mode-inactive') +
    '" data-mode="deep">⚡ 深度研究</button></div>' +
    '<div class="flex items-center gap-2 shrink-0">' +
    '<button type="button" class="chat-sync-agent-btn" id="btn-sync-agent"' +
    (!state.inputValue.trim() ? ' disabled' : '') +
    '>同步到 Agent</button>' +
    '<button type="button" class="btn-circle" id="btn-send"' +
    (!state.inputValue.trim() ? ' disabled' : '') +
    '>↑</button></div></div>' +
    '<div class="flex flex-wrap gap-2 mt-4 w-full justify-center">' +
    RECOMMENDED.map(
      (q) =>
        '<button type="button" class="query-chip px-4 py-2 rounded-full text-sm text-[#565656] cursor-pointer" data-query="' +
        esc(q) +
        '">' +
        esc(q) +
        '</button>',
    ).join('') +
    '</div>' +
    '<div class="mt-6 w-full">' +
    '<div class="flex gap-2 mb-4 p-1 bg-white/60 rounded-xl border border-black/5 w-fit mx-auto">' +
    AGENT_CATEGORIES.map(
      (c, i) =>
        '<button type="button" class="home-agent-tab ' +
        (i === 0 ? 'active' : '') +
        '">' +
        c.name +
        '</button>',
    ).join('') +
    '</div>' +
    '<div class="grid grid-cols-3 gap-3">' +
    AGENT_CATEGORIES[0].agents
      .slice(0, 3)
      .map(
        (a) =>
          '<div class="case-card"><div class="text-xs text-[#165DFF] mb-1">' +
          AGENT_CATEGORIES[0].name +
          '</div><div class="font-medium text-sm">' +
          a +
          '</div><div class="text-xs text-[#8C8C8C] mt-1">智能体能力卡片</div></div>',
      )
      .join('') +
    '</div></div>' +
    '<div class="mt-6 w-full grid grid-cols-3 gap-4">' +
    CASES.map(
      (c) =>
        '<div class="case-card case-card-gradient" style="--case-rgb:' +
        c.rgb +
        '"><span class="text-xs px-2 py-0.5 rounded bg-white/80">' +
        c.label +
        '</span><div class="font-medium mt-2 text-sm">' +
        c.title +
        '</div></div>',
    ).join('') +
    '</div>' +
    '<footer class="mt-12 text-xs text-[#8C8C8C] text-center pb-8">用户协议 · 隐私政策 · 京ICP备xxxxxxxx号</footer></div></div>'
  );
}

function renderKnowledge() {
  return (
    '<div class="h-full flex items-center justify-center bg-[#F7F7FA] text-[#8C8C8C]">' +
    '<div class="ai-empty-state text-center"><div class="text-4xl mb-3">📚</div><div>知识库页面（原型占位）</div></div></div>'
  );
}

function buildPlazaItems() {
  const skills = STORE_SKILLS.map((s) => ({
    id: s.id,
    kind: 'skill',
    category: SKILL_TO_PLAZA_CAT[s.category] || '其他',
    nameZh: s.nameZh,
    nameEn: s.nameEn,
    description: s.description,
    developer: s.developer,
    heat: s.heat || 0,
  }));
  const mcps = MCP_PLAZA_TOOLS.map((m) => ({
    id: m.id,
    kind: 'mcp',
    category: m.plazaCategory || '办公',
    nameZh: m.nameZh || m.name,
    nameEn: m.nameEn || m.id.replace(/^mcp-/, ''),
    description: m.description,
    developer: m.provider,
    heat: m.heat || 0,
  }));
  return skills.concat(mcps).sort((a, b) => b.heat - a.heat);
}

function filterPlazaItems(items) {
  const kw = (state.plazaKeyword || '').trim().toLowerCase();
  return items.filter((item) => {
    if (state.plazaTypeFilter === 'Skill' && item.kind !== 'skill') return false;
    if (state.plazaTypeFilter === 'MCP' && item.kind !== 'mcp') return false;
    if (state.plazaCategoryFilter !== '全部' && item.category !== state.plazaCategoryFilter) return false;
    if (!kw) return true;
    return [item.nameZh, item.nameEn, item.description, item.developer, item.category, item.kind]
      .join(' ')
      .toLowerCase()
      .includes(kw);
  });
}

function buildMyAssetItems() {
  const createdIds = new Set(state.createdSkills.map((s) => s.id));
  const skillItems = [];

  state.createdSkills.forEach((s) => {
    skillItems.push({
      id: s.id,
      kind: 'skill',
      category: SKILL_TO_PLAZA_CAT[s.category] || '其他',
      nameZh: s.nameZh,
      nameEn: s.nameEn,
      description: s.description,
      developer: s.developer || '我',
      heat: s.heat || 0,
    });
  });

  state.installed.forEach((id) => {
    if (createdIds.has(id)) return;
    const s = STORE_SKILLS.find((sk) => sk.id === id);
    if (!s) return;
    skillItems.push({
      id: s.id,
      kind: 'skill',
      category: SKILL_TO_PLAZA_CAT[s.category] || '其他',
      nameZh: s.nameZh,
      nameEn: s.nameEn,
      description: s.description,
      developer: s.developer,
      heat: s.heat,
    });
  });

  const mcpItems = state.installedMcp
    .map((id) => {
      const plaza = MCP_PLAZA_TOOLS.find((m) => m.id === id);
      if (!plaza) return null;
      return {
        id: plaza.id,
        kind: 'mcp',
        category: plaza.plazaCategory,
        nameZh: plaza.nameZh,
        nameEn: plaza.nameEn,
        description: plaza.description,
        developer: plaza.provider,
        heat: plaza.heat,
      };
    })
    .filter(Boolean);

  return skillItems.concat(mcpItems);
}

function filterAssetItems(items) {
  const createdIds = new Set(state.createdSkills.map((s) => s.id));
  return items.filter((item) => {
    if (state.assetTypeFilter === 'Skill' && item.kind !== 'skill') return false;
    if (state.assetTypeFilter === 'MCP' && item.kind !== 'mcp') return false;
    if (state.assetSourceFilter === '我创建的') {
      return item.kind === 'skill' && createdIds.has(item.id);
    }
    if (state.assetSourceFilter === '我安装的') {
      if (item.kind === 'mcp') return true;
      return item.kind === 'skill' && !createdIds.has(item.id);
    }
    return true;
  });
}

function getPlazaIcon(item) {
  if (item.kind === 'mcp') return '🔌';
  const emojis = {
    'legal-contract-review': '⚖️',
    'office-meeting': '📝',
    'dev-code-review': '🔍',
  };
  return emojis[item.id] || '📋';
}

function renderPlazaCard(item, opts) {
  opts = opts || {};
  const forceAdded = !!opts.forceAdded;
  const isMcp = item.kind === 'mcp';
  const added = forceAdded || (isMcp ? state.installedMcp.includes(item.id) : state.installed.includes(item.id));
  const badgeClass = isMcp ? 'plaza-type-badge-mcp' : 'plaza-type-badge-skill';
  const badgeLabel = isMcp ? 'MCP' : 'Skill';
  const iconBg = isMcp ? 'rgba(159, 122, 234, 0.12)' : 'rgba(22, 93, 255, 0.1)';
  const icon = getPlazaIcon(item);
  return (
    '<article class="plaza-card skill-card group cursor-pointer relative" style="--skill-accent:' +
    (isMcp ? '#9F7AEA' : '#165DFF') +
    '">' +
    '<div class="flex items-start gap-3 flex-1">' +
    '<div class="skill-card-icon skill-card-icon-emoji" style="background:' +
    iconBg +
    '">' +
    icon +
    '</div>' +
    '<div class="flex-1 min-w-0">' +
    '<div class="flex items-center gap-2 mb-1 flex-wrap">' +
    '<span class="plaza-type-badge ' +
    badgeClass +
    '">' +
    badgeLabel +
    '</span>' +
    '<span class="plaza-category-label">' +
    esc(item.category) +
    '</span></div>' +
    '<h3 class="plaza-card-title">' +
    esc(item.nameZh) +
    '</h3>' +
    (!isMcp && item.nameEn ? '<p class="plaza-card-name-en">' + esc(item.nameEn) + '</p>' : '') +
    '<p class="plaza-card-desc">' +
    esc(item.description) +
    '</p></div></div>' +
    '<div class="plaza-card-footer">' +
    '<span class="plaza-heat">🔥 ' +
    formatHeat(item.heat) +
    '</span>' +
    '<span class="plaza-developer">@' +
    esc(item.developer) +
    '</span></div>' +
    '<div class="skill-card-overlay"><div class="skill-card-overlay-actions">' +
    '<button type="button" class="skill-overlay-btn skill-overlay-btn-secondary flex-1" data-plaza-detail="' +
    item.kind +
    ':' +
    item.id +
    '">查看详情</button>' +
    '<button type="button" class="skill-overlay-btn flex-1 ' +
    (added ? 'skill-overlay-btn-primary' : 'skill-overlay-btn-primary') +
    '" data-plaza-add="' +
    item.kind +
    ':' +
    item.id +
    '">' +
    (added ? '立即使用' : isMcp ? '一键接入' : '一键安装') +
    '</button></div></div></article>'
  );
}

function renderPlazaEmpty() {
  return (
    '<div class="plaza-empty-state">' +
    '<div class="plaza-empty-icon" aria-hidden="true">🔍</div>' +
    '<p class="plaza-empty-title">没有找到匹配的内容</p>' +
    '<p class="plaza-empty-hint">试试调整筛选条件或搜索关键词</p></div>'
  );
}

function renderMarketplaceBody() {
  const items = filterPlazaItems(buildPlazaItems());
  const typeTabs = PLAZA_TYPE_TABS.map(
    (tab) =>
      '<button type="button" class="marketplace-type-tab ' +
      (state.plazaTypeFilter === tab ? 'marketplace-type-tab-active' : '') +
      '" data-plaza-type="' +
      tab +
      '">' +
      tab +
      '</button>',
  ).join('');
  const catTabs = PLAZA_CATEGORY_TABS.map(
    (cat) =>
      '<button type="button" class="marketplace-category-tab ' +
      (state.plazaCategoryFilter === cat ? 'marketplace-category-tab-active' : '') +
      '" data-plaza-cat="' +
      cat +
      '">' +
      cat +
      '</button>',
  ).join('');
  return (
    '<div class="marketplace-tab">' +
    '<section class="marketplace-hero">' +
    '<h2 class="marketplace-slogan">用 <span class="marketplace-kw">MCP</span> 缝合世界，用 <span class="marketplace-kw">Skill</span> 驱动未来。</h2>' +
    '<p class="marketplace-guide">欢迎来到 <strong>百智AI</strong> 的全能中心，这是专为高效人士打造的 AI 扩展坞。我们把底层的 MCP 数据连接与上层的 Skill 业务逻辑完美融合。你可以像拼积木一样，在广场中自由组合全球创作者的智慧结晶，也可以化身造物主，几步发布你的专属协议与技能。</p>' +
    '<input type="search" class="marketplace-search proto-input" id="plaza-search" placeholder="搜索 MCP / Skill 工具名称、描述、开发者…" value="' +
    esc(state.plazaKeyword || '') +
    '" /></section>' +
    '<div class="marketplace-filter-bar">' +
    '<div class="marketplace-type-tabs">' +
    typeTabs +
    '</div>' +
    '<div class="marketplace-category-tabs">' +
    catTabs +
    '</div></div>' +
    (items.length
      ? '<div class="grid plaza-grid gap-4">' + items.map(renderPlazaCard).join('') + '</div>'
      : renderPlazaEmpty()) +
    '</div>'
  );
}

function renderMyAssetsSection() {
  const items = filterAssetItems(buildMyAssetItems());
  const typeTabs = PLAZA_TYPE_TABS.map(
    (tab) =>
      '<button type="button" class="marketplace-type-tab ' +
      (state.assetTypeFilter === tab ? 'marketplace-type-tab-active' : '') +
      '" data-asset-type="' +
      tab +
      '">' +
      tab +
      '</button>',
  ).join('');
  const sourceTabs = ASSET_SOURCE_TABS.map(
    (tab) =>
      '<button type="button" class="marketplace-category-tab ' +
      (state.assetSourceFilter === tab ? 'marketplace-category-tab-active' : '') +
      '" data-asset-source="' +
      tab +
      '">' +
      tab +
      '</button>',
  ).join('');
  return (
    '<div class="my-assets-page">' +
    '<h2 class="my-assets-title">我的资产</h2>' +
    '<div class="marketplace-filter-bar my-assets-filter-bar">' +
    '<div class="marketplace-type-tabs">' +
    typeTabs +
    '</div>' +
    '<div class="marketplace-category-tabs">' +
    sourceTabs +
    '</div></div>' +
    (items.length
      ? '<div class="grid plaza-grid gap-4">' +
        items.map((item) => renderPlazaCard(item, { forceAdded: true })).join('') +
        '</div>'
      : renderPlazaEmpty()) +
    '</div>'
  );
}

function renderSkills() {
  if (state.skillsView === 'assets') {
    return (
      '<div class="h-full overflow-y-auto skills-page-shell" data-v-skills-page>' +
      '<div class="skills-page-inner" style="background:linear-gradient(to bottom,#F7F7FA 0px,#EBEEF5 400px,#ffffff 100%)">' +
      '<div class="skills-page-content">' +
      '<button type="button" class="skills-back-btn" data-skills-view="marketplace">← 返回广场</button>' +
      renderMyAssetsSection() +
      '</div></div></div>'
    );
  }
  return (
    '<div class="h-full overflow-y-auto skills-page-shell" data-v-skills-page>' +
    '<div class="skills-page-inner" style="background:linear-gradient(to bottom,#F7F7FA 0px,#EBEEF5 400px,#ffffff 100%)">' +
    '<div class="skills-page-actions">' +
    '<button type="button" class="skills-my-assets-btn" data-skills-view="assets">📁 我的资产</button>' +
    '<div class="create-asset-wrap">' +
    '<button type="button" class="create-asset-btn" data-toggle-create-asset>+ 创造资产</button>' +
    (state.createAssetOpen
      ? '<div class="create-asset-dropdown">' +
        '<button type="button" class="create-asset-item" data-create-asset="mcp">接入 MCP 工具</button>' +
        '<button type="button" class="create-asset-item" data-create-asset="skill">一句话创建 Skill</button></div>'
      : '') +
    '</div></div>' +
    '<div class="skills-page-content">' +
    renderMarketplaceBody() +
    '</div></div></div>'
  );
}

function installMcp(id) {
  const tool = MCP_PLAZA_TOOLS.find((t) => t.id === id);
  if (!tool) return;
  if (state.installedMcp.includes(id)) {
    toast('「' + (tool.nameZh || tool.name) + '」已添加');
    return;
  }
  state.installedMcp.push(id);
  toast('「' + (tool.nameZh || tool.name) + '」已添加到我的资产');
  render();
}

function renderSkillCard(skill, mode) {
  mode = mode || 'store';
  const t = CATEGORY_THEME[skill.category] || CATEGORY_THEME['其他'];
  const emoji = skill.icon || getSkillEmoji(skill.id, skill.category);
  const installed = state.installed.includes(skill.id);
  const categoryTag =
    '<span class="text-[10px] px-2 py-0.5 rounded-md font-medium" style="color:' +
    t.accent +
    ';background:' +
    t.bg +
    '">' +
    skill.category +
    '</span>';
  const heatTag = '<span class="heat-badge">🔥 ' + formatHeat(skill.heat || 0) + '</span>';
  const footerLeft = mode === 'store' ? heatTag : categoryTag;

  let overlay = '';
  if (mode === 'store') {
    overlay =
      '<div class="skill-card-overlay"><div class="skill-card-overlay-actions">' +
      '<button type="button" class="skill-overlay-btn skill-overlay-btn-secondary flex-1" data-detail="' +
      skill.id +
      '">查看详情</button>' +
      '<button type="button" class="skill-overlay-btn skill-overlay-btn-primary flex-1" data-skill-action="' +
      skill.id +
      '">' +
      (installed ? '立即使用' : '一键安装') +
      '</button></div></div>';
  } else if (mode === 'installed') {
    overlay =
      '<div class="skill-card-overlay"><div class="skill-card-overlay-actions skill-card-overlay-actions-triple">' +
      '<button type="button" class="skill-overlay-btn skill-overlay-btn-secondary flex-1" data-detail="' +
      skill.id +
      '">查看详情</button>' +
      '<button type="button" class="skill-overlay-btn skill-overlay-btn-danger flex-1" data-uninstall="' +
      skill.id +
      '">卸载</button>' +
      '<button type="button" class="skill-overlay-btn skill-overlay-btn-primary flex-1" data-use-skill="' +
      skill.id +
      '">立即使用</button></div></div>';
  } else {
    overlay =
      '<div class="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-all duration-200 z-10">' +
      '<button type="button" class="w-7 h-7 rounded-lg bg-white shadow-md border-none cursor-pointer text-[#165DFF]" data-edit-skill="' +
      skill.id +
      '" title="编辑">✎</button>' +
      '<button type="button" class="w-7 h-7 rounded-lg bg-white shadow-md border-none cursor-pointer text-[#F53F3F]" data-delete-skill="' +
      skill.id +
      '" title="删除">🗑</button></div>';
  }

  return (
    '<div class="skill-card group relative" style="--skill-accent:' +
    t.accent +
    '" data-skill-id="' +
    skill.id +
    '" data-card-mode="' +
    mode +
    '">' +
    '<div class="flex items-start gap-3 flex-1">' +
    '<div class="skill-card-icon skill-card-icon-emoji" style="background:' +
    t.bg +
    '">' +
    emoji +
    '</div>' +
    '<div class="flex-1 min-w-0">' +
    '<div class="text-sm font-semibold text-[#262626]">' +
    esc(skill.nameZh) +
    '</div>' +
    '<div class="text-[11px] text-[#8C8C8C] font-mono mt-0.5">' +
    esc(skill.nameEn) +
    '</div>' +
    '<div class="text-xs text-[#565656] mt-2 line-clamp-2">' +
    esc(skill.description) +
    '</div></div></div>' +
    '<div class="flex items-end justify-between mt-4 pt-3 border-t border-[#F0F0F0]/80">' +
    footerLeft +
    '<span class="text-[11px] text-[#8C8C8C]">@' +
    esc(skill.developer) +
    '</span></div>' +
    overlay +
    '</div>'
  );
}

function renderTask() {
  const tag = state.skillTag;
  const msg = state.inputValue || '请帮我分析新能源行业投资机会';
  const title = state.inputValue || '新能源行业深度研究报告';
  return (
    '<div class="task-execution-page flex h-full">' +
    '<div class="task-main-column flex-1 flex flex-col min-w-0">' +
    '<div class="p-4 border-b border-[#F0F0F0] flex items-center gap-2 bg-[#F7F7FA]">' +
    '<span class="task-running-dot"></span>' +
    '<span class="font-medium text-sm truncate">' +
    esc(title) +
    '</span></div>' +
    '<div class="flex-1 overflow-y-auto p-6 space-y-4">' +
    '<div class="max-w-[85%] bg-white rounded-2xl px-4 py-3 text-sm shadow-sm">' +
    esc(msg) +
    '</div>' +
    (tag
      ? '<div class="text-xs text-[#165DFF]">已启用技能：' +
        esc(tag.nameZh) +
        ' / ' +
        esc(tag.nameEn) +
        '</div>'
      : '') +
    '<div class="max-w-[85%] bg-[#F3F7FF] rounded-2xl px-4 py-3 text-sm border border-[#D0DFFF]">' +
    '<div class="font-medium mb-2">Agent 正在执行...</div>' +
    '<div class="text-[#565656]">正在检索资料并生成分析报告，请稍候。</div></div></div></div>' +
    '<aside class="w-[360px] border-l border-[#F0F0F0] bg-white p-4 hidden xl:block">' +
    '<div class="text-sm font-medium mb-3">工作台</div>' +
    '<div class="text-xs text-[#8C8C8C] space-y-2">' +
    '<div>✓ 任务已创建</div><div>⟳ 正在调用 MCP 工具...</div><div>○ 生成最终报告</div></div></aside></div>'
  );
}

function renderAgentWorkbench() {
  return (
    '<div class="page-agent agent-platform-layout">' +
    '<aside class="agent-platform-sider flex flex-col">' +
    '<div class="flex items-center p-4 h-16 border-b border-[#F0F0F0]">' +
    '<img src="' +
    ASSET +
    '/logo.png" class="h-8" alt="" />' +
    '<span class="ml-2 font-semibold text-sm">百智智能体平台</span></div>' +
    '<nav class="flex-1 p-2">' +
    AGENT_MENU.map(
      (m, i) =>
        '<button type="button" class="agent-platform-menu-item w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm mb-0.5 ' +
        (i === 0 ? 'agent-platform-menu-item-active' : '') +
        '">' +
        m +
        '</button>',
    ).join('') +
    '</nav>' +
    '<div class="p-4 border-t"><button type="button" class="w-full flex items-center gap-2 p-2 rounded-lg hover:bg-[#F3F7FF]" data-action="back-main">' +
    '<img src="' +
    ASSET +
    '/mask-group.png" class="w-8 h-8 rounded-full" alt="" />' +
    '<div class="text-left text-xs"><div>Agent_造梦师</div><div class="text-[#8C8C8C]">返回百智AI工作台</div></div></button></div></aside>' +
    '<main class="flex-1 overflow-y-auto bg-[#FAFAFA] p-6">' +
    '<div class="flex justify-between items-center mb-4"><h1 class="text-xl font-semibold m-0">我的智能体</h1><button class="btn-primary">+ 新建智能体</button></div>' +
    '<div class="flex gap-3 mb-6"><select class="select-box"><option>全部状态</option></select>' +
    '<input class="search-box" placeholder="搜索智能体名称/描述" style="width:220px" /></div>' +
    '<div class="grid grid-cols-3 gap-4">' +
    '<div class="rounded-2xl border border-[#D0DFFF] bg-[#F3F7FF] p-6"><div class="text-3xl">🤖</div><div class="font-medium mt-3">新建智能体</div>' +
    '<p class="text-sm text-[#595959]">快去创建你的第一个项目吧</p><button class="btn-primary mt-6">立即创建</button></div>' +
    PLATFORM_AGENTS.map(
      (a) =>
        '<div class="agent-card bg-white rounded-2xl border border-[#F0F0F0] p-5 hover:shadow-lg transition-all hover:-translate-y-1" data-agent="' +
        a.id +
        '">' +
        '<div class="text-xs px-3 py-0.5 rounded-bl-xl rounded-tr-xl float-right -mt-5 -mr-5 mb-2 ' +
        (a.publishStatusTone === 'green' ? 'bg-[#F6FFED] text-[#52C41A]' : 'bg-[#F0F0F0] text-[#595959]') +
        '">' +
        a.publishStatus +
        '</div>' +
        '<div class="flex gap-2 items-center"><div class="w-12 h-12 rounded-lg bg-[#D0DFFF] overflow-hidden">' +
        '<img src="' +
        ASSET +
        '/mask-group.png" class="w-full h-full object-cover" alt="" /></div>' +
        '<div><div class="font-medium">' +
        esc(a.name) +
        '</div><div class="text-xs text-[#8C8C8C]">' +
        esc(a.category) +
        '</div></div></div>' +
        '<p class="text-sm text-[#8C8C8C] mt-3 line-clamp-2">' +
        esc(a.description) +
        '</p>' +
        '<div class="mt-3 flex gap-2 flex-wrap"><span class="text-xs px-2 py-1 rounded bg-[rgba(0,68,229,.1)] text-[#0044E5]">' +
        esc(a.modeLabel) +
        '</span></div>' +
        '<div class="text-xs text-[#8C8C8C] mt-4">' +
        esc(a.editor) +
        ' · ' +
        a.lastEdited +
        '</div></div>',
    ).join('') +
    '</div></main></div>'
  );
}

function renderAgentCanvas() {
  const agent = PLATFORM_AGENTS.find((a) => a.id === state.activeAgentId) || PLATFORM_AGENTS[1];
  return (
    '<div class="page-agent flex flex-col h-screen bg-white">' +
    '<header class="flex items-center justify-between px-4 py-3 border-b border-[#F0F0F0] shrink-0">' +
    '<div class="flex items-center gap-3">' +
    '<button type="button" class="btn-text" data-action="back-workbench">←</button>' +
    '<img src="' +
    ASSET +
    '/mask-group.png" class="w-10 h-10 rounded-lg object-cover" alt="" />' +
    '<div><div class="flex items-center gap-2"><span class="font-medium">' +
    esc(agent.name) +
    '</span><span class="text-xs px-2 py-0.5 rounded-full border border-[#165DFF] bg-[#F3F7FF] text-[#165DFF]">Agent-Loop</span></div>' +
    '<div class="text-xs text-[#8C8C8C]">最近编辑：' +
    agent.lastEdited +
    ' | 已发布(公开访问)</div></div></div>' +
    '<div class="flex items-center gap-3"><span class="text-sm">已启用 <b class="text-[#165DFF]">13</b> 个Skill</span>' +
    '<button class="btn-text border border-[#165DFF] text-[#165DFF] px-4 py-1 rounded-lg">保存</button>' +
    '<button class="btn-primary">发布管理</button></div></header>' +
    '<div class="flex flex-1 min-h-0 gap-4 p-4 overflow-hidden">' +
    '<section class="flex-1 flex flex-col rounded-2xl border border-[#D0DFFF] bg-[#F3F7FF] p-4 min-w-0">' +
    '<div class="flex justify-between items-center mb-4"><span class="font-medium ml-4">主提示词</span>' +
    '<button class="btn-text border border-[#165DFF] text-[#165DFF] px-3 rounded-lg">⚙ 通用配置</button></div>' +
    '<div class="flex-1 bg-white rounded-xl p-4 flex flex-col min-h-0">' +
    '<div class="flex items-center gap-2 mb-3"><span class="w-7 h-7 rounded-lg bg-[#ECF2FF] flex items-center justify-center">🤖</span>' +
    '<div><div class="font-medium">System_prompt</div><div class="text-sm text-[#8C8C8C]">定义Agent角色、行为规范与Skill调用策略</div></div></div>' +
    '<textarea class="agent-canvas-textarea flex-1 w-full resize-none bg-[#F5F5F5] rounded-xl p-4 text-sm border-none outline-none" readonly>' +
    esc(SALES_PROMPT) +
    '</textarea></div></section>' +
    '<section class="w-[400px] shrink-0 flex flex-col border border-[#F0F0F0] rounded-2xl bg-white overflow-hidden">' +
    '<div class="p-4 border-b"><span class="font-semibold">Skills</span> <span class="text-[10px] bg-[#F5222D] text-white px-1.5 rounded">NEW</span></div>' +
    '<div class="flex-1 overflow-y-auto p-4 space-y-3">' +
    CANVAS_SKILLS.map(
      (s) =>
        '<div class="border border-[#F0F0F0] rounded-2xl p-4 ' +
        (s.expanded ? 'bg-[#F3F7FF]/30' : '') +
        '"><div class="font-medium text-sm">' +
        s.name +
        '</div><div class="text-xs text-[#8C8C8C] mt-1">' +
        s.desc +
        '</div>' +
        (s.expanded ? '<div class="mt-2 text-xs text-[#165DFF] pl-4">📄 SKILL.md</div>' : '') +
        '</div>',
    ).join('') +
    '</div></section></div></div>'
  );
}

function renderSkillDetailModal() {
  const skill = getSkillById(state.detailSkillId);
  if (!skill) return '';
  const t = CATEGORY_THEME[skill.category] || CATEGORY_THEME['其他'];
  const emoji = skill.icon || getSkillEmoji(skill.id, skill.category);
  const installed = state.installed.includes(skill.id);
  const isCreated = state.createdSkills.some((x) => x.id === skill.id);
  const showAction = !isCreated;
  const heatText =
    skill.heat && skill.heat > 0 ? formatHeat(skill.heat) + ' 次使用' : '—';

  return (
    '<div class="proto-overlay" data-close-modal>' +
    '<div class="proto-modal skill-detail-modal" onclick="event.stopPropagation()">' +
    '<button type="button" class="proto-modal-close" data-close-modal>×</button>' +
    (showAction
      ? '<div class="skill-detail-top-action"><button type="button" class="btn-primary" data-modal-action="' +
        skill.id +
        '">' +
        (installed ? '立即使用' : '一键安装') +
        '</button></div>'
      : '') +
    '<div class="skill-detail-shell">' +
    '<div class="skill-detail-hero">' +
    '<div class="skill-detail-hero-icon" style="background:' +
    t.bg +
    '">' +
    emoji +
    '</div>' +
    '<div class="skill-detail-hero-text">' +
    '<h2 class="skill-detail-title">' +
    esc(skill.nameZh) +
    '</h2>' +
    '<p class="skill-detail-subtitle">' +
    esc(skill.nameEn) +
    '</p>' +
    '<p class="skill-detail-desc">' +
    esc(skill.description) +
    '</p></div></div>' +
    '<div class="skill-detail-meta">' +
    '<div class="skill-detail-meta-item"><span class="skill-detail-meta-label">分类</span>' +
    '<span class="skill-detail-meta-value skill-detail-tag" style="color:' +
    t.accent +
    ';background:' +
    t.bg +
    '">' +
    skill.category +
    '</span></div>' +
    '<div class="skill-detail-meta-item"><span class="skill-detail-meta-label">开发者</span>' +
    '<span class="skill-detail-meta-value">@' +
    esc(skill.developer) +
    '</span></div>' +
    '<div class="skill-detail-meta-item"><span class="skill-detail-meta-label">热度</span>' +
    '<span class="skill-detail-meta-value heat-badge">🔥 ' +
    heatText +
    '</span></div></div>' +
    '<div class="skill-detail-instructions">' +
    '<div class="skill-detail-section-label">具体指令</div>' +
    '<div class="skill-detail-md-body">' +
    mdToHtml(skill.skillMd || '') +
    '</div></div></div></div></div>'
  );
}

function openCreateSkill() {
  state.editSkillId = null;
  state.editActiveFile = 'SKILL.md';
  state.emojiPickerOpen = false;
  state.createAssetOpen = false;
  state.mySkillCategory = '我创建的';
  state.editDraft = {
    nameZh: '',
    nameEn: '',
    description: '',
    category: '办公',
    icon: '',
    metaDescription: '',
    whenToUse: '',
    fileContents: {
      'SKILL.md': '# Skill 标题\n\n## 触发条件\n描述模型应在何种场景下启用本 Skill。',
      'references/README.md': '# References\n\n在此目录放置参考文档、模板或示例数据。',
      'assets/.gitkeep': '',
    },
  };
  renderOverlays();
}

function openEditSkill(id) {
  const skill = state.createdSkills.find((s) => s.id === id);
  if (!skill) return;
  state.editSkillId = id;
  state.editActiveFile = 'SKILL.md';
  state.emojiPickerOpen = false;
  state.editDraft = {
    nameZh: skill.nameZh,
    nameEn: skill.nameEn,
    description: skill.description,
    category: skill.category,
    icon: skill.icon || '',
    metaDescription: skill.metaDescription || skill.description,
    whenToUse: skill.whenToUse || '',
    fileContents: {
      'SKILL.md': skill.skillMd || '',
      'references/README.md':
        (skill.referenceFiles && skill.referenceFiles['references/README.md']) ||
        '# References\n\n在此目录放置参考文档、模板或示例数据。',
      'assets/.gitkeep':
        (skill.referenceFiles && skill.referenceFiles['assets/.gitkeep']) || '',
    },
  };
  renderOverlays();
}

function saveEditSkill() {
  if (!state.editDraft) return;
  const d = state.editDraft;
  if (!d.nameZh || !d.nameEn || !d.description || !d.fileContents['SKILL.md']) {
    toast('请填写完整信息');
    return;
  }
  if (!state.editSkillId) {
    state.createdSkills.unshift({
      id: 'created-' + Date.now(),
      nameZh: d.nameZh,
      nameEn: d.nameEn,
      description: d.description,
      developer: '我',
      category: d.category,
      heat: 0,
      createdAt: new Date().toISOString().slice(0, 10),
      icon: d.icon || undefined,
      metaDescription: d.metaDescription,
      whenToUse: d.whenToUse,
      skillMd: d.fileContents['SKILL.md'],
      referenceFiles: {
        'references/README.md': d.fileContents['references/README.md'],
        'assets/.gitkeep': d.fileContents['assets/.gitkeep'],
      },
    });
    state.editSkillId = null;
    state.editDraft = null;
    state.emojiPickerOpen = false;
    toast('Skill 已创建');
    render();
    renderOverlays();
    return;
  }
  const idx = state.createdSkills.findIndex((s) => s.id === state.editSkillId);
  if (idx < 0) return;
  const skill = state.createdSkills[idx];
  state.createdSkills[idx] = Object.assign({}, skill, {
    nameZh: d.nameZh,
    nameEn: d.nameEn,
    description: d.description,
    category: d.category,
    icon: d.icon || undefined,
    metaDescription: d.metaDescription,
    whenToUse: d.whenToUse,
    skillMd: d.fileContents['SKILL.md'],
    referenceFiles: {
      'references/README.md': d.fileContents['references/README.md'],
      'assets/.gitkeep': d.fileContents['assets/.gitkeep'],
    },
  });
  state.editSkillId = null;
  state.editDraft = null;
  state.emojiPickerOpen = false;
  toast('技能已保存');
  render();
}

function skillEditSectionBlock(index, title, desc, bodyHtml) {
  return (
    '<section class="skill-edit-section-block">' +
    '<header class="skill-edit-section-head">' +
    '<span class="skill-edit-section-num">' +
    index +
    '</span>' +
    '<div><h3 class="skill-edit-section-title">' +
    title +
    '</h3>' +
    '<p class="skill-edit-section-desc">' +
    esc(desc) +
    '</p></div></header>' +
    '<div class="skill-edit-section-body">' +
    bodyHtml +
    '</div></section>'
  );
}

function renderEmojiPicker() {
  if (!state.emojiPickerOpen || !state.editDraft) return '';
  const d = state.editDraft;
  const t = CATEGORY_THEME[d.category] || CATEGORY_THEME['其他'];
  const iconPreview = d.icon || t.emoji;

  return (
    '<div class="proto-popover-layer" data-close-emoji-picker></div>' +
    '<div class="emoji-picker-panel proto-popover" style="left:50%;top:50%;transform:translate(-50%,-50%);position:fixed;z-index:2100" onclick="event.stopPropagation()">' +
    EMOJI_GROUPS.map(
      (group) =>
        '<div class="emoji-picker-group">' +
        '<div class="emoji-picker-group-label">' +
        esc(group.label) +
        '</div>' +
        '<div class="emoji-picker-grid">' +
        group.emojis
          .map(
            (emoji) =>
              '<button type="button" class="emoji-picker-item ' +
              (iconPreview === emoji ? 'emoji-picker-item-active' : '') +
              '" data-pick-emoji="' +
              emoji +
              '">' +
              emoji +
              '</button>',
          )
          .join('') +
        '</div></div>',
    ).join('') +
    '</div>'
  );
}

function renderSkillEditModal() {
  const d = state.editDraft;
  if (!d) return '';
  const cats = ['法律咨询', '开发', '财务分析', '办公', '其他'];
  const t = CATEGORY_THEME[d.category] || CATEGORY_THEME['其他'];
  const iconPreview = d.icon || t.emoji;
  const editorLabel =
    state.editActiveFile === 'SKILL.md'
      ? 'SKILL.md'
      : state.editActiveFile.split('/').slice(1).join(' / ');

  const fileTree = [
    { key: 'SKILL.md', label: 'SKILL.md', nested: false, folder: false },
    { key: 'references', label: 'references', nested: false, folder: true },
    { key: 'references/README.md', label: 'README.md', nested: true, folder: false },
    { key: 'assets', label: 'assets', nested: false, folder: true },
    { key: 'assets/.gitkeep', label: '.gitkeep', nested: true, folder: false },
  ]
    .map((f) => {
      if (f.folder) {
        return (
          '<button type="button" class="skill-edit-file-item skill-edit-file-item-folder" disabled>📁 ' +
          f.label +
          '</button>'
        );
      }
      const active = state.editActiveFile === f.key;
      return (
        '<button type="button" class="skill-edit-file-item ' +
        (f.nested ? 'skill-edit-file-item-nested ' : '') +
        (active ? 'skill-edit-file-item-active' : '') +
        '" data-edit-file="' +
        f.key +
        '">📄 ' +
        f.label +
        '</button>'
      );
    })
    .join('');

  return (
    '<div class="proto-overlay" data-close-edit>' +
    '<div class="proto-modal skill-edit-modal" onclick="event.stopPropagation()">' +
    '<button type="button" class="proto-modal-close" data-close-edit>×</button>' +
    '<div class="skill-edit-shell">' +
    '<div class="skill-edit-header">' +
    '<h2 class="skill-edit-title">' +
    (state.editSkillId ? '编辑 Skill' : '创建 Skill') +
    '</h2>' +
    '<p class="skill-edit-subtitle">自定义编排标准化 Skill 内容：基础信息 + SKILL.md + reference 文件</p></div>' +
    '<div class="skill-edit-body">' +
    '<div class="skill-edit-left">' +
    skillEditSectionBlock(
      '01',
      '前端展示配置',
      '卡片与列表中用户可见的信息',
      '<div class="skill-edit-field"><label>名称与图标</label>' +
        '<div class="skill-edit-name-row">' +
        '<input class="proto-input" data-edit-field="nameZh" value="' +
        esc(d.nameZh) +
        '" placeholder="例如：竞品监控日报" />' +
        '<button type="button" class="skill-edit-icon-btn" data-open-emoji-picker style="background:' +
        t.bg +
        '" title="选择图标">' +
        iconPreview +
        '</button></div></div>' +
        '<div class="skill-edit-field"><label>简介</label><input class="proto-input" data-edit-field="description" value="' +
        esc(d.description) +
        '" placeholder="一句话描述能力（前端卡片展示）" /></div>' +
        '<div class="skill-edit-field"><label>分类</label><select class="proto-input" data-edit-field="category">' +
        cats
          .map(
            (c) =>
              '<option value="' + c + '"' + (d.category === c ? ' selected' : '') + '>' + c + '</option>',
          )
          .join('') +
        '</select></div>',
    ) +
    skillEditSectionBlock(
      '02',
      'Skill 元数据（核心标识与触发规则）',
      '模型识别与调度 Skill 的底层字段',
      '<div class="skill-edit-field"><label>name（仅支持英文字母）</label><input class="proto-input" data-edit-field="nameEn" value="' +
        esc(d.nameEn) +
        '" placeholder="例如 my-custom-skill" /></div>' +
        '<div class="skill-edit-field"><label>description</label><input class="proto-input" data-edit-field="metaDescription" value="' +
        esc(d.metaDescription) +
        '" placeholder="一句话描述能力（元数据）" /></div>' +
        '<div class="skill-edit-field"><label>when_to_use</label><input class="proto-input" data-edit-field="whenToUse" value="' +
        esc(d.whenToUse) +
        '" placeholder="模型判断何时启用的依据（选填）" /></div>',
    ) +
    skillEditSectionBlock(
      '03',
      '文件结构',
      'Skill 包内的标准目录与文件',
      '<div class="skill-edit-file-header"><span class="text-xs text-[#8C8C8C]">点击文件在右侧编辑内容</span>' +
        '<button type="button" class="skill-edit-file-add">+ 添加文件夹</button></div>' +
        '<div class="skill-edit-file-tree">' +
        fileTree +
        '</div>',
    ) +
    '</div>' +
    '<div class="skill-edit-right">' +
    '<div class="skill-edit-editor-head">Skills &gt; <b>' +
    editorLabel +
    '</b></div>' +
    '<div class="skill-edit-editor-area">' +
    '<textarea class="skill-edit-editor-textarea" data-edit-file-content spellcheck="false">' +
    esc(d.fileContents[state.editActiveFile] || '') +
    '</textarea></div></div></div>' +
    '<div class="skill-edit-footer">' +
    '<button type="button" class="btn-default" data-close-edit>取消</button>' +
    '<button type="button" class="btn-primary" data-save-edit>保存</button></div></div></div></div>'
  );
}

function renderConfirmDialog() {
  const c = state.confirmDialog;
  if (!c) return '';
  return (
    '<div class="proto-overlay" data-close-confirm>' +
    '<div class="proto-confirm" onclick="event.stopPropagation()">' +
    '<h3 class="proto-confirm-title">' +
    esc(c.title) +
    '</h3>' +
    '<p class="proto-confirm-body">' +
    esc(c.body) +
    '</p>' +
    '<div class="proto-confirm-actions">' +
    '<button type="button" class="btn-default" data-close-confirm>取消</button>' +
    '<button type="button" class="' +
    (c.danger ? 'btn-danger' : 'btn-primary') +
    '" data-confirm-ok>确认</button></div></div></div>'
  );
}

function renderOverlays() {
  let html = '';
  if (state.toast) html += '<div class="proto-toast">' + esc(state.toast) + '</div>';
  if (state.detailSkillId) html += renderSkillDetailModal();
  if (state.editDraft) html += renderSkillEditModal();
  if (state.emojiPickerOpen) html += renderEmojiPicker();
  if (state.confirmDialog) html += renderConfirmDialog();

  if (state.userMenuOpen) {
    const items = [
      ['workbench', '🤖 智能体工作台'],
      ['profile', '👤 个人信息'],
      ['points', '📋 积分明细'],
      ['recharge', '💰 充值积分'],
      ['earn', '🎁 做任务赚积分'],
      ['logout', '🚪 退出登录'],
    ];
    html +=
      '<div class="proto-popover-layer" id="user-menu-layer"></div>' +
      '<div class="proto-popover-menu proto-popover" style="left:12px;bottom:72px;position:fixed;background:#fff">' +
      items
        .map(([k, l], i) => {
          const sep = i === 5 ? '<div style="border-top:1px solid #f0f0f0;margin:4px 0"></div>' : '';
          return (
            sep +
            '<button type="button" class="user-popover-menu-item flex items-center gap-2 px-3 py-2 text-sm ' +
            (k === 'logout' ? 'text-[#F5222D]' : 'text-[#262626]') +
            '" data-user-menu="' +
            k +
            '">' +
            l +
            '</button>'
          );
        })
        .join('') +
      '</div>';
  }

  if (state.skillPopover === 'skill') {
    const mySkills = getMySkillsForPicker();
    html +=
      '<div class="proto-popover-layer" data-close-popover></div>' +
      '<div class="proto-popover" style="left:320px;bottom:120px;position:fixed;width:260px" onclick="event.stopPropagation()">' +
      '<div class="text-xs text-[#8C8C8C] mb-2">我的技能</div>' +
      (mySkills.length
        ? mySkills
            .map((s) => {
              const theme = CATEGORY_THEME[s.category] || CATEGORY_THEME['其他'];
              const emoji = getSkillEmoji(s.id, s.category);
              return (
                '<button type="button" class="flex gap-2 p-2 rounded-lg hover:bg-[#F2F3F5] w-full text-left border-none bg-transparent cursor-pointer" data-pick-skill="' +
                s.id +
                '"><span class="w-7 h-7 rounded-lg flex items-center justify-center" style="background:' +
                theme.bg +
                '">' +
                emoji +
                '</span><span><div class="text-sm">' +
                esc(s.nameZh) +
                '</div><div class="text-xs text-[#8C8C8C]">' +
                esc(s.nameEn) +
                '</div></span></button>'
              );
            })
            .join('')
        : '<div class="text-sm text-[#8C8C8C] py-4 text-center">暂无技能</div>') +
      '<button type="button" class="link-btn" data-action="go-skills-store">查看更多 →</button></div>';
  }

  if (state.skillPopover === 'mcp') {
    html +=
      '<div class="proto-popover-layer" data-close-popover></div>' +
      '<div class="proto-popover" style="left:400px;bottom:120px;position:fixed;width:260px">' +
      '<div class="text-xs text-[#8C8C8C] mb-2">我的 MCP 工具</div>' +
      MCP_PLAZA_TOOLS.filter((t) => state.installedMcp.includes(t.id))
        .map(
          (t) =>
            '<button type="button" class="w-full text-left p-2 rounded-lg bg-[#FBFBFD] border text-sm mb-1" data-select-mcp="' + t.id + '"><div>' + t.name + '</div><div class="text-xs text-[#8C8C8C]">' + esc(t.description) + '</div></button>',
        )
        .join('') +
      '<button type="button" class="link-btn" data-action="connect-mcp">接入工具 →</button></div>';
  }


  if (state.mcpConnectOpen) {
    html +=
      '<div class="proto-modal-backdrop" data-close-mcp-connect></div>' +
      '<div class="proto-modal" style="max-width:560px;padding:24px">' +
      '<h2 style="font-size:18px;font-weight:600;margin:0 0 8px">接入 MCP 工具</h2>' +
      '<div style="display:flex;gap:8px;margin-bottom:16px">' +
      '<button type="button" data-mcp-mode="json" class="btn-mode ' + (state.mcpConnectMode === 'json' ? 'btn-mode-active' : '') + '">JSON 导入</button>' +
      '<button type="button" data-mcp-mode="url" class="btn-mode ' + (state.mcpConnectMode === 'url' ? 'btn-mode-active' : '') + '">URL 配置</button></div>' +
      '<div style="margin-bottom:12px"><label>名称</label><input id="mcp-connect-name" class="proto-input w-full" /></div>' +
      (state.mcpConnectMode === 'json'
        ? '<div><label>JSON 配置</label><textarea id="mcp-connect-config" class="proto-input w-full" rows="5"></textarea></div>'
        : '<div><label>服务地址 URL</label><input id="mcp-connect-url" class="proto-input w-full" /></div>') +
      '<div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px">' +
      '<button type="button" data-close-mcp-connect>取消</button>' +
      '<button type="button" class="btn-primary" data-submit-mcp-connect>确认接入</button></div></div>';
  }

  if (state.skillCreatorOpen) {
    html +=
      '<div class="proto-modal-backdrop" data-close-skill-creator></div>' +
      '<div class="proto-modal skill-creator-shell" style="max-width:560px;padding:24px">' +
      '<div class="skill-creator-head">' +
      '<div class="skill-creator-head-icon">⚡</div>' +
      '<div><h2 class="skill-creator-title">Skill Creator · 一句话生成</h2>' +
      '<p class="skill-creator-subtitle">用自然语言描述能力场景，AI 将自动生成完整 Skill 配置</p></div></div>' +
      '<div class="skill-creator-field"><label>一句话描述</label>' +
      '<textarea id="skill-creator-prompt" class="proto-input w-full" rows="4" placeholder="例如：帮我根据销售会议录音，自动生成客户跟进建议与待办清单">' +
      esc(state.skillCreatorPrompt || '') +
      '</textarea></div>' +
      '<div class="skill-creator-field"><label>分类</label>' +
      '<select id="skill-creator-category" class="proto-input w-full">' +
      ['办公', '开发', '财务分析', '法律咨询', '其他']
        .map(
          (c) =>
            '<option value="' +
            c +
            '"' +
            (state.skillCreatorCategory === c ? ' selected' : '') +
            '>' +
            c +
            '</option>',
        )
        .join('') +
      '</select></div>' +
      '<div class="skill-creator-footer">' +
      '<button type="button" data-close-skill-creator>取消</button>' +
      '<button type="button" class="btn-primary" data-submit-skill-creator>生成 Skill</button></div></div>';
  }

  overlayRoot.innerHTML = html;
  bindOverlayEvents();
}

function bindEvents() {
  app.querySelectorAll('[data-nav]').forEach(
    (el) =>
      (el.onclick = () => {
        state.page = el.dataset.nav;
        if (['home', 'knowledge', 'skills', 'task'].includes(state.page)) {
          state.mainPage = state.page;
        }
        render();
      }),
  );

  app.querySelector('[data-action="go-home"]')?.addEventListener('click', (e) => {
    e.preventDefault();
    state.page = 'home';
    state.mainPage = 'home';
    render();
  });

  const userBtn = document.getElementById('user-panel-btn');
  if (userBtn) {
    userBtn.onclick = (e) => {
      e.stopPropagation();
      state.userMenuOpen = !state.userMenuOpen;
      renderOverlays();
    };
  }

  const input = document.getElementById('home-input');
  if (input) {
    input.oninput = () => {
      state.inputValue = input.value;
      const btn = document.getElementById('btn-send');
      if (btn) {
        if (state.inputValue.trim()) btn.removeAttribute('disabled');
        else btn.setAttribute('disabled', 'disabled');
      }
      const syncBtn = document.getElementById('btn-sync-agent');
      if (syncBtn) {
        if (state.inputValue.trim()) syncBtn.removeAttribute('disabled');
        else syncBtn.setAttribute('disabled', 'disabled');
      }
    };
    input.onkeydown = (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        submitTask();
      }
    };
  }

  document.getElementById('btn-send')?.addEventListener('click', submitTask);
  document.getElementById('btn-sync-agent')?.addEventListener('click', syncToAgent);
  document.getElementById('btn-skill-pop')?.addEventListener('click', (e) => {
    e.stopPropagation();
    state.skillPopover = state.skillPopover === 'skill' ? null : 'skill';
    state.userMenuOpen = false;
    renderOverlays();
  });
  document.getElementById('btn-mcp-pop')?.addEventListener('click', (e) => {
    e.stopPropagation();
    state.skillPopover = state.skillPopover === 'mcp' ? null : 'mcp';
    renderOverlays();
  });

  app.querySelectorAll('[data-mode]').forEach(
    (b) =>
      (b.onclick = () => {
        state.chatMode = b.dataset.mode;
        render();
      }),
  );
  app.querySelectorAll('[data-query]').forEach(
    (b) =>
      (b.onclick = () => {
        state.inputValue = b.dataset.query;
        render();
      }),
  );
  app.querySelector('[data-action="remove-skill-tag"]')?.addEventListener('click', () => {
    state.skillTag = null;
    render();
  });
  app.querySelector('[data-action="remove-mcp-tag"]')?.addEventListener('click', () => {
    state.mcpTag = null;
    render();
  });
  app.querySelectorAll('[data-skills-view]').forEach(
    (b) =>
      (b.onclick = () => {
        state.skillsView = b.dataset.skillsView;
        render();
      }),
  );
  app.querySelector('[data-toggle-create-asset]')?.addEventListener('click', (e) => {
    e.stopPropagation();
    state.createAssetOpen = !state.createAssetOpen;
    render();
  });
  app.querySelectorAll('[data-create-asset]').forEach(
    (b) =>
      (b.onclick = (e) => {
        e.stopPropagation();
        state.createAssetOpen = false;
        if (b.dataset.createAsset === 'mcp') {
          state.createAssetOpen = false;
          state.mcpConnectOpen = true;
          renderOverlays();
        } else if (b.dataset.createAsset === 'skill') {
          state.createAssetOpen = false;
          state.skillCreatorOpen = true;
          state.skillCreatorPrompt = '';
          state.skillCreatorCategory = '办公';
          renderOverlays();
        }
      }),
  );
  const plazaSearch = document.getElementById('plaza-search');
  if (plazaSearch) {
    plazaSearch.oninput = () => {
      state.plazaKeyword = plazaSearch.value;
      render();
    };
  }
  app.querySelectorAll('[data-plaza-type]').forEach(
    (b) =>
      (b.onclick = () => {
        state.plazaTypeFilter = b.dataset.plazaType;
        render();
      }),
  );
  app.querySelectorAll('[data-plaza-cat]').forEach(
    (b) =>
      (b.onclick = () => {
        state.plazaCategoryFilter = b.dataset.plazaCat;
        render();
      }),
  );
  app.querySelectorAll('[data-plaza-add]').forEach(
    (b) =>
      (b.onclick = () => {
        const [kind, id] = b.dataset.plazaAdd.split(':');
        if (state.skillsView === 'assets') {
          if (kind === 'skill') useSkillOnHome(id);
          else {
            const tool = MCP_PLAZA_TOOLS.find((t) => t.id === id);
            if (tool) useMcpOnHome(id, tool.nameZh || tool.name);
          }
          return;
        }
        if (kind === 'skill') handleSkillAction(id);
        else handleMcpAction(id);
      }),
  );
  app.querySelectorAll('[data-plaza-detail]').forEach(
    (b) =>
      (b.onclick = () => {
        const [kind, id] = b.dataset.plazaDetail.split(':');
        if (kind === 'skill') {
          state.detailSkillId = id;
          renderOverlays();
        } else {
          const tool = MCP_PLAZA_TOOLS.find((t) => t.id === id);
          if (tool) toast((tool.nameZh || tool.name) + '：' + tool.description);
        }
      }),
  );
  app.querySelectorAll('[data-asset-type]').forEach(
    (b) =>
      (b.onclick = () => {
        state.assetTypeFilter = b.dataset.assetType;
        render();
      }),
  );
  app.querySelectorAll('[data-asset-source]').forEach(
    (b) =>
      (b.onclick = () => {
        state.assetSourceFilter = b.dataset.assetSource;
        render();
      }),
  );
  
  app.querySelectorAll('[data-detail]').forEach(
    (b) =>
      (b.onclick = (e) => {
        e.stopPropagation();
        state.detailSkillId = b.dataset.detail;
        renderOverlays();
      }),
  );
  app.querySelectorAll('[data-skill-action]').forEach(
    (b) =>
      (b.onclick = (e) => {
        e.stopPropagation();
        handleSkillAction(b.dataset.skillAction);
      }),
  );
  app.querySelectorAll('[data-use-skill]').forEach(
    (b) =>
      (b.onclick = (e) => {
        e.stopPropagation();
        useSkillOnHome(b.dataset.useSkill);
      }),
  );
  app.querySelectorAll('[data-uninstall]').forEach(
    (b) =>
      (b.onclick = (e) => {
        e.stopPropagation();
        const skill = getSkillById(b.dataset.uninstall);
        if (!skill) return;
        state.confirmDialog = {
          title: '确认卸载',
          body: '确定要卸载技能「' + skill.nameZh + '」吗？',
          danger: true,
          onOk: () => {
            state.installed = state.installed.filter((id) => id !== skill.id);
            toast('已卸载');
            render();
          },
        };
        renderOverlays();
      }),
  );
  app.querySelectorAll('[data-edit-skill]').forEach(
    (b) =>
      (b.onclick = (e) => {
        e.stopPropagation();
        openEditSkill(b.dataset.editSkill);
      }),
  );
  app.querySelectorAll('[data-delete-skill]').forEach(
    (b) =>
      (b.onclick = (e) => {
        e.stopPropagation();
        const skill = state.createdSkills.find((s) => s.id === b.dataset.deleteSkill);
        if (!skill) return;
        state.confirmDialog = {
          title: '确认删除',
          body: '确定要删除技能「' + skill.nameZh + '」吗？删除后不可恢复。',
          danger: true,
          onOk: () => {
            state.createdSkills = state.createdSkills.filter((s) => s.id !== skill.id);
            state.installed = state.installed.filter((id) => id !== skill.id);
            toast('已删除');
            render();
          },
        };
        renderOverlays();
      }),
  );
  app.querySelectorAll('[data-skill-id]').forEach((card) => {
    if (card.dataset.cardMode === 'created') return;
    card.onclick = (e) => {
      if (e.target.closest('button')) return;
      state.detailSkillId = card.dataset.skillId;
      renderOverlays();
    };
  });
  app.querySelector('[data-action="back-main"]')?.addEventListener('click', () => {
    state.page = state.mainPage;
    render();
  });
  app.querySelector('[data-action="back-workbench"]')?.addEventListener('click', () => {
    state.page = 'agent-workbench';
    render();
  });
  app.querySelectorAll('[data-agent]').forEach(
    (el) =>
      (el.onclick = () => {
        if (el.dataset.agent === 'agent-sales-insight') {
          state.activeAgentId = el.dataset.agent;
          state.page = 'agent-canvas';
          render();
        }
      }),
  );
}

function bindOverlayEvents() {
  overlayRoot.querySelectorAll('[data-close-modal]').forEach(
    (el) =>
      (el.onclick = () => {
        state.detailSkillId = null;
        renderOverlays();
      }),
  );
  overlayRoot.querySelectorAll('[data-modal-action]').forEach(
    (el) =>
      (el.onclick = () => {
        handleSkillAction(el.dataset.modalAction);
        state.detailSkillId = null;
        renderOverlays();
      }),
  );
  overlayRoot.querySelector('#user-menu-layer')?.addEventListener('click', () => {
    state.userMenuOpen = false;
    renderOverlays();
  });
  overlayRoot.querySelectorAll('[data-user-menu]').forEach(
    (el) =>
      (el.onclick = () => {
        const k = el.dataset.userMenu;
        state.userMenuOpen = false;
        if (k === 'workbench') {
          state.mainPage = state.page;
          state.page = 'agent-workbench';
          render();
          return;
        }
        if (k === 'logout') toast('已退出登录');
        else toast(el.textContent.trim() + '（原型演示）');
        renderOverlays();
      }),
  );
  overlayRoot.querySelectorAll('[data-close-popover]').forEach(
    (el) =>
      (el.onclick = () => {
        state.skillPopover = null;
        renderOverlays();
      }),
  );
  overlayRoot.querySelectorAll('[data-pick-skill]').forEach(
    (el) =>
      (el.onclick = () => {
        const s = getSkillById(el.dataset.pickSkill);
        if (s) {
          state.skillTag = { id: s.id, nameZh: s.nameZh, nameEn: s.nameEn };
          state.page = 'home';
          state.mainPage = 'home';
          state.skillPopover = null;
          toast('已选择技能 ' + s.nameZh);
          render();
        }
      }),
  );
  overlayRoot.querySelector('[data-action="go-skills-store"]')?.addEventListener('click', () => {
    state.page = 'skills';
    state.skillsView = 'marketplace';
    state.skillPopover = null;
    render();
  });
  overlayRoot.querySelector('[data-action="connect-mcp"]')?.addEventListener('click', () => {
    state.skillPopover = null;
    state.mcpConnectOpen = true;
    renderOverlays();
  });
  overlayRoot.querySelectorAll('[data-select-mcp]').forEach(
    (el) =>
      (el.onclick = () => {
        const tool = MCP_PLAZA_TOOLS.find((t) => t.id === el.dataset.selectMcp);
        if (tool) {
          state.mcpTag = { id: tool.id, name: tool.nameZh || tool.name };
          state.skillPopover = null;
          toast('已选择 MCP ' + (tool.nameZh || tool.name));
          render();
        }
      }),
  );
  overlayRoot.querySelectorAll('[data-close-mcp-connect]').forEach(
    (el) =>
      (el.onclick = () => {
        state.mcpConnectOpen = false;
        renderOverlays();
      }),
  );
  overlayRoot.querySelectorAll('[data-mcp-mode]').forEach(
    (el) =>
      (el.onclick = () => {
        state.mcpConnectMode = el.dataset.mcpMode;
        renderOverlays();
      }),
  );
  overlayRoot.querySelector('[data-submit-mcp-connect]')?.addEventListener('click', () => {
    const nameEl = document.getElementById('mcp-connect-name');
    const name = nameEl ? nameEl.value.trim() : '自定义 MCP';
    if (!name) {
      toast('请填写名称');
      return;
    }
    const id = 'custom-mcp-' + Date.now();
    state.installedMcp.push(id);
    state.mcpTag = { id: id, name: name };
    state.mcpConnectOpen = false;
    toast('MCP 工具已接入');
    render();
  });

  overlayRoot.querySelectorAll('[data-close-skill-creator]').forEach(
    (el) =>
      (el.onclick = () => {
        state.skillCreatorOpen = false;
        renderOverlays();
      }),
  );
  overlayRoot.querySelector('[data-submit-skill-creator]')?.addEventListener('click', () => {
    const promptEl = document.getElementById('skill-creator-prompt');
    const catEl = document.getElementById('skill-creator-category');
    const prompt = promptEl ? promptEl.value.trim() : '';
    if (!prompt) {
      toast('请用一句话描述你想创建的 Skill');
      return;
    }
    const category = catEl ? catEl.value : '办公';
    const nameZh = prompt.length > 20 ? prompt.slice(0, 20) + '…' : prompt;
    const nameEn =
      prompt
        .trim()
        .toLowerCase()
        .replace(/[\s_]+/g, '-')
        .replace(/[^a-z0-9-]/g, '')
        .slice(0, 48) || 'skill-' + Date.now();
    state.createdSkills.unshift({
      id: 'created-' + Date.now(),
      nameZh,
      nameEn,
      description: prompt,
      developer: '我',
      category,
      heat: 0,
      createdAt: new Date().toISOString().slice(0, 10),
      skillMd: '# ' + nameZh + '\n\n## 用户描述\n' + prompt,
    });
    state.skillCreatorOpen = false;
    state.mySkillCategory = '我创建的';
    toast('Skill 已生成');
    render();
    renderOverlays();
  });

  overlayRoot.querySelectorAll('[data-close-edit]').forEach(
    (el) =>
      (el.onclick = () => {
        state.editSkillId = null;
        state.editDraft = null;
        state.emojiPickerOpen = false;
        renderOverlays();
      }),
  );
  overlayRoot.querySelector('[data-save-edit]')?.addEventListener('click', saveEditSkill);
  overlayRoot.querySelectorAll('[data-edit-field]').forEach((el) => {
    el.oninput = () => {
      if (!state.editDraft) return;
      state.editDraft[el.dataset.editField] = el.value;
      if (el.dataset.editField === 'category' || el.dataset.editField === 'icon') {
        renderOverlays();
      }
    };
    if (el.tagName === 'SELECT') {
      el.onchange = () => {
        if (!state.editDraft) return;
        state.editDraft[el.dataset.editField] = el.value;
        renderOverlays();
      };
    }
  });
  overlayRoot.querySelector('[data-open-emoji-picker]')?.addEventListener('click', (e) => {
    e.stopPropagation();
    state.emojiPickerOpen = !state.emojiPickerOpen;
    renderOverlays();
  });
  overlayRoot.querySelectorAll('[data-close-emoji-picker]').forEach(
    (el) =>
      (el.onclick = () => {
        state.emojiPickerOpen = false;
        renderOverlays();
      }),
  );
  overlayRoot.querySelectorAll('[data-pick-emoji]').forEach(
    (el) =>
      (el.onclick = () => {
        if (!state.editDraft) return;
        state.editDraft.icon = el.dataset.pickEmoji;
        state.emojiPickerOpen = false;
        renderOverlays();
      }),
  );
  overlayRoot.querySelectorAll('[data-edit-file]').forEach(
    (el) =>
      (el.onclick = () => {
        const ta = overlayRoot.querySelector('[data-edit-file-content]');
        if (ta && state.editDraft) {
          state.editDraft.fileContents[state.editActiveFile] = ta.value;
        }
        state.editActiveFile = el.dataset.editFile;
        renderOverlays();
      }),
  );
  const fileTa = overlayRoot.querySelector('[data-edit-file-content]');
  if (fileTa) {
    fileTa.oninput = () => {
      if (state.editDraft) {
        state.editDraft.fileContents[state.editActiveFile] = fileTa.value;
      }
    };
  }

  overlayRoot.querySelectorAll('[data-close-confirm]').forEach(
    (el) =>
      (el.onclick = () => {
        state.confirmDialog = null;
        renderOverlays();
      }),
  );
  overlayRoot.querySelector('[data-confirm-ok]')?.addEventListener('click', () => {
    const c = state.confirmDialog;
    if (c && c.onOk) c.onOk();
    state.confirmDialog = null;
    renderOverlays();
  });
}

function handleMcpAction(id) {
  const tool = MCP_PLAZA_TOOLS.find((t) => t.id === id);
  if (!tool) return;
  if (state.installedMcp.includes(id)) {
    useMcpOnHome(id, tool.nameZh || tool.name);
  } else {
    installMcp(id);
  }
}

function useMcpOnHome(id, name) {
  state.mcpTag = { id, name };
  state.page = 'home';
  state.mainPage = 'home';
  toast('已带入 MCP「' + name + '」');
  render();
}

function useSkillOnHome(id) {
  const s = getSkillById(id);
  if (!s) return;
  state.skillTag = { id: s.id, nameZh: s.nameZh, nameEn: s.nameEn };
  state.page = 'home';
  state.mainPage = 'home';
  toast('已带入技能「' + s.nameZh + '」');
  render();
}

function handleSkillAction(id) {
  const s = getSkillById(id);
  if (!s) return;
  if (state.installed.includes(id)) {
    useSkillOnHome(id);
  } else {
    state.installed.push(id);
    toast('「' + s.nameZh + '」已安装到我的资产');
    render();
  }
}

function submitTask() {
  if (!state.inputValue.trim()) return;
  state.page = 'task';
  render();
}

render();

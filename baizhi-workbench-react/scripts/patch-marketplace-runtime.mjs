import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const p = path.join(__dirname, 'prototype-runtime.js');
let s = fs.readFileSync(p, 'utf8');

s = s.replace(
  "const MCP_CATEGORIES = ['全部', '浏览器', '开发', '搜索', '文件', '数据', '协作'];",
  `const PLAZA_TYPE_TABS = ['全部', 'Skill', 'MCP'];
const PLAZA_CATEGORY_TABS = ['全部', '开发', '财务', '办公', '法律咨询', '其他'];
const SKILL_TO_PLAZA_CAT = { '法律咨询': '法律咨询', '开发': '开发', '财务分析': '财务', '办公': '办公', '其他': '其他' };`,
);

s = s.replace(
  `  skillsTab: 'store',
  skillCategory: '全部',
  mcpCategory: '全部',`,
  `  skillsTab: 'plaza',
  plazaTypeFilter: '全部',
  plazaCategoryFilter: '全部',
  plazaKeyword: '',`,
);

const helpers = `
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

function renderPlazaCard(item) {
  const isMcp = item.kind === 'mcp';
  const added = isMcp ? state.installedMcp.includes(item.id) : state.installed.includes(item.id);
  const badgeClass = isMcp ? 'plaza-type-badge-mcp' : 'plaza-type-badge-skill';
  const badgeLabel = isMcp ? '🔌 MCP' : '⚡ Skill';
  return (
    '<article class="plaza-card">' +
    '<motion-div class="plaza-card-top">' +
    '<span class="plaza-type-badge ' + badgeClass + '">' + badgeLabel + '</span>' +
    '<span class="plaza-category-label">' + esc(item.category) + '</span></div>' +
    '<div class="plaza-card-body">' +
    '<h3 class="plaza-card-title">' + esc(item.nameZh) + '</h3>' +
    '<p class="plaza-card-subtitle">' + esc(item.nameEn) + '</p>' +
    '<p class="plaza-card-desc">' + esc(item.description) + '</p></motion-div>' +
    '<div class="plaza-card-footer">' +
    '<div class="plaza-card-meta">' +
    '<span class="plaza-heat">🔥 ' + formatHeat(item.heat) + '</span>' +
    '<span class="plaza-developer">@' + esc(item.developer) + '</span></div>' +
    '<div class="plaza-card-actions">' +
    '<button type="button" class="plaza-btn plaza-btn-ghost" data-plaza-detail="' + item.kind + ':' + item.id + '">详情</button>' +
    '<button type="button" class="plaza-btn ' + (added ? 'plaza-btn-added' : 'plaza-btn-add') + '" data-plaza-add="' + item.kind + ':' + item.id + '">' +
    (added ? '✓ 已添加' : '+ 添加') +
    '</button></div></div></article>'
  ).replace(/motion-div/g, 'motion-div').replace(/<\/motion-div>/g, '</div>').replace(/<motion-div/g, '<div');
}

function renderMarketplaceBody() {
  const items = filterPlazaItems(buildPlazaItems());
  const typeTabs = PLAZA_TYPE_TABS.map(
    (tab) =>
      '<button type="button" class="marketplace-type-tab ' +
      (state.plazaTypeFilter === tab ? 'marketplace-type-tab-active' : '') +
      '" data-plaza-type="' + tab + '">' + tab + '</button>',
  ).join('');
  const catTabs = PLAZA_CATEGORY_TABS.map(
    (cat) =>
      '<button type="button" class="marketplace-category-tab ' +
      (state.plazaCategoryFilter === cat ? 'marketplace-category-tab-active' : '') +
      '" data-plaza-cat="' + cat + '">' + cat + '</button>',
  ).join('');
  return (
    '<motion-div class="marketplace-tab">' +
    '<section class="marketplace-hero">' +
    '<h2 class="marketplace-slogan">用 MCP 缝合世界，用 Skill 驱动未来。</h2>' +
    '<p class="marketplace-guide">欢迎来到 <strong>百智AI</strong> 的全能中心，这是专为高效人士打造的 AI 扩展坞。我们把底层的 MCP 数据连接与上层的 Skill 业务逻辑完美融合。你可以像拼积木一样，在广场中自由组合全球创作者的智慧结晶，也可以化身造物主，几步发布你的专属协议与技能。</p>' +
    '<input type="search" class="marketplace-search proto-input" id="plaza-search" placeholder="搜索 MCP / Skill 工具名称、描述、开发者…" value="' +
    esc(state.plazaKeyword || '') +
    '" /></section>' +
    '<div class="marketplace-filter-bar">' +
    '<div class="marketplace-type-tabs">' + typeTabs + '</div>' +
    '<div class="marketplace-category-tabs">' + catTabs + '</motion-div></div>' +
    '<div class="text-xs text-[#8C8C8C] mb-4">共 ' + items.length + ' 个扩展 · ' + state.plazaTypeFilter + ' · ' + state.plazaCategoryFilter + '</div>' +
    (items.length
      ? '<div class="grid plaza-grid gap-4">' + items.map(renderPlazaCard).join('') + '</div>'
      : '<div class="ai-empty-state text-center py-16 text-[#8C8C8C]">暂无匹配的 MCP 或 Skill</div>') +
    '</div>'
  ).replace(/motion-div/g, 'div').replace(/<\/motion-div>/g, '</motion-div>').replace(/<motion-div/g, '<div');
}
`;

if (!s.includes('function buildPlazaItems')) {
  s = s.replace('function renderSkills() {', helpers + '\nfunction renderSkills() {');
}

const start = s.indexOf('function renderSkills() {');
const end = s.indexOf('function renderMcpCard(');
if (start < 0 || end < 0) throw new Error('renderSkills block not found');

const newRenderSkills = `function renderSkills() {
  const tabs =
    '<div class="skills-segment">' +
    '<button type="button" class="skills-segment-item ' +
    (state.skillsTab === 'plaza' ? 'skills-segment-item-active' : '') +
    '" data-skills-tab="plaza">🧩 扩展坞</button>' +
    '<button type="button" class="skills-segment-item ' +
    (state.skillsTab === 'assets' ? 'skills-segment-item-active' : '') +
    '" data-skills-tab="assets">⚡ 我的资产</button></div>';

  let body = '';
  if (state.skillsTab === 'plaza') {
    body = renderMarketplaceBody();
  } else {
    const list =
      state.mySkillCategory === '我创建的'
        ? state.createdSkills
        : state.installed.map((id) => STORE_SKILLS.find((s) => s.id === id)).filter(Boolean);
    const mode = state.mySkillCategory === '我创建的' ? 'created' : 'installed';
    const listHint = state.mySkillCategory === '我创建的' ? '自建技能管理' : '已安装技能';
    body =
      '<div class="flex flex-wrap gap-2 mb-4">' +
      MY_SKILL_CATEGORIES.map(
        (c) =>
          '<button type="button" class="category-pill ' +
          (state.mySkillCategory === c ? 'category-pill-active' : '') +
          '" data-my-cat="' + c + '">' + c + '</button>',
      ).join('') +
      '</div>' +
      '<div class="text-xs text-[#8C8C8C] mb-4">共 ' + list.length + ' 个技能 · ' + listHint + '</motion-div>' +
      (list.length
        ? '<div class="grid skills-grid gap-4">' + list.map((s) => renderSkillCard(s, mode)).join('') + '</div>'
        : '<motion-div class="ai-empty-state text-center py-16 text-[#8C8C8C]">' +
          (state.mySkillCategory === '我创建的' ? '暂无自建技能' : '暂无已安装技能，去扩展坞看看吧') +
          '</div>');
    body = body.replace(/motion-div/g, 'motion-div').replace(/<\/motion-div>/g, '</div>').replace(/<motion-div/g, '<motion-div');
    body = body.replace(/motion-div/g, 'div');
  }

  return (
    '<div class="h-full overflow-y-auto bg-[#F7F7FA]">' +
    '<div class="skills-page-header sticky top-0 z-20 px-8 pt-6 pb-5 border-b border-[#F0F0F0]/80" style="background:rgba(247,247,250,.95)">' +
    '<div class="flex items-start justify-between gap-4">' +
    '<div><h1 class="text-xl font-semibold m-0">技能 <span class="text-[10px] px-2 py-0.5 rounded-full bg-[#165DFF]/10 text-[#165DFF]">MCP × Skill</span></h1>' +
    '<p class="text-xs text-[#8C8C8C] mt-1">统一探索 MCP 协议与 Skill 能力，组合你的 AI 扩展坞</p></div>' +
    tabs +
    '</div></div>' +
    '<div class="px-8 py-6">' + body + '</div></div>'
  );
}

`;

s = s.slice(0, start) + newRenderSkills + s.slice(end);

// Remove renderMcpCard function
const mcpStart = s.indexOf('function renderMcpCard(');
const mcpEnd = s.indexOf('function installMcp(');
if (mcpStart >= 0 && mcpEnd > mcpStart) {
  s = s.slice(0, mcpStart) + s.slice(mcpEnd);
}

// Update installMcp to use nameZh
s = s.replace(
  "toast('「' + tool.name + '」已接入到我的资产');",
  "toast('「' + (tool.nameZh || tool.name) + '」已添加到我的资产');",
);

// bindEvents patches
if (!s.includes('data-plaza-type')) {
  s = s.replace(
    '  app.querySelectorAll(\'[data-cat]\').forEach(',
    `  const plazaSearch = document.getElementById('plaza-search');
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
        if (kind === 'skill') handleSkillAction(id);
        else installMcp(id);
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
  app.querySelectorAll('[data-cat]').forEach(`,
  );
}

s = s.replace("state.skillsTab = 'store';", "state.skillsTab = 'plaza';");
s = s.replace(
  /state\.skillsTab = 'mcp';\s*render\(\);\s*\}\);/,
  "state.skillsTab = 'plaza'; render(); });",
);

s = s.replace(
  /app\.querySelectorAll\('\[data-mcp-cat\]'\)[\s\S]*?app\.querySelectorAll\('\[data-mcp-detail\]'\)[\s\S]*?\}\),\s*\);/,
  '',
);

fs.writeFileSync(p, s);
console.log('Patched prototype-runtime.js for unified marketplace');

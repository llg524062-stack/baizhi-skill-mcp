import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outPath = path.resolve(root, '..', '百智AI工作台-完整交互原型.html');

/** Extract a JS array literal after marker (handles strings including template literals). */
function extractJsArray(source, marker) {
  const idx = source.indexOf(marker);
  if (idx < 0) throw new Error(`Marker not found: ${marker}`);

  let start;
  if (marker.endsWith('[')) {
    start = idx + marker.length - 1;
  } else {
    let i = idx + marker.length;
    while (i < source.length && source[i] !== '[') i++;
    if (source[i] !== '[') throw new Error(`Array start not found after: ${marker}`);
    start = i;
  }

  let i = start;
  let depth = 0;
  let inString = null;
  let escape = false;

  for (; i < source.length; i++) {
    const c = source[i];
    if (escape) {
      escape = false;
      continue;
    }
    if (inString) {
      if (c === '\\') escape = true;
      else if (c === inString) inString = null;
      continue;
    }
    if (c === '"' || c === "'" || c === '`') {
      inString = c;
      continue;
    }
    if (c === '[') depth++;
    else if (c === ']') {
      depth--;
      if (depth === 0) {
        const arrSrc = source.slice(start, i + 1);
        // eslint-disable-next-line no-new-func
        return new Function(`return ${arrSrc}`)();
      }
    }
  }
  throw new Error(`Unclosed array after: ${marker}`);
}

function findLatestIndexCss() {
  const assetsDir = path.join(root, 'dist/assets');
  const files = fs.readdirSync(assetsDir).filter((f) => f.startsWith('index-') && f.endsWith('.css'));
  if (!files.length) throw new Error('No index-*.css found in dist/assets');
  files.sort((a, b) => {
    const sa = fs.statSync(path.join(assetsDir, a)).mtimeMs;
    const sb = fs.statSync(path.join(assetsDir, b)).mtimeMs;
    return sb - sa;
  });
  return path.join(assetsDir, files[0]);
}

const compiledCss = fs.readFileSync(findLatestIndexCss(), 'utf8');

const skillsTs = fs.readFileSync(path.join(root, 'src/data/skillsData.ts'), 'utf8');
const mcpPlazaTs = fs.readFileSync(path.join(root, 'src/data/mcpPlazaData.ts'), 'utf8');
const appCtx = fs.readFileSync(path.join(root, 'src/context/AppContext.tsx'), 'utf8');

const STORE_SKILLS = extractJsArray(skillsTs, 'export const STORE_SKILLS: Skill[] = ');
const MCP_PLAZA_TOOLS = extractJsArray(
  mcpPlazaTs,
  'export const MCP_PLAZA_TOOLS: McpPlazaTool[] = ',
);
const CREATED_SKILLS = extractJsArray(appCtx, 'useState<CreatedSkill[]>([');

const runtimePath = path.join(__dirname, 'prototype-runtime.js');
let runtimeJs = fs.readFileSync(runtimePath, 'utf8');
runtimeJs = runtimeJs
  .replace('__STORE_SKILLS__', JSON.stringify(STORE_SKILLS, null, 2))
  .replace('__MCP_PLAZA_TOOLS__', JSON.stringify(MCP_PLAZA_TOOLS, null, 2))
  .replace('__CREATED_SKILLS__', JSON.stringify(CREATED_SKILLS, null, 2));

const extraCss = `
html, body, #app { height: 100%; margin: 0; }
#overlay-root { pointer-events: none; position: fixed; inset: 0; z-index: 1500; }
#overlay-root > * { pointer-events: auto; }
/* prototype-only: modal / popover / toast without antd */
.proto-hidden { display: none !important; }
.proto-overlay {
  position: fixed; inset: 0; z-index: 2000;
  background: rgba(0,0,0,.45);
  display: flex; align-items: center; justify-content: center;
  padding: 24px;
}
.proto-modal {
  background: #fff; border-radius: 20px; width: 780px; max-width: 100%;
  max-height: 85vh; overflow: hidden; box-shadow: 0 24px 48px rgba(0,0,0,.12);
  position: relative;
}
.proto-modal.skill-edit-modal { width: 960px; border-radius: 16px; }
.proto-modal-close {
  position: absolute; top: 16px; right: 16px; z-index: 3;
  width: 32px; height: 32px; border: none; background: transparent;
  cursor: pointer; font-size: 18px; color: #8c8c8c; border-radius: 6px;
}
.proto-modal-close:hover { background: #f2f3f5; color: #262626; }
.proto-popover-layer {
  position: fixed; inset: 0; z-index: 1500; background: transparent;
}
.proto-popover {
  position: fixed; z-index: 1501; background: #fff;
  border-radius: 12px; box-shadow: 0 8px 24px rgba(0,0,0,.1);
  border: 1px solid rgba(0,0,0,.06); padding: 12px;
}
.proto-popover-menu {
  width: 160px; padding: 4px 0; border-radius: 8px;
  box-shadow: 0 8px 16px rgba(0,0,0,.1); border: 1px solid rgba(0,0,0,.06);
}
.proto-toast {
  position: fixed; top: 58px; left: 50%; transform: translateX(-50%);
  z-index: 3000; background: #fff; padding: 10px 20px; border-radius: 8px;
  box-shadow: 0 6px 16px rgba(0,0,0,.12); font-size: 14px; color: #262626;
  border: 1px solid #f0f0f0;
}
.proto-confirm {
  width: 400px; background: #fff; border-radius: 12px; padding: 24px;
  box-shadow: 0 16px 40px rgba(0,0,0,.15);
}
.proto-confirm-title { font-size: 16px; font-weight: 600; margin: 0 0 8px; color: #262626; }
.proto-confirm-body { font-size: 14px; color: #595959; margin: 0 0 20px; line-height: 1.6; }
.proto-confirm-actions { display: flex; justify-content: flex-end; gap: 8px; }
.btn-primary {
  height: 36px; padding: 0 20px; border-radius: 8px; border: none;
  background: linear-gradient(135deg, #165dff, #4f1eff); color: #fff;
  font-size: 14px; font-weight: 500; cursor: pointer;
  box-shadow: 0 4px 12px rgba(22,93,255,.28);
}
.btn-primary:hover { opacity: .92; }
.btn-primary:disabled { opacity: .45; cursor: not-allowed; }
.btn-default {
  height: 36px; padding: 0 16px; border-radius: 8px; border: 1px solid #d9d9d9;
  background: #fff; color: #262626; font-size: 14px; cursor: pointer;
}
.btn-default:hover { border-color: #165dff; color: #165dff; }
.btn-danger {
  height: 36px; padding: 0 16px; border-radius: 8px; border: none;
  background: #ff4d4f; color: #fff; font-size: 14px; cursor: pointer;
}
.btn-text {
  border: none; background: transparent; cursor: pointer;
  color: #8c8c8c; padding: 4px 8px; border-radius: 6px; font-size: 14px;
}
.btn-text:hover { color: #165dff; background: rgba(22,93,255,.04); }
.btn-circle {
  width: 36px; height: 36px; border-radius: 50%; border: none;
  background: linear-gradient(135deg, #165dff, #4f1eff); color: #fff;
  cursor: pointer; display: flex; align-items: center; justify-content: center;
  box-shadow: 0 4px 14px rgba(22,93,255,.3);
}
.btn-circle:disabled { opacity: .45; cursor: not-allowed; }
.btn-mode {
  height: 28px; padding: 0 12px; border-radius: 8px; font-size: 12px;
  border: none; cursor: pointer;
}
.btn-mode-active { background: #165dff; color: #fff; }
.btn-mode-inactive { background: transparent; color: #8c8c8c; }
.link-btn {
  width: 100%; margin-top: 8px; padding: 4px 8px; border: none; background: none;
  color: #165dff; font-size: 14px; cursor: pointer; display: flex;
  align-items: center; justify-content: space-between; text-align: left;
}
.link-btn:hover { opacity: .85; }
.select-box, .search-box, .proto-input {
  height: 32px; border: 1px solid #d9d9d9; border-radius: 8px;
  padding: 0 12px; font-size: 14px; color: #262626; background: #fff; width: 100%;
  box-sizing: border-box;
}
.agent-card { cursor: pointer; position: relative; }
.page-agent { position: fixed; inset: 0; z-index: 2000; background: #fff; display: flex; }
.home-agent-tab { padding: 8px 16px; border-radius: 8px; border: none; background: transparent; cursor: pointer; font-size: 13px; color: #565656; }
.home-agent-tab.active { background: #fff; color: #165dff; font-weight: 500; box-shadow: 0 2px 8px rgba(22,93,255,.12); }
.case-card { border-radius: 16px; border: 1px solid rgba(0,0,0,.04); padding: 16px; background: #fff; }
.user-popover-menu-item {
  border: none; background: transparent; cursor: pointer; width: 100%; text-align: left;
}
.user-popover-menu-item:hover { background: #f5f5f5; }
`;

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>百智AI工作台 - 完整交互原型</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>${compiledCss}${extraCss}</style>
</head>
<body>
  <div id="app" class="app-wrapper"></div>
  <div id="overlay-root"></div>
  <script>
${runtimeJs}
  </script>
</body>
</html>`;

fs.writeFileSync(outPath, html, 'utf8');
console.log('Generated:', outPath, '(' + Math.round(html.length / 1024) + ' KB)');

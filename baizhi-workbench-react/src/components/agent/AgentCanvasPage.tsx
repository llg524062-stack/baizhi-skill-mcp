import {
  ArrowLeftOutlined,
  CaretDownOutlined,
  CaretRightOutlined,
  EditOutlined,
  FileOutlined,
  RobotOutlined,
  SearchOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { Button, Input, Select, Switch } from 'antd';
import { useMemo, useState } from 'react';
import {
  PLATFORM_AGENTS,
  SALES_INSIGHT_SKILLS,
  SALES_INSIGHT_SYSTEM_PROMPT,
  AgentCanvasSkill,
} from '../../data/agentPlatformData';
import { useApp } from '../../context/AppContext';
import SkillMdRenderer from '../skills/SkillMdRenderer';

function SkillCard({
  skill,
  activeFile,
  onToggleExpand,
  onSelectFile,
}: {
  skill: AgentCanvasSkill;
  activeFile: string | null;
  onToggleExpand: (id: string) => void;
  onSelectFile: (skillId: string, file: string) => void;
}) {
  return (
    <div
      className={`group flex flex-col gap-3 rounded-2xl border border-[#F0F0F0] bg-white px-4 py-4 shadow-[0_8px_24px_rgba(15,23,42,0.03)] transition-all duration-100 ${
        skill.expanded ? '' : 'hover:bg-[#F3F7FF4D]'
      }`}
    >
      <div className="flex cursor-pointer items-center gap-2.5">
        <button
          type="button"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#8C8C8C] transition-colors hover:bg-[#F5F5F5]"
          onClick={() => onToggleExpand(skill.id)}
        >
          {skill.expanded ? (
            <CaretDownOutlined className="text-[#262626]" />
          ) : (
            <CaretRightOutlined className="text-[#262626]" />
          )}
        </button>
        <div className="shrink-0 pt-0.5 text-[#D0DFFF]">
          <RobotOutlined className="text-[32px]" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <div className="truncate text-sm font-medium leading-[22px] text-[#262626]">
            {skill.name}
          </div>
          <div className="truncate min-h-[18px] text-xs leading-[18px] text-[#8C8C8C] line-clamp-2">
            {skill.description}
          </div>
        </div>
        <Switch checked={skill.enabled} size="small" className="shrink-0" />
      </div>

      {skill.expanded && (
        <div className="border-t border-[#F0F0F0] p-3">
          {skill.files.map((file) => (
            <div
              key={file}
              className={`flex w-full min-h-[25px] my-1 cursor-pointer items-stretch rounded-md border transition-all ${
                activeFile === file
                  ? 'border-[#B4C7FF] bg-[#F3F7FF] shadow-[inset_0_0_0_1px_rgba(22,93,255,0.04)]'
                  : 'border-transparent bg-white hover:bg-[#F3F7FF]'
              }`}
              onClick={() => onSelectFile(skill.id, file)}
            >
              <div className="flex min-w-0 flex-1 items-center gap-2 pr-2.5 pl-5">
                <FileOutlined className="text-[#165DFF]" />
                <span className="min-w-0 flex-1 truncate text-[#262626] text-[13px]">{file}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AgentCanvasPage() {
  const { activeAgentId, backToAgentWorkbench } = useApp();
  const [skills, setSkills] = useState(SALES_INSIGHT_SKILLS);
  const [skillTab, setSkillTab] = useState<'mine' | 'platform'>('mine');
  const [skillSearch, setSkillSearch] = useState('');
  const [systemPrompt] = useState(SALES_INSIGHT_SYSTEM_PROMPT);
  const [selectedSkillId, setSelectedSkillId] = useState(SALES_INSIGHT_SKILLS[0]?.id ?? null);
  const [selectedFile, setSelectedFile] = useState('SKILL.md');

  const agent = useMemo(
    () => PLATFORM_AGENTS.find((item) => item.id === activeAgentId) ?? PLATFORM_AGENTS[1],
    [activeAgentId],
  );

  const filteredSkills = useMemo(() => {
    if (!skillSearch.trim()) return skills;
    const q = skillSearch.trim().toLowerCase();
    return skills.filter(
      (s) =>
        s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q),
    );
  }, [skills, skillSearch]);

  const toggleSkillExpand = (id: string) => {
    setSkills((prev) =>
      prev.map((s) => (s.id === id ? { ...s, expanded: !s.expanded } : s)),
    );
  };

  const handleSelectFile = (skillId: string, file: string) => {
    setSelectedSkillId(skillId);
    setSelectedFile(file);
    setSkills((prev) =>
      prev.map((s) => (s.id === skillId ? { ...s, expanded: true } : s)),
    );
  };

  const selectedSkill = useMemo(
    () => skills.find((skill) => skill.id === selectedSkillId) ?? skills[0] ?? null,
    [selectedSkillId, skills],
  );
  const previewFile = selectedFile || selectedSkill?.files[0] || 'SKILL.md';
  const previewContent = selectedSkill?.fileContents[previewFile] ?? '暂无文件内容';
  const previewMode = previewFile.toLowerCase().endsWith('.md') ? 'MD' : 'TEXT';

  return (
    <div className="agent-canvas-page h-[100vh] flex flex-col bg-white overflow-hidden">
      <header className="agent-canvas-header flex items-center justify-between gap-4 px-4 py-3 border-b border-[#F0F0F0] shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-[#F5F5F5] shrink-0"
            onClick={backToAgentWorkbench}
          >
            <ArrowLeftOutlined />
          </button>
          <div className="h-10 w-10 overflow-hidden rounded-lg bg-[#D0DFFF] shrink-0">
            <img src={agent.avatarUrl} alt={agent.name} className="h-full w-full object-cover" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-medium text-[#262626]">{agent.name}</span>
              <span className="inline-flex h-6 items-center rounded-xl border border-[#165DFF] bg-[#F3F7FF] px-2 text-xs font-medium text-[#165DFF]">
                Agent-Loop
              </span>
            </div>
            <div className="text-xs text-[#8C8C8C] mt-0.5">
              最近编辑：{agent.lastEdited} <span className="mx-1">|</span> 已发布(公开访问)
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-base text-[#565656] whitespace-nowrap">
            已启用 <span className="font-medium text-[#165DFF]">13</span> 个Skill
          </span>
          <Button className="!h-8 !min-w-[76px] !rounded-lg !border-[#165DFF] !text-[#165DFF]">
            保存
          </Button>
          <Button type="primary" className="!h-8 !min-w-[76px] !rounded-lg">
            发布管理
          </Button>
        </div>
      </header>

      <div className="flex flex-1 min-h-0 gap-4 p-4 overflow-hidden">
        <section className="agent-canvas-prompt flex min-w-0 flex-[1.02] flex-col overflow-hidden rounded-2xl border border-[#D0DFFF] bg-[#F3F7FF] p-4 shadow-[inset_0_0_0_1px_rgba(22,93,255,0.06)]">
          <div className="flex items-center justify-between shrink-0">
            <div className="ml-4 text-base font-medium text-[#262626]">主提示词</div>
            <Button
              icon={<SettingOutlined />}
              className="!h-8 !rounded-lg !border-[#165DFF] !text-[#165DFF]"
            >
              通用配置
            </Button>
          </div>

          <div className="mt-4 flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto">
            <div className="flex flex-1 flex-col gap-3 rounded-xl bg-white px-4 pb-3.5 pt-4 min-h-0">
              <div className="flex items-center gap-2 shrink-0">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#ECF2FF] text-[#165DFF]">
                  <RobotOutlined />
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="text-base font-medium text-[#262626]">System_prompt</div>
                  <div className="text-sm text-[#8C8C8C]">
                    定义Agent角色、行为规范与Skill调用策略
                  </div>
                </div>
              </div>
              <div className="flex-1 rounded-xl bg-[#F5F5F5] min-h-[320px] overflow-hidden">
                <textarea
                  className="agent-canvas-textarea w-full h-full min-h-[320px] resize-none bg-transparent p-4 text-sm leading-[22px] text-[#262626] outline-none"
                  value={systemPrompt}
                  readOnly
                  spellCheck={false}
                />
              </div>
              <div className="flex items-center gap-2 shrink-0 pt-1">
                <span className="text-sm text-[#8C8C8C]">模型</span>
                <Select
                  defaultValue="br-llm"
                  className="agent-canvas-model-select !w-[200px]"
                  options={[
                    { value: 'br-llm', label: 'BR-LLM-Pro' },
                    { value: 'br-llm-lite', label: 'BR-LLM-Lite' },
                  ]}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="agent-canvas-skills flex w-[520px] shrink-0 flex-col overflow-hidden rounded-2xl border border-[#F0F0F0] bg-white">
          <div className="px-4 pt-4 pb-2 shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-base font-semibold text-[#262626]">Skills</span>
              <span className="inline-flex h-5 items-center rounded bg-[#F5222D] px-1.5 text-[11px] font-semibold text-white">
                NEW
              </span>
            </div>

            <div className="mt-4 flex gap-2">
              <Button type="primary" className="flex-1 !h-10 !rounded-[10px]">
                一键导入
              </Button>
              <Button className="flex-1 !h-10 !rounded-[10px]">Skill Creator</Button>
              <Button className="flex-1 !h-10 !rounded-[10px]" icon={<EditOutlined />}>
                手动创建
              </Button>
            </div>

            <Input
              prefix={<SearchOutlined className="text-[#8C8C8C]" />}
              placeholder="Skill名称/描述/文件"
              value={skillSearch}
              onChange={(e) => setSkillSearch(e.target.value)}
              className="mt-4 !h-10 !rounded-[10px]"
              allowClear
            />

            <div className="relative mt-4 flex rounded-lg bg-[#F2F2F2] p-1">
              <div
                className="pointer-events-none absolute bottom-1 left-1 top-1 z-0 w-[calc(50%-4px)] rounded-md bg-white shadow-[0_1px_4px_rgba(15,23,42,0.08)] transition-transform duration-300"
                style={{ transform: skillTab === 'mine' ? 'translateX(0)' : 'translateX(100%)' }}
              />
              <button
                type="button"
                className={`relative z-10 flex flex-1 items-center justify-center gap-1.5 rounded-md py-2 text-[13px] ${
                  skillTab === 'mine' ? 'font-bold text-[#262626]' : 'text-[#262626]'
                }`}
                onClick={() => setSkillTab('mine')}
              >
                我的技能
                <span className="inline-flex min-h-4 min-w-4 items-center justify-center rounded-full bg-[#E8F3FF] px-1 text-[11px] text-[#165DFF]">
                  4
                </span>
              </button>
              <button
                type="button"
                className={`relative z-10 flex flex-1 items-center justify-center gap-1.5 rounded-md py-2 text-[13px] ${
                  skillTab === 'platform' ? 'font-bold text-[#262626]' : 'text-[#262626]'
                }`}
                onClick={() => setSkillTab('platform')}
              >
                平台技能
                <span className="inline-flex min-h-4 min-w-4 items-center justify-center rounded-full bg-[#DEDEDE] px-1 text-[11px] text-[#595959]">
                  9
                </span>
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-4 pb-4">
            <div className="flex flex-col gap-3">
              {skillTab === 'mine' ? (
                filteredSkills.map((skill) => (
                  <SkillCard
                    key={skill.id}
                    skill={skill}
                    activeFile={selectedSkillId === skill.id ? previewFile : null}
                    onToggleExpand={toggleSkillExpand}
                    onSelectFile={handleSelectFile}
                  />
                ))
              ) : (
                <div className="text-center py-12 text-sm text-[#8C8C8C]">平台技能（原型演示）</div>
              )}
            </div>
          </div>
        </section>

        <section className="flex min-w-0 flex-[1.18] flex-col overflow-hidden rounded-2xl border border-[#F0F0F0] bg-[#FCFCFD]">
          <div className="shrink-0 border-b border-[#F0F0F0] px-6 py-5">
            <div className="text-[15px] text-[#8C8C8C]">
              Skills &gt; 我的技能 &gt; {selectedSkill?.folderName ?? 'sales-manager-cycle'} &gt;{' '}
              <span className="font-medium text-[#595959]">{previewFile}</span>
            </div>
            <div className="mt-5 flex items-center gap-3">
              <h3 className="text-[20px] font-semibold tracking-tight text-[#262626]">
                {previewFile}
              </h3>
              <span className="inline-flex h-8 items-center rounded-2xl border border-[#165DFF] bg-[#F3F7FF] px-3 text-sm font-medium text-[#165DFF]">
                {previewMode}
              </span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-5">
            <div className="rounded-2xl border border-[#F0F0F0] bg-white p-8 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
              {previewMode === 'MD' ? (
                <SkillMdRenderer content={previewContent} />
              ) : (
                <pre className="whitespace-pre-wrap break-words text-sm leading-7 text-[#262626]">
                  {previewContent}
                </pre>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

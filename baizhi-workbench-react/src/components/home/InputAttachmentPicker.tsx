import { ApiOutlined, AppstoreOutlined, RightOutlined } from '@ant-design/icons';
import { Button, Empty, Popover } from 'antd';
import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { STORE_SKILLS } from '../../data/skillsData';
import { DEFAULT_MCP_TOOLS } from '../../data/mcpTools';
import { CATEGORY_THEME, getSkillEmoji } from '../../data/categoryTheme';
import { InputMcpTag, InputSkillTag } from '../../types/attachment';
import { CreatedSkill, Skill } from '../../types/skill';

interface InputAttachmentPickerProps {
  skillTag: InputSkillTag | null;
  mcpTag: InputMcpTag | null;
  onSelectSkill: (tag: InputSkillTag) => void;
  onSelectMcp: (tag: InputMcpTag) => void;
  onOpenMcpConnect?: () => void;
}

function SkillPickerContent({
  skills,
  onSelect,
  onViewMore,
}: {
  skills: (Skill | CreatedSkill)[];
  onSelect: (skill: Skill | CreatedSkill) => void;
  onViewMore: () => void;
}) {
  return (
    <div className="w-[260px]">
      <div className="text-xs text-[#8C8C8C] px-1 pb-2">我的技能</div>
      {skills.length === 0 ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="暂无技能" className="py-4" />
      ) : (
        <div className="flex flex-col gap-1 max-h-[220px] overflow-y-auto">
          {skills.map((skill) => {
            const theme = CATEGORY_THEME[skill.category];
            const emoji = getSkillEmoji(skill.id, skill.category);
            return (
              <button
                key={skill.id}
                type="button"
                className="flex items-center gap-2.5 w-full px-2 py-2 rounded-lg hover:bg-[#F2F3F5] text-left transition-colors"
                onClick={() => onSelect(skill)}
              >
                <span
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-base shrink-0"
                  style={{ background: theme.bg }}
                >
                  {emoji}
                </span>
                <span className="flex-1 min-w-0">
                  <div className="text-sm text-[#262626] truncate">{skill.nameZh}</div>
                  <div className="text-[11px] text-[#8C8C8C] font-mono truncate">
                    {skill.nameEn}
                  </div>
                </span>
              </button>
            );
          })}
        </div>
      )}
      <Button
        type="link"
        className="w-full mt-2 !text-[#165DFF] !justify-between !px-2"
        onClick={onViewMore}
      >
        查看更多
        <RightOutlined className="text-xs" />
      </Button>
    </div>
  );
}

function McpPickerContent({
  onSelect,
  onConnect,
}: {
  onSelect: (tool: { id: string; name: string }) => void;
  onConnect: () => void;
}) {
  const { installedMcpIds } = useApp();
  const tools = DEFAULT_MCP_TOOLS.filter((t) => installedMcpIds.includes(t.id));

  return (
    <div className="w-[260px]">
      <div className="text-xs text-[#8C8C8C] px-1 pb-2">我的 MCP 工具</div>
      {tools.length === 0 ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="暂未接入工具" className="py-4" />
      ) : (
        <div className="flex flex-col gap-1 max-h-[220px] overflow-y-auto">
          {tools.map((tool) => (
            <button
              key={tool.id}
              type="button"
              className="flex items-center gap-2.5 w-full px-2 py-2 rounded-lg hover:bg-[#F2F3F5] text-left transition-colors"
              onClick={() => onSelect(tool)}
            >
              <span className="w-7 h-7 rounded-lg bg-[#EBF1FF] text-[#165DFF] flex items-center justify-center text-xs font-bold">
                M
              </span>
              <span className="flex-1 min-w-0">
                <div className="text-sm text-[#262626] truncate">{tool.name}</div>
                <div className="text-[11px] text-[#8C8C8C] truncate">{tool.description}</div>
              </span>
            </button>
          ))}
        </div>
      )}
      <Button
        type="link"
        className="w-full mt-2 !text-[#165DFF] !justify-between !px-2"
        onClick={onConnect}
      >
        接入工具
        <RightOutlined className="text-xs" />
      </Button>
    </div>
  );
}

export default function InputAttachmentPicker({
  skillTag,
  mcpTag,
  onSelectSkill,
  onSelectMcp,
  onOpenMcpConnect,
}: InputAttachmentPickerProps) {
  const [skillOpen, setSkillOpen] = useState(false);
  const [mcpOpen, setMcpOpen] = useState(false);
  const { installedSkillIds, createdSkills, openSkillsStore } = useApp();

  const mySkills = useMemo(() => {
    const installed = installedSkillIds
      .map((id) => STORE_SKILLS.find((s) => s.id === id))
      .filter(Boolean) as Skill[];
    const map = new Map<string, Skill | CreatedSkill>();
    [...createdSkills, ...installed].forEach((s) => map.set(s.id, s));
    return [...map.values()];
  }, [installedSkillIds, createdSkills]);

  const handleSelectSkill = (skill: Skill | CreatedSkill) => {
    onSelectSkill({ kind: 'skill', id: skill.id, nameZh: skill.nameZh, nameEn: skill.nameEn });
    setSkillOpen(false);
  };

  const handleSelectMcp = (tool: { id: string; name: string }) => {
    onSelectMcp({ kind: 'mcp', id: tool.id, name: tool.name });
    setMcpOpen(false);
  };

  return (
    <>
      <Popover
        open={skillOpen}
        onOpenChange={setSkillOpen}
        trigger="click"
        placement="bottomLeft"
        arrow={false}
        overlayClassName="input-attachment-popover"
        content={
          <SkillPickerContent
            skills={mySkills}
            onSelect={handleSelectSkill}
            onViewMore={() => {
              setSkillOpen(false);
              openSkillsStore();
            }}
          />
        }
      >
        <button
          type="button"
          className={`input-attach-btn ${skillTag ? 'input-attach-btn-active' : ''}`}
        >
          <AppstoreOutlined className="text-xs" />
          技能
        </button>
      </Popover>

      <Popover
        open={mcpOpen}
        onOpenChange={setMcpOpen}
        trigger="click"
        placement="bottomLeft"
        arrow={false}
        overlayClassName="input-attachment-popover"
        content={
          <McpPickerContent
            onSelect={handleSelectMcp}
            onConnect={() => {
              setMcpOpen(false);
              onOpenMcpConnect?.();
            }}
          />
        }
      >
        <button type="button" className={`input-attach-btn ${mcpTag ? 'input-attach-btn-active' : ''}`}>
          <ApiOutlined className="text-xs" />
          MCP
        </button>
      </Popover>
    </>
  );
}

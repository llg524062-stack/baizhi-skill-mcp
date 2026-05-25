import { useEffect, useState } from 'react';
import { CASE_ITEMS } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import ActivityBanner from './ActivityBanner';
import AgentSelector from './AgentSelector';
import { CaseSection } from './CaseCard';
import ChatInput from './ChatInput';
import HomeFooter from './HomeFooter';
import McpConnectModal from './McpConnectModal';
import RecommendedQueries from './RecommendedQueries';
import TypeItTitle from './TypeItTitle';
import { InputMcpTag, InputSkillTag } from '../../types/attachment';
import { SkillTag } from '../../types/skill';

export default function HomePage() {
  const [inputValue, setInputValue] = useState('');
  const [skillTag, setSkillTag] = useState<InputSkillTag | null>(null);
  const [mcpTag, setMcpTag] = useState<InputMcpTag | null>(null);
  const [focusInput, setFocusInput] = useState(false);
  const [mcpConnectOpen, setMcpConnectOpen] = useState(false);
  const { pendingSkillTag, setPendingSkillTag, pendingMcpTag, setPendingMcpTag, startTaskFromHome, addCustomMcpConnection } = useApp();

  useEffect(() => {
    if (pendingSkillTag) {
      setSkillTag({
        kind: 'skill',
        id: pendingSkillTag.id,
        nameZh: pendingSkillTag.nameZh,
        nameEn: pendingSkillTag.nameEn,
      });
      setFocusInput(true);
      setPendingSkillTag(null);
    }
  }, [pendingSkillTag, setPendingSkillTag]);

  useEffect(() => {
    if (pendingMcpTag) {
      setMcpTag({
        kind: 'mcp',
        id: pendingMcpTag.id,
        name: pendingMcpTag.name,
      });
      setFocusInput(true);
      setPendingMcpTag(null);
    }
  }, [pendingMcpTag, setPendingMcpTag]);

  const legacySkillTag: SkillTag | null = skillTag
    ? { id: skillTag.id, nameZh: skillTag.nameZh, nameEn: skillTag.nameEn }
    : null;

  return (
    <div className="flex-1 flex relative h-full" data-v-7e767101>
      <div className="fixed inset-0 z-0 w-full h-full bg-[#F7F7FA]" />
      <div
        className="flex-1 flex flex-col justify-center items-center relative pt-[68px] overflow-y-auto h-full"
        style={{
          background: 'linear-gradient(to bottom, #F7F7FA 0px, #EBEEF5 400px, #ffffff 100%)',
        }}
      >
        <div className="flex-1 flex flex-col p-10 relative justify-center items-center min-w-[400px] max-w-[904px] w-full">
          <div className="w-full rounded-[20px]">
            <div className="w-full">
              <div className="flex flex-col items-center mb-4 gap-1.5">
                <ActivityBanner />
                <TypeItTitle description="百智AI工作台" />
                <div className="text-[#262626] text-sm leading-6 line-clamp-2 text-center max-w-[640px]">
                  多源数据智能汇聚，多Agent智能协作，从输入到输出，打通全链路知识闭环，交付专业成果
                </div>
              </div>

              <div className="relative w-full">
                <ChatInput
                  value={inputValue}
                  onChange={setInputValue}
                  onSubmit={() => {
                    if (!inputValue.trim()) return;
                    startTaskFromHome(inputValue, legacySkillTag, mcpTag);
                    setInputValue('');
                  }}
                  skillTag={skillTag}
                  mcpTag={mcpTag}
                  onSelectSkill={setSkillTag}
                  onSelectMcp={setMcpTag}
                  onRemoveSkillTag={() => setSkillTag(null)}
                  onRemoveMcpTag={() => setMcpTag(null)}
                  onOpenMcpConnect={() => setMcpConnectOpen(true)}
                  autoFocus={focusInput}
                />
              </div>

              <RecommendedQueries onSelect={(content) => setInputValue(content)} />

              <div className="mt-6">
                <AgentSelector />
              </div>

              <div className="mt-6">
                <CaseSection cases={CASE_ITEMS} />
              </div>
            </div>
          </div>
        </div>

        <HomeFooter />
      </div>

      <McpConnectModal
        open={mcpConnectOpen}
        onClose={() => setMcpConnectOpen(false)}
        onSubmit={(payload) => {
          addCustomMcpConnection(payload);
          setMcpTag({
            kind: 'mcp',
            id: `custom-${Date.now()}`,
            name: payload.name,
          });
        }}
      />
    </div>
  );
}

import { ArrowLeftOutlined, FolderOpenOutlined } from '@ant-design/icons';
import { message } from 'antd';
import { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SkillCategory } from '../../types/skill';
import McpConnectModal from '../home/McpConnectModal';
import CreateAssetMenu from './CreateAssetMenu';
import MarketplaceTab from './MarketplaceTab';
import MyAssetsTab from './MyAssetsTab';
import SkillEditModal from './SkillEditModal';
import SkillCreatorModal, { slugifySkillName } from './SkillCreatorModal';

type SkillsView = 'marketplace' | 'assets';

const DEFAULT_SKILL_MD = `# Skill 标题

## 触发条件
描述模型应在何种场景下启用本 Skill。

## 输入
- 用户需要提供的信息或文件

## 处理流程
1. 第一步
2. 第二步

## 输出
- 交付物格式与质量标准`;

export default function SkillsPage() {
  const {
    skillsInitialTab,
    addCreatedSkill,
    addCustomMcpConnection,
    currentUserRole,
    currentUserId,
    currentUserName,
  } = useApp();
  const [view, setView] = useState<SkillsView>(
    skillsInitialTab === 'assets' || skillsInitialTab === 'mine' ? 'assets' : 'marketplace',
  );
  const [mcpConnectOpen, setMcpConnectOpen] = useState(false);
  const [skillCreatorOpen, setSkillCreatorOpen] = useState(false);
  const [skillDraft, setSkillDraft] = useState<{
    nameZh: string;
    nameEn: string;
    description: string;
    category: SkillCategory;
    whenToUse: string;
    metaDescription: string;
    skillMd: string;
  } | null>(null);

  useEffect(() => {
    if (skillsInitialTab === 'assets' || skillsInitialTab === 'mine') {
      setView('assets');
    } else if (skillsInitialTab === 'plaza') {
      setView('marketplace');
    }
  }, [skillsInitialTab]);

  const handleSkillCreatorGenerate = (prompt: string) => {
    const nameZh = prompt.length > 20 ? `${prompt.slice(0, 20)}…` : prompt;
    const nameEn = slugifySkillName(prompt);
    setSkillDraft({
      nameZh,
      nameEn,
      description: prompt,
      category: '办公',
      whenToUse: prompt,
      metaDescription: prompt,
      skillMd: `${DEFAULT_SKILL_MD}\n\n## 用户描述\n${prompt}`,
    });
  };

  const openCreateSkill = () => {
    setSkillCreatorOpen(true);
  };

  const openCreateMcp = () => {
    setMcpConnectOpen(true);
  };

  const marketplaceActions = (
    <div className="skills-marketplace-actions">
      <button
        type="button"
        className={`skills-my-assets-btn ${view === 'assets' ? 'skills-my-assets-btn-active' : ''}`}
        onClick={() => setView('assets')}
      >
        <span className="skills-action-btn-content">
          <FolderOpenOutlined />
          <span>我的资产</span>
        </span>
      </button>
      <CreateAssetMenu onConnectMcp={openCreateMcp} onCreateSkill={openCreateSkill} />
    </div>
  );

  return (
    <div className="h-full overflow-y-auto skills-page-shell" data-v-skills-page>
      <div
        className="skills-page-inner"
        style={{
          background: 'linear-gradient(to bottom, #F7F7FA 0px, #EBEEF5 400px, #ffffff 100%)',
        }}
      >
        {view === 'assets' ? (
          <div className="skills-page-topbar">
            <div className="skills-page-topbar-left">
              <button type="button" className="skills-back-btn" onClick={() => setView('marketplace')}>
                <ArrowLeftOutlined />
                返回广场
              </button>
            </div>
          </div>
        ) : null}

        <div className="skills-page-content">
          {view === 'marketplace' ? <MarketplaceTab actionSlot={marketplaceActions} /> : <MyAssetsTab />}
        </div>
      </div>

      <McpConnectModal
        open={mcpConnectOpen}
        onClose={() => setMcpConnectOpen(false)}
        currentUserRole="user"
        ownerType="personal"
        onSubmit={(payload) => {
          addCustomMcpConnection(
            {
              ...payload,
              ownerType: 'personal',
              creatorId: currentUserId,
              creatorName: currentUserName,
              creatorRole: currentUserRole,
              publishStatus: 'draft',
              visibility: 'private',
              autoInstallToCreator: true,
            },
            { autoInstall: true },
          );
          message.success('个人 MCP 已接入到我的资产');
          setView('assets');
        }}
      />

      <SkillCreatorModal
        open={skillCreatorOpen}
        onClose={() => setSkillCreatorOpen(false)}
        onGenerate={handleSkillCreatorGenerate}
      />

      <SkillEditModal
        skill={null}
        mode="create"
        open={!!skillDraft}
        initialValues={skillDraft ?? undefined}
        onClose={() => setSkillDraft(null)}
        onSave={(values) => {
          addCreatedSkill(
            {
              ...values,
              developer: currentUserName,
              scope: 'mine',
              ownerType: 'personal',
              creatorId: currentUserId,
              creatorName: currentUserName,
              creatorRole: currentUserRole,
              publishStatus: 'draft',
              visibility: 'private',
              autoInstallToCreator: true,
            },
            { autoInstall: true },
          );
          setSkillDraft(null);
          setView('assets');
        }}
      />
    </div>
  );
}

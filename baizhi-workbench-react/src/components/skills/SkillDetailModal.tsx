import { ClockCircleOutlined, FireOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Modal } from 'antd';
import { CATEGORY_THEME, getSkillEmoji } from '../../data/categoryTheme';
import { formatHeat, getSkillUpdatedAt } from '../../data/skillsData';
import { CreatedSkill, Skill } from '../../types/skill';
import SkillMdRenderer from './SkillMdRenderer';

interface SkillDetailModalProps {
  skill: Skill | CreatedSkill | null;
  open: boolean;
  onClose: () => void;
  installed?: boolean;
  onInstall?: () => void;
  onUse?: () => void;
}

export default function SkillDetailModal({
  skill,
  open,
  onClose,
  installed = false,
  onInstall,
  onUse,
}: SkillDetailModalProps) {
  if (!skill) return null;

  const theme = CATEGORY_THEME[skill.category];
  const emoji = getSkillEmoji(skill.id, skill.category);
  const showAction = installed ? onUse : onInstall;
  const updatedAt = getSkillUpdatedAt(skill);

  const handleAction = () => {
    if (installed) {
      onUse?.();
    } else {
      onInstall?.();
    }
    onClose();
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={780}
      centered
      className="skill-detail-modal"
      title={null}
      destroyOnClose
    >
      <div className="skill-detail-shell">
        <div className="skill-detail-hero">
          <div className="skill-detail-hero-icon" style={{ background: theme.bg }}>
            {emoji}
          </div>
          <div className="skill-detail-hero-text">
            <div className="skill-detail-heading-row">
              <h2 className="skill-detail-title">{skill.nameZh}</h2>
              {showAction ? (
                <Button type="primary" className="skill-detail-primary-btn" onClick={handleAction}>
                  {installed ? '立即使用' : '一键安装'}
                </Button>
              ) : null}
            </div>
            <p className="skill-detail-subtitle">{skill.nameEn}</p>
            <div className="skill-detail-meta skill-detail-meta-under-desc">
              <div className="skill-detail-meta-inline-item">
                <span className="skill-detail-meta-inline-label">分类</span>
                <span className="skill-detail-meta-inline-value" style={{ color: theme.accent }}>
                  {skill.category}
                </span>
              </div>
              <div className="skill-detail-meta-inline-item">
                <span className="skill-detail-meta-inline-label">开发者</span>
                <span className="skill-detail-meta-inline-value inline-flex items-center gap-1">
                  <UserOutlined className="text-xs" />@{skill.developer}
                </span>
              </div>
              <div className="skill-detail-meta-inline-item">
                <span className="skill-detail-meta-inline-label">最近更新</span>
                <span className="skill-detail-meta-inline-value inline-flex items-center gap-1">
                  <ClockCircleOutlined className="text-xs" />
                  {updatedAt}
                </span>
              </div>
              <div className="skill-detail-meta-inline-item">
                <span className="skill-detail-meta-inline-label">热度</span>
                <span className="skill-detail-meta-inline-value heat-badge heat-badge-inline">
                  <FireOutlined />
                  {'heat' in skill && skill.heat > 0 ? `${formatHeat(skill.heat)} 次使用` : '—'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="skill-detail-section">
          <div className="skill-detail-section-label">介绍</div>
          <div className="skill-detail-section-body">
            <div className="skill-detail-rich-text">
              <p>{skill.description}</p>
            </div>
          </div>
        </div>

        <div className="skill-detail-instructions skill-detail-section">
          <div className="skill-detail-section-label">指令</div>
          <div className="skill-detail-section-body">
            <div className="skill-detail-md-body">
              <SkillMdRenderer content={skill.skillMd} />
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}

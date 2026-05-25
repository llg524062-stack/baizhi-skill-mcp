import {
  ApiOutlined,
  DeleteOutlined,
  EditOutlined,
  FireOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import { formatHeat } from '../../data/skillsData';
import { CATEGORY_THEME, getSkillEmoji } from '../../data/categoryTheme';
import { SkillCategory } from '../../types/skill';
import { PlazaItem } from '../../types/plaza';

const PLAZA_CAT_TO_SKILL: Record<string, SkillCategory> = {
  开发: '开发',
  财务: '财务分析',
  办公: '办公',
  法律咨询: '法律咨询',
  其他: '其他',
};

interface PlazaCardProps {
  item: PlazaItem;
  added: boolean;
  onDetail: () => void;
  onInstall?: () => void;
  onUse?: () => void;
  onUninstall?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  overlayMode?: 'default' | 'manage' | 'owned' | 'installed';
}

export default function PlazaCard({
  item,
  added,
  onDetail,
  onInstall,
  onUse,
  onUninstall,
  onEdit,
  onDelete,
  overlayMode = 'default',
}: PlazaCardProps) {
  const isMcp = item.kind === 'mcp';
  const skillCategory = PLAZA_CAT_TO_SKILL[item.category] ?? '其他';
  const theme = isMcp
    ? { accent: '#9F7AEA', bg: 'rgba(159, 122, 234, 0.12)' }
    : CATEGORY_THEME[skillCategory];
  const icon = isMcp ? item.icon ?? '🔌' : getSkillEmoji(item.id, skillCategory);
  const hasManageActions = overlayMode !== 'default' && (onEdit || onDelete || onUse);

  const primaryAction = () => {
    if (added) {
      onUse?.();
      return;
    }
    onInstall?.();
  };

  const primaryLabel = added ? '立即使用' : isMcp ? '一键接入' : '一键安装';

  return (
    <article
      className={`plaza-card skill-card ${isMcp ? 'skill-card-mcp' : 'skill-card-skill'} group cursor-pointer relative`}
      style={{ '--skill-accent': theme.accent } as React.CSSProperties}
      onClick={onDetail}
    >
      <div className="plaza-card-name-row">
        <span className="plaza-card-inline-icon" style={{ background: theme.bg }}>
          {icon}
        </span>
        <div className="plaza-card-title-block">
          <h3 className="plaza-card-title">{item.nameZh}</h3>
          {isMcp ? (
            <p className="plaza-card-name-en plaza-card-mcp-tools">集成{item.toolCount ?? 0}个tools</p>
          ) : item.nameEn ? (
            <p className="plaza-card-name-en">{item.nameEn}</p>
          ) : null}
        </div>
        <div className="plaza-card-badges">
          <span className="plaza-category-label">{item.category}</span>
          <span className={`plaza-type-badge ${isMcp ? 'plaza-type-badge-mcp' : 'plaza-type-badge-skill'}`}>
            {isMcp ? (
              <>
                <ApiOutlined /> MCP
              </>
            ) : (
              <>
                <ThunderboltOutlined className="plaza-skill-bolt" /> Skill
              </>
            )}
          </span>
        </div>
      </div>

      <p className="plaza-card-desc">{item.description}</p>
      <div className="plaza-card-footer">
        <span className="plaza-heat">
          <FireOutlined />
          {formatHeat(item.heat)}
        </span>
        <span className="plaza-developer">@{item.developer}</span>
      </div>

      {(overlayMode === 'default' || hasManageActions) && (
        <div className="skill-card-overlay">
          {overlayMode === 'manage' ? (
            <div className="skill-card-overlay-actions">
              {onEdit && (
                <button
                  type="button"
                  className="skill-overlay-btn skill-overlay-btn-secondary flex-1"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit();
                  }}
                >
                  <EditOutlined />
                  编辑
                </button>
              )}
              {onDelete && (
                <button
                  type="button"
                  className="skill-overlay-btn skill-overlay-btn-danger flex-1"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete();
                  }}
                >
                  <DeleteOutlined />
                  删除
                </button>
              )}
            </div>
          ) : overlayMode === 'owned' ? (
            <div className="skill-card-overlay-actions skill-card-overlay-actions-owned">
              {onEdit && (
                <button
                  type="button"
                  className="skill-overlay-btn skill-overlay-btn-secondary"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit();
                  }}
                >
                  <EditOutlined />
                  编辑
                </button>
              )}
              {onDelete && (
                <button
                  type="button"
                  className="skill-overlay-btn skill-overlay-btn-danger"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete();
                  }}
                >
                  <DeleteOutlined />
                  删除
                </button>
              )}
              {onUse && (
                <button
                  type="button"
                  className="skill-overlay-btn skill-overlay-btn-primary"
                  onClick={(e) => {
                    e.stopPropagation();
                    onUse();
                  }}
                >
                  {primaryLabel}
                </button>
              )}
            </div>
          ) : overlayMode === 'installed' ? (
            <div className="skill-card-overlay-actions skill-card-overlay-actions-installed">
              {onUninstall && (
                <button
                  type="button"
                  className="skill-overlay-btn skill-overlay-btn-danger"
                  onClick={(e) => {
                    e.stopPropagation();
                    onUninstall();
                  }}
                >
                  <DeleteOutlined />
                  卸载
                </button>
              )}
              {onUse && (
                <button
                  type="button"
                  className="skill-overlay-btn skill-overlay-btn-primary"
                  onClick={(e) => {
                    e.stopPropagation();
                    onUse();
                  }}
                >
                  {primaryLabel}
                </button>
              )}
            </div>
          ) : (
            <div
              className={`skill-card-overlay-actions ${onEdit || onDelete ? 'skill-card-overlay-actions-triple' : ''}`}
            >
              <button
                type="button"
                className="skill-overlay-btn skill-overlay-btn-secondary flex-1"
                onClick={(e) => {
                  e.stopPropagation();
                  onDetail();
                }}
              >
                查看详情
              </button>
              <button
                type="button"
                className="skill-overlay-btn skill-overlay-btn-primary flex-1"
                onClick={(e) => {
                  e.stopPropagation();
                  primaryAction();
                }}
              >
                {primaryLabel}
              </button>
              {(onEdit || onDelete) && (
                <>
                  {onEdit && (
                    <button
                      type="button"
                      className="skill-overlay-btn skill-overlay-btn-secondary flex-1"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEdit();
                      }}
                    >
                      <EditOutlined />
                      编辑
                    </button>
                  )}
                  {onDelete && (
                    <button
                      type="button"
                      className="skill-overlay-btn skill-overlay-btn-danger flex-1"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete();
                      }}
                    >
                      <DeleteOutlined />
                      删除
                    </button>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      )}
    </article>
  );
}

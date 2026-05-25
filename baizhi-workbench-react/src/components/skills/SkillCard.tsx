import { DeleteOutlined, EditOutlined, FireOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import { formatHeat } from '../../data/skillsData';
import { CATEGORY_THEME, getSkillEmoji } from '../../data/categoryTheme';
import { CreatedSkill, Skill } from '../../types/skill';

export type SkillCardMode = 'store' | 'created' | 'installed';

interface SkillCardProps {
  skill: Skill | CreatedSkill;
  showHeat?: boolean;
  mode?: SkillCardMode;
  installed?: boolean;
  onDetail: () => void;
  onInstall?: () => void;
  onUse?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onUninstall?: () => void;
}

export default function SkillCard({
  skill,
  showHeat = true,
  mode = 'store',
  installed = false,
  onDetail,
  onInstall,
  onUse,
  onEdit,
  onDelete,
  onUninstall,
}: SkillCardProps) {
  const theme = CATEGORY_THEME[skill.category];
  const customIcon = 'icon' in skill && skill.icon ? skill.icon : null;
  const emoji = customIcon ?? getSkillEmoji(skill.id, skill.category);

  const primaryLabel = installed ? '立即使用' : '一键安装';
  const primaryAction = installed ? onUse : onInstall;

  return (
    <div
      className="skill-card group cursor-pointer relative"
      style={{ '--skill-accent': theme.accent } as React.CSSProperties}
      onClick={mode === 'created' ? undefined : onDetail}
    >
      <div className="flex items-start gap-3 flex-1">
        <div className="skill-card-icon skill-card-icon-emoji" style={{ background: theme.bg }}>
          {emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-[#262626] leading-6 tracking-tight">
            {skill.nameZh}
          </div>
          <div className="text-[11px] text-[#8C8C8C] mt-0.5 font-mono tracking-tight">
            {skill.nameEn}
          </div>
          <div className="text-xs text-[#565656] leading-5 mt-2.5 line-clamp-2">
            {skill.description}
          </div>
        </div>
      </div>

      <div className="flex items-end justify-between mt-4 pt-3 border-t border-[#F0F0F0]/80">
        {showHeat && mode === 'store' ? (
          <span className="heat-badge">
            <FireOutlined />
            {formatHeat(skill.heat)}
          </span>
        ) : (
          <span
            className="text-[10px] px-2 py-0.5 rounded-md font-medium"
            style={{ color: theme.accent, background: theme.bg }}
          >
            {skill.category}
          </span>
        )}
        <span className="text-[11px] text-[#8C8C8C]">@{skill.developer}</span>
      </div>

      {mode === 'store' && (
        <div className="skill-card-overlay">
          <div className="skill-card-overlay-actions">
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
            {primaryAction && (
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
            )}
          </div>
        </div>
      )}

      {mode === 'installed' && (
        <div className="skill-card-overlay">
          <div className="skill-card-overlay-actions skill-card-overlay-actions-triple">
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
              className="skill-overlay-btn skill-overlay-btn-danger flex-1"
              onClick={(e) => {
                e.stopPropagation();
                onUninstall?.();
              }}
            >
              卸载
            </button>
            <button
              type="button"
              className="skill-overlay-btn skill-overlay-btn-primary flex-1"
              onClick={(e) => {
                e.stopPropagation();
                onUse?.();
              }}
            >
              立即使用
            </button>
          </div>
        </div>
      )}

      {mode === 'created' && (
        <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-all duration-200 z-10 translate-y-1 group-hover:translate-y-0">
          {onEdit && (
            <Button
              type="text"
              size="small"
              icon={<EditOutlined />}
              className="!text-[#165DFF] !bg-white/95 shadow-md !rounded-lg"
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
              }}
            />
          )}
          <Button
            type="text"
            size="small"
            icon={<DeleteOutlined />}
            className="!text-[#F53F3F] !bg-white/95 shadow-md !rounded-lg"
            onClick={(e) => {
              e.stopPropagation();
              onDelete?.();
            }}
          />
        </div>
      )}
    </div>
  );
}

import { Empty, message } from 'antd';
import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { STORE_CATEGORIES, STORE_SKILLS } from '../../data/skillsData';
import { StoreCategoryFilter } from '../../types/skill';
import CategoryPills from './CategoryPills';
import SkillCard from './SkillCard';
import SkillDetailModal from './SkillDetailModal';

export default function SkillStoreTab() {
  const { installSkill, isSkillInstalled, useSkillOnHome } = useApp();
  const [category, setCategory] = useState<StoreCategoryFilter>('全部');
  const [detailSkillId, setDetailSkillId] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      category === '全部'
        ? STORE_SKILLS
        : STORE_SKILLS.filter((s) => s.category === category),
    [category],
  );

  const detailSkill = detailSkillId
    ? STORE_SKILLS.find((s) => s.id === detailSkillId) ?? null
    : null;

  return (
    <div>
      <div className="mb-6">
        <div className="text-xs text-[#8C8C8C] mb-3 tracking-tight">
          共 {filtered.length} 个技能 · 按分类浏览
        </div>
        <CategoryPills items={STORE_CATEGORIES} value={category} onChange={setCategory} />
      </div>

      {filtered.length === 0 ? (
        <div className="ai-empty-state">
          <Empty description="该分类暂无技能" />
        </div>
      ) : (
        <div className="grid skills-grid gap-4">
          {filtered.map((skill) => {
            const installed = isSkillInstalled(skill.id);
            return (
              <SkillCard
                key={skill.id}
                skill={skill}
                installed={installed}
                onDetail={() => setDetailSkillId(skill.id)}
                onInstall={
                  installed
                    ? undefined
                    : () => {
                        installSkill(skill.id);
                        message.success(`「${skill.nameZh}」已安装到我的资产`);
                      }
                }
                onUse={
                  installed
                    ? () => {
                        useSkillOnHome(skill);
                        message.success(`已带入技能「${skill.nameZh}」`);
                      }
                    : undefined
                }
              />
            );
          })}
        </div>
      )}

      <SkillDetailModal
        skill={detailSkill}
        open={!!detailSkill}
        onClose={() => setDetailSkillId(null)}
        installed={detailSkill ? isSkillInstalled(detailSkill.id) : false}
        onInstall={
          detailSkill
            ? () => {
                installSkill(detailSkill.id);
                message.success(`「${detailSkill.nameZh}」已安装到我的资产`);
              }
            : undefined
        }
        onUse={
          detailSkill
            ? () => {
                useSkillOnHome(detailSkill);
                message.success(`已带入技能「${detailSkill.nameZh}」`);
              }
            : undefined
        }
      />
    </div>
  );
}

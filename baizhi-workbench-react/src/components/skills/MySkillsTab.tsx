import { Empty, message, Modal } from 'antd';
import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { STORE_SKILLS, MY_SKILL_CATEGORIES } from '../../data/skillsData';
import { CreatedSkill, Skill } from '../../types/skill';
import CategoryPills from './CategoryPills';
import CreateAssetMenu from './CreateAssetMenu';
import SkillCard from './SkillCard';
import SkillDetailModal from './SkillDetailModal';
import SkillEditModal from './SkillEditModal';

type MyCategory = (typeof MY_SKILL_CATEGORIES)[number];

interface MySkillsTabProps {
  onConnectMcp: () => void;
}

export default function MySkillsTab({ onConnectMcp }: MySkillsTabProps) {
  const {
    installedSkillIds,
    createdSkills,
    uninstallSkill,
    updateCreatedSkill,
    addCreatedSkill,
    deleteCreatedSkill,
    useSkillOnHome,
  } = useApp();
  const [category, setCategory] = useState<MyCategory>('我安装的');
  const [detailSkill, setDetailSkill] = useState<Skill | CreatedSkill | null>(null);
  const [editSkill, setEditSkill] = useState<CreatedSkill | null>(null);
  const [creatingSkill, setCreatingSkill] = useState(false);

  const installedSkills = useMemo(
    () =>
      installedSkillIds
        .map((id) => STORE_SKILLS.find((s) => s.id === id))
        .filter(Boolean) as typeof STORE_SKILLS,
    [installedSkillIds],
  );

  const list = category === '我创建的' ? createdSkills : installedSkills;

  const handleDeleteCreated = (skill: CreatedSkill) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除技能「${skill.nameZh}」吗？删除后不可恢复。`,
      okText: '删除',
      okType: 'danger',
      cancelText: '取消',
      onOk: () => {
        deleteCreatedSkill(skill.id);
        message.success('已删除');
      },
    });
  };

  const handleUninstall = (skill: Skill) => {
    Modal.confirm({
      title: '确认卸载',
      content: `确定要卸载技能「${skill.nameZh}」吗？`,
      okText: '卸载',
      okType: 'danger',
      cancelText: '取消',
      onOk: () => {
        uninstallSkill(skill.id);
        message.success('已卸载');
      },
    });
  };

  const openCreateSkill = () => {
    setCreatingSkill(true);
    setEditSkill(null);
    setCategory('我创建的');
  };

  const closeEditModal = () => {
    setEditSkill(null);
    setCreatingSkill(false);
  };

  return (
    <div>
      <div className="my-assets-header">
        <h2 className="my-assets-title">我的资产</h2>
      </div>
      <div className="my-assets-create-row">
        <CreateAssetMenu onConnectMcp={onConnectMcp} onCreateSkill={openCreateSkill} />
      </div>

      <div className="mb-6">
        <div className="text-xs text-[#8C8C8C] mb-3 tracking-tight">
          共 {list.length} 个技能 · {category === '我创建的' ? '自建技能管理' : '已安装技能'}
        </div>
        <CategoryPills items={MY_SKILL_CATEGORIES} value={category} onChange={setCategory} />
      </div>

      {list.length === 0 ? (
        <div className="ai-empty-state">
          <Empty
            description={
              category === '我创建的' ? '暂无自建技能' : '暂无已安装技能，去扩展坞看看吧'
            }
          />
        </div>
      ) : (
        <div className="grid skills-grid gap-4">
          {list.map((skill) => (
            <SkillCard
              key={skill.id}
              skill={skill}
              showHeat={false}
              mode={category === '我创建的' ? 'created' : 'installed'}
              installed={category === '我安装的'}
              onDetail={() => setDetailSkill(skill)}
              onEdit={
                category === '我创建的'
                  ? () => setEditSkill(skill as CreatedSkill)
                  : undefined
              }
              onDelete={
                category === '我创建的'
                  ? () => handleDeleteCreated(skill as CreatedSkill)
                  : undefined
              }
              onUninstall={
                category === '我安装的' ? () => handleUninstall(skill as Skill) : undefined
              }
              onUse={
                category === '我安装的'
                  ? () => {
                      useSkillOnHome(skill);
                      message.success(`已带入技能「${skill.nameZh}」`);
                    }
                  : undefined
              }
            />
          ))}
        </div>
      )}

      <SkillDetailModal
        skill={detailSkill}
        open={!!detailSkill}
        onClose={() => setDetailSkill(null)}
        installed={category === '我安装的' || category === '我创建的'}
        onUse={
          detailSkill && category === '我安装的'
            ? () => {
                useSkillOnHome(detailSkill);
                message.success(`已带入技能「${detailSkill.nameZh}」`);
              }
            : undefined
        }
      />

      <SkillEditModal
        skill={editSkill}
        mode={creatingSkill ? 'create' : 'edit'}
        open={creatingSkill || !!editSkill}
        onClose={closeEditModal}
        onSave={(values) => {
          if (creatingSkill) {
            addCreatedSkill({ ...values, developer: '我', scope: 'mine' });
          } else if (editSkill) {
            updateCreatedSkill(editSkill.id, values);
          }
        }}
      />
    </div>
  );
}

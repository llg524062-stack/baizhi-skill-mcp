import { FileOutlined, FolderOutlined } from '@ant-design/icons';
import { Button, Input, Modal, Select, message } from 'antd';
import { useEffect, useState } from 'react';
import { CATEGORY_THEME, getSkillEmoji } from '../../data/categoryTheme';
import {
  CreatedSkill,
  SkillCategory,
} from '../../types/skill';
import EmojiPicker from './EmojiPicker';

const CATEGORIES: SkillCategory[] = ['法律咨询', '开发', '财务分析', '办公', '其他'];

const DEFAULT_SKILL_MD = `# Skill 标题

## 触发条件
描述模型应在何种场景下启用本 Skill。

## 输入
- 用户需要提供的信息或文件

## 处理流程
1. 第一步
2. 第二步
3. 第三步

## 输出
- 交付物格式与质量标准

## 注意事项
- 禁止编造事实或引用不存在的数据`;

type FileKey = 'SKILL.md' | 'references/README.md' | 'assets/.gitkeep';

interface SkillEditModalProps {
  skill: CreatedSkill | null;
  mode?: 'create' | 'edit';
  open: boolean;
  onClose: () => void;
  initialValues?: Partial<{
    nameZh: string;
    nameEn: string;
    description: string;
    category: SkillCategory;
    icon?: string;
    whenToUse?: string;
    metaDescription?: string;
    skillMd: string;
    referenceFiles?: Record<string, string>;
  }>;
  onSave: (values: {
    nameZh: string;
    nameEn: string;
    description: string;
    category: SkillCategory;
    icon?: string;
    whenToUse?: string;
    metaDescription?: string;
      skillMd: string;
      referenceFiles?: Record<string, string>;
  }) => void;
}

function SectionBlock({
  index,
  title,
  desc,
  children,
}: {
  index: string;
  title: string;
  desc: string;
  children: React.ReactNode;
}) {
  return (
    <section className="skill-edit-section-block">
      <header className="skill-edit-section-head">
        <span className="skill-edit-section-num">{index}</span>
        <div>
          <h3 className="skill-edit-section-title">{title}</h3>
          <p className="skill-edit-section-desc">{desc}</p>
        </div>
      </header>
      <div className="skill-edit-section-body">{children}</div>
    </section>
  );
}

export default function SkillEditModal({
  skill,
  mode = 'edit',
  open,
  onClose,
  initialValues,
  onSave,
}: SkillEditModalProps) {
  const [nameZh, setNameZh] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<SkillCategory>('办公');
  const [icon, setIcon] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [whenToUse, setWhenToUse] = useState('');
  const [activeFile, setActiveFile] = useState<FileKey>('SKILL.md');
  const [fileContents, setFileContents] = useState<Record<string, string>>({
    'SKILL.md': DEFAULT_SKILL_MD,
    'references/README.md': '# References\n\n在此目录放置参考文档、模板或示例数据。',
    'assets/.gitkeep': '',
  });

  useEffect(() => {
    if (!open) return;
    if (skill) {
      setNameZh(skill.nameZh);
      setNameEn(skill.nameEn);
      setDescription(skill.description);
      setCategory(skill.category);
      setIcon(skill.icon ?? getSkillEmoji(skill.id, skill.category));
      setMetaDescription(skill.metaDescription ?? skill.description);
      setWhenToUse(skill.whenToUse ?? '');
      setActiveFile('SKILL.md');
      setFileContents({
        'SKILL.md': skill.skillMd || DEFAULT_SKILL_MD,
        'references/README.md':
          skill.referenceFiles?.['references/README.md'] ??
          '# References\n\n在此目录放置参考文档、模板或示例数据。',
        'assets/.gitkeep': skill.referenceFiles?.['assets/.gitkeep'] ?? '',
      });
      return;
    }
    if (mode === 'create') {
      setNameZh(initialValues?.nameZh ?? '');
      setNameEn(initialValues?.nameEn ?? '');
      setDescription(initialValues?.description ?? '');
      setCategory(initialValues?.category ?? '办公');
      setIcon(initialValues?.icon ?? '');
      setMetaDescription(initialValues?.metaDescription ?? '');
      setWhenToUse(initialValues?.whenToUse ?? '');
      setActiveFile('SKILL.md');
      setFileContents({
        'SKILL.md': initialValues?.skillMd ?? DEFAULT_SKILL_MD,
        'references/README.md':
          initialValues?.referenceFiles?.['references/README.md'] ??
          '# References\n\n在此目录放置参考文档、模板或示例数据。',
        'assets/.gitkeep': initialValues?.referenceFiles?.['assets/.gitkeep'] ?? '',
      });
    }
  }, [skill, mode, open, initialValues]);

  const iconPreview = icon.trim() || (skill ? getSkillEmoji(skill.id, category) : '📋');
  const theme = CATEGORY_THEME[category];

  const updateFileContent = (value: string) => {
    setFileContents((prev) => ({ ...prev, [activeFile]: value }));
  };

  const handleOk = () => {
    if (!nameZh.trim()) {
      message.warning('请填写展示名称');
      return;
    }
    if (!nameEn.trim() || !/^[a-z0-9-]+$/.test(nameEn.trim())) {
      message.warning('元数据 name 仅支持小写英文字母、数字与连字符');
      return;
    }
    if (!description.trim()) {
      message.warning('请填写简介');
      return;
    }
    const skillMd = fileContents['SKILL.md']?.trim();
    if (!skillMd) {
      message.warning('请填写 SKILL.md 内容');
      return;
    }

    onSave({
      nameZh: nameZh.trim(),
      nameEn: nameEn.trim(),
      description: description.trim(),
      category,
      icon: icon.trim() || undefined,
      whenToUse: whenToUse.trim() || undefined,
      metaDescription: metaDescription.trim() || description.trim(),
      skillMd,
      referenceFiles: {
        'references/README.md': fileContents['references/README.md'] ?? '',
        'assets/.gitkeep': fileContents['assets/.gitkeep'] ?? '',
      },
    });
    message.success(mode === 'create' ? 'Skill 已创建' : '技能已保存');
    onClose();
  };

  const editorLabel =
    activeFile === 'SKILL.md' ? 'SKILL.md' : activeFile.split('/').slice(1).join(' / ');
  const title =
    '编辑 Skill';
  const subtitle =
    mode === 'create' && initialValues
      ? 'AI 已为你生成首版结构，你可以继续补全基础信息与 SKILL.md 内容'
      : '自定义编排标准化 Skill 内容：基础信息 + SKILL.md + reference 文件';
  const lastEditedAt = skill?.updatedAt ?? skill?.createdAt;

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={960}
      centered
      className="skill-edit-modal"
      destroyOnClose
      closable
    >
      <div className="skill-edit-shell">
        <div className="skill-edit-header">
          <h2 className="skill-edit-title">{title}</h2>
          <p className="skill-edit-subtitle">{subtitle}</p>
          {lastEditedAt && (
            <div className="skill-edit-meta-note">最近编辑：{lastEditedAt}</div>
          )}
        </div>

        <div className="skill-edit-body">
          <div className="skill-edit-left">
            <SectionBlock index="01" title="前端展示配置" desc="卡片与列表中用户可见的信息">
              <div className="skill-edit-field">
                <label>名称与图标</label>
                <div className="skill-edit-name-row">
                  <Input
                    value={nameZh}
                    onChange={(e) => setNameZh(e.target.value)}
                    placeholder="例如：竞品监控日报"
                  />
                  <EmojiPicker value={iconPreview} onChange={setIcon}>
                    <button
                      type="button"
                      className="skill-edit-icon-btn"
                      style={{ background: theme.bg }}
                      title="选择图标"
                    >
                      {iconPreview}
                    </button>
                  </EmojiPicker>
                </div>
              </div>

              <div className="skill-edit-field">
                <label>简介</label>
                <Input
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="一句话描述能力（前端卡片展示）"
                />
              </div>

              <div className="skill-edit-field">
                <label>分类</label>
                <Select
                  value={category}
                  onChange={setCategory}
                  options={CATEGORIES.map((c) => ({ label: c, value: c }))}
                />
              </div>
            </SectionBlock>

            <SectionBlock
              index="02"
              title="Skill 元数据（核心标识与触发规则）"
              desc="模型识别与调度 Skill 的底层字段"
            >
              <div className="skill-edit-field">
                <label>name（仅支持英文字母）</label>
                <Input
                  value={nameEn}
                  onChange={(e) => setNameEn(e.target.value)}
                  placeholder="例如 my-custom-skill"
                />
              </div>

              <div className="skill-edit-field">
                <label>description</label>
                <Input
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  placeholder="一句话描述能力（元数据）"
                />
              </div>

              <div className="skill-edit-field">
                <label>when_to_use</label>
                <Input
                  value={whenToUse}
                  onChange={(e) => setWhenToUse(e.target.value)}
                  placeholder="模型判断何时启用的依据（选填）"
                />
              </div>
            </SectionBlock>

            <SectionBlock index="03" title="文件结构" desc="Skill 包内的标准目录与文件">
              <div className="skill-edit-file-header">
                <span className="text-xs text-[#8C8C8C]">点击文件在右侧编辑内容</span>
                <button type="button" className="skill-edit-file-add">
                  + 添加文件夹
                </button>
              </div>
              <div className="skill-edit-file-tree">
                <button
                  type="button"
                  className={`skill-edit-file-item ${activeFile === 'SKILL.md' ? 'skill-edit-file-item-active' : ''}`}
                  onClick={() => setActiveFile('SKILL.md')}
                >
                  <FileOutlined /> SKILL.md
                </button>
                <button
                  type="button"
                  className="skill-edit-file-item skill-edit-file-item-folder"
                  disabled
                >
                  <FolderOutlined /> references
                </button>
                <button
                  type="button"
                  className={`skill-edit-file-item skill-edit-file-item-nested ${activeFile === 'references/README.md' ? 'skill-edit-file-item-active' : ''}`}
                  onClick={() => setActiveFile('references/README.md')}
                >
                  <FileOutlined /> README.md
                </button>
                <button
                  type="button"
                  className="skill-edit-file-item skill-edit-file-item-folder"
                  disabled
                >
                  <FolderOutlined /> assets
                </button>
                <button
                  type="button"
                  className={`skill-edit-file-item skill-edit-file-item-nested ${activeFile === 'assets/.gitkeep' ? 'skill-edit-file-item-active' : ''}`}
                  onClick={() => setActiveFile('assets/.gitkeep')}
                >
                  <FileOutlined /> .gitkeep
                </button>
              </div>
            </SectionBlock>
          </div>

          <div className="skill-edit-right">
            <div className="skill-edit-editor-head">
              Skills &gt; <b>{editorLabel}</b>
            </div>
            <div className="skill-edit-editor-area">
              <textarea
                className="skill-edit-editor-textarea"
                value={fileContents[activeFile] ?? ''}
                onChange={(e) => updateFileContent(e.target.value)}
                spellCheck={false}
              />
            </div>
          </div>
        </div>

        <div className="skill-edit-footer">
          <Button onClick={onClose}>取消</Button>
          <Button type="primary" className="!h-9 !rounded-lg !px-6" onClick={handleOk}>
            保存
          </Button>
        </div>
      </div>
    </Modal>
  );
}

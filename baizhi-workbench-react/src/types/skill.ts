export type SkillCategory = '法律咨询' | '开发' | '财务分析' | '办公' | '其他';
export type UserRole = 'admin' | 'user';
export type AssetOwnerType = 'personal' | 'platform';
export type AssetPublishStatus = 'draft' | 'published' | 'archived';
export type AssetVisibility = 'private' | 'org' | 'public';

export type StoreCategoryFilter = '全部' | SkillCategory;

export interface Skill {
  id: string;
  nameZh: string;
  nameEn: string;
  description: string;
  developer: string;
  category: SkillCategory;
  heat: number;
  skillMd: string;
  ownerType?: AssetOwnerType;
  creatorId?: string;
  creatorName?: string;
  creatorRole?: UserRole;
  publishStatus?: AssetPublishStatus;
  visibility?: AssetVisibility;
  /** 最近更新时间 YYYY-MM-DD */
  updatedAt?: string;
}

export type SkillScope = 'mine' | 'platform';

export interface CreatedSkill extends Skill {
  createdAt: string;
  /** 前端展示图标（emoji） */
  icon?: string;
  /** 元数据：模型判断何时启用 */
  whenToUse?: string;
  /** 元数据 description（与前端简介可独立维护） */
  metaDescription?: string;
  /** 应用范围 */
  scope?: SkillScope;
  autoInstallToCreator?: boolean;
  /** reference / assets 等附加文件 */
  referenceFiles?: Record<string, string>;
}

export interface SkillTag {
  id: string;
  nameZh: string;
  nameEn: string;
}

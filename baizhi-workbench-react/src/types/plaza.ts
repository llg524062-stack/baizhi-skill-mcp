import { AssetOwnerType, AssetPublishStatus } from './skill';

export type PlazaKind = 'skill' | 'mcp';

export type PlazaTypeFilter = '全部' | 'Skill' | 'MCP';

export type PlazaCategoryFilter = '全部' | '开发' | '财务' | '办公' | '法律咨询' | '其他';

export interface PlazaItem {
  id: string;
  kind: PlazaKind;
  category: PlazaCategoryFilter;
  icon?: string;
  nameZh: string;
  nameEn: string;
  description: string;
  developer: string;
  heat: number;
  toolCount?: number;
  ownerType: AssetOwnerType;
  publishStatus: AssetPublishStatus;
  isInstalled?: boolean;
  isCreatedByCurrentUser?: boolean;
  sourceLabel?: string;
}

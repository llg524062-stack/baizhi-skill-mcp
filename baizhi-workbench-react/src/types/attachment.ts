import { PlazaCategoryFilter } from './plaza';
import {
  AssetOwnerType,
  AssetPublishStatus,
  AssetVisibility,
  UserRole,
} from './skill';

export interface InputSkillTag {
  kind: 'skill';
  id: string;
  nameZh: string;
  nameEn: string;
}

export interface InputMcpTag {
  kind: 'mcp';
  id: string;
  name: string;
}

export type InputAttachmentTag = InputSkillTag | InputMcpTag;

export interface CustomMcpConnection {
  id: string;
  icon: string;
  name: string;
  description: string;
  category: PlazaCategoryFilter;
  configType: 'json' | 'url';
  config: string;
  ownerType?: AssetOwnerType;
  creatorId?: string;
  creatorName?: string;
  creatorRole?: UserRole;
  publishStatus?: AssetPublishStatus;
  visibility?: AssetVisibility;
  autoInstallToCreator?: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface McpToolItem {
  name: string;
  description: string;
}

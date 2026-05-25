import { MCP_PLAZA_TOOLS } from './mcpPlazaData';
import { STORE_SKILLS } from './skillsData';
import { CustomMcpConnection } from '../types/attachment';
import { PlazaCategoryFilter, PlazaItem, PlazaTypeFilter } from '../types/plaza';
import {
  AssetOwnerType,
  CreatedSkill,
  SkillCategory,
  UserRole,
} from '../types/skill';

export const PLAZA_TYPE_TABS = ['全部', 'Skill', 'MCP'] as const;
export const PLAZA_CATEGORY_TABS = ['全部', '开发', '财务', '办公', '法律咨询', '其他'] as const;
export const ASSET_SOURCE_TABS = ['全部', '我创建的', '我安装的'] as const;

export type AssetSourceFilter = (typeof ASSET_SOURCE_TABS)[number];

const SKILL_CATEGORY_MAP: Record<SkillCategory, PlazaCategoryFilter> = {
  法律咨询: '法律咨询',
  开发: '开发',
  财务分析: '财务',
  办公: '办公',
  其他: '其他',
};

function normalizeOwnerType(ownerType?: AssetOwnerType): AssetOwnerType {
  return ownerType ?? 'platform';
}

function normalizePublishStatus(status?: PlazaItem['publishStatus']): PlazaItem['publishStatus'] {
  return status ?? 'published';
}

function normalizeSkillSourceLabel(ownerType: AssetOwnerType, creatorRole?: UserRole) {
  if (ownerType === 'platform') {
    return creatorRole === 'admin' ? '管理员创建' : '官方预置';
  }
  return '个人资产';
}

function normalizeMcpSourceLabel(ownerType: AssetOwnerType, creatorRole?: UserRole) {
  if (ownerType === 'platform') {
    return creatorRole === 'admin' ? '管理员创建' : '官方预置';
  }
  return '个人接入';
}

export function skillCategoryToPlaza(category: SkillCategory): PlazaCategoryFilter {
  return SKILL_CATEGORY_MAP[category];
}

export function buildPlazaItems(opts?: {
  createdSkills?: CreatedSkill[];
  customMcpConnections?: CustomMcpConnection[];
}): PlazaItem[] {
  const skills: PlazaItem[] = [
    ...STORE_SKILLS.map((s) => ({
      id: s.id,
      kind: 'skill' as const,
      category: skillCategoryToPlaza(s.category),
      nameZh: s.nameZh,
      nameEn: s.nameEn,
      description: s.description,
      developer: s.developer,
      heat: s.heat,
      ownerType: normalizeOwnerType(s.ownerType),
      publishStatus: normalizePublishStatus(s.publishStatus),
      sourceLabel: normalizeSkillSourceLabel(normalizeOwnerType(s.ownerType), s.creatorRole),
    })),
    ...((opts?.createdSkills ?? [])
      .filter((s) => normalizeOwnerType(s.ownerType) === 'platform')
      .map((s) => ({
        id: s.id,
        kind: 'skill' as const,
        category: skillCategoryToPlaza(s.category),
        nameZh: s.nameZh,
        nameEn: s.nameEn,
        description: s.description,
        developer: s.developer,
        heat: s.heat,
        ownerType: 'platform' as const,
        publishStatus: normalizePublishStatus(s.publishStatus),
        sourceLabel: normalizeSkillSourceLabel('platform', s.creatorRole),
      }))),
  ];

  const mcps: PlazaItem[] = [
    ...MCP_PLAZA_TOOLS.map((m) => ({
      id: m.id,
      kind: 'mcp' as const,
      category: m.plazaCategory,
      icon: '🔌',
      nameZh: m.nameZh,
      nameEn: m.nameEn,
      description: m.description,
      developer: m.provider,
      heat: m.heat,
      toolCount: m.tools.length,
      ownerType: 'platform' as const,
      publishStatus: 'published' as const,
      sourceLabel: '官方预置',
    })),
    ...((opts?.customMcpConnections ?? [])
      .filter((m) => normalizeOwnerType(m.ownerType) === 'platform')
      .map((m) => ({
        id: m.id,
        kind: 'mcp' as const,
        category: m.category,
        icon: m.icon,
        nameZh: m.name,
        nameEn: m.name,
        description: m.description,
        developer: m.creatorName ?? '平台管理员',
        heat: 0,
        toolCount: 0,
        ownerType: 'platform' as const,
        publishStatus: normalizePublishStatus(m.publishStatus),
        sourceLabel: normalizeMcpSourceLabel('platform', m.creatorRole),
      }))),
  ];

  return [...skills, ...mcps]
    .filter((item) => item.publishStatus === 'published')
    .sort((a, b) => b.heat - a.heat);
}

export function filterPlazaItems(
  items: PlazaItem[],
  opts: {
    type: (typeof PLAZA_TYPE_TABS)[number];
    category: (typeof PLAZA_CATEGORY_TABS)[number];
    keyword: string;
  },
): PlazaItem[] {
  const kw = opts.keyword.trim().toLowerCase();
  return items.filter((item) => {
    if (opts.type === 'Skill' && item.kind !== 'skill') return false;
    if (opts.type === 'MCP' && item.kind !== 'mcp') return false;
    if (opts.category !== '全部' && item.category !== opts.category) return false;
    if (!kw) return true;
    const haystack = [
      item.nameZh,
      item.nameEn,
      item.description,
      item.developer,
      item.category,
      item.kind,
      item.sourceLabel ?? '',
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(kw);
  });
}

export function buildMyAssetItems(opts: {
  installedSkillIds: string[];
  createdSkills: CreatedSkill[];
  installedMcpIds: string[];
  customMcpConnections: CustomMcpConnection[];
  currentUserId: string;
}): PlazaItem[] {
  const personalCreatedSkills = opts.createdSkills.filter(
    (s) => normalizeOwnerType(s.ownerType) === 'personal' && s.creatorId === opts.currentUserId,
  );
  const personalCreatedIds = new Set(personalCreatedSkills.map((s) => s.id));

  const skillItems: PlazaItem[] = [];

  personalCreatedSkills.forEach((s) => {
    skillItems.push({
      id: s.id,
      kind: 'skill',
      category: skillCategoryToPlaza(s.category),
      nameZh: s.nameZh,
      nameEn: s.nameEn,
      description: s.description,
      developer: s.developer,
      heat: s.heat,
      ownerType: 'personal',
      publishStatus: normalizePublishStatus(s.publishStatus),
      isCreatedByCurrentUser: true,
      isInstalled: true,
      sourceLabel: '个人资产',
    });
  });

  opts.installedSkillIds.forEach((id) => {
    if (personalCreatedIds.has(id)) return;
    const fromStore = STORE_SKILLS.find((sk) => sk.id === id);
    if (fromStore) {
      skillItems.push({
        id: fromStore.id,
        kind: 'skill',
        category: skillCategoryToPlaza(fromStore.category),
        nameZh: fromStore.nameZh,
        nameEn: fromStore.nameEn,
        description: fromStore.description,
        developer: fromStore.developer,
        heat: fromStore.heat,
        ownerType: normalizeOwnerType(fromStore.ownerType),
        publishStatus: normalizePublishStatus(fromStore.publishStatus),
        isInstalled: true,
        sourceLabel: normalizeSkillSourceLabel(
          normalizeOwnerType(fromStore.ownerType),
          fromStore.creatorRole,
        ),
      });
      return;
    }

    const created = opts.createdSkills.find((sk) => sk.id === id);
    if (!created) return;
    skillItems.push({
      id: created.id,
      kind: 'skill',
      category: skillCategoryToPlaza(created.category),
      nameZh: created.nameZh,
      nameEn: created.nameEn,
      description: created.description,
      developer: created.developer,
      heat: created.heat,
      ownerType: normalizeOwnerType(created.ownerType),
      publishStatus: normalizePublishStatus(created.publishStatus),
      isInstalled: true,
      isCreatedByCurrentUser: created.creatorId === opts.currentUserId,
      sourceLabel: normalizeSkillSourceLabel(
        normalizeOwnerType(created.ownerType),
        created.creatorRole,
      ),
    });
  });

  const mcpItems: PlazaItem[] = opts.installedMcpIds
    .map((id) => {
      const plaza = MCP_PLAZA_TOOLS.find((m) => m.id === id);
      if (plaza) {
        return {
          id: plaza.id,
          kind: 'mcp' as const,
          category: plaza.plazaCategory,
          icon: '🔌',
          nameZh: plaza.nameZh,
          nameEn: plaza.nameEn,
          description: plaza.description,
          developer: plaza.provider,
          heat: plaza.heat,
          toolCount: plaza.tools.length,
          ownerType: 'platform' as const,
          publishStatus: 'published' as const,
          isInstalled: true,
          sourceLabel: '官方预置',
        };
      }
      const custom = opts.customMcpConnections.find((c) => c.id === id);
      if (custom) {
        return {
          id: custom.id,
          kind: 'mcp' as const,
          category: custom.category,
          icon: custom.icon,
          nameZh: custom.name,
          nameEn: custom.name,
          description: custom.description,
          developer: custom.creatorName ?? custom.name,
          heat: 0,
          toolCount: 0,
          ownerType: normalizeOwnerType(custom.ownerType),
          publishStatus: normalizePublishStatus(custom.publishStatus),
          isInstalled: true,
          isCreatedByCurrentUser: custom.creatorId === opts.currentUserId,
          sourceLabel: normalizeMcpSourceLabel(
            normalizeOwnerType(custom.ownerType),
            custom.creatorRole,
          ),
        };
      }
      return null;
    })
    .filter(Boolean) as PlazaItem[];

  return [...skillItems, ...mcpItems];
}

export function filterAssetItems(
  items: PlazaItem[],
  opts: {
    type: PlazaTypeFilter;
    source: AssetSourceFilter;
    keyword: string;
  },
): PlazaItem[] {
  const keyword = opts.keyword.trim().toLowerCase();
  return items.filter((item) => {
    if (opts.type === 'Skill' && item.kind !== 'skill') return false;
    if (opts.type === 'MCP' && item.kind !== 'mcp') return false;
    if (opts.source === '我创建的' && !item.isCreatedByCurrentUser) return false;
    if (opts.source === '我安装的' && (!item.isInstalled || item.isCreatedByCurrentUser)) return false;
    if (!keyword) return true;
    const haystack = [item.nameZh, item.nameEn, item.description, item.developer].join(' ').toLowerCase();
    return haystack.includes(keyword);
  });
}

export function buildPlatformAssetItems(opts: {
  createdSkills: CreatedSkill[];
  customMcpConnections: CustomMcpConnection[];
  installedSkillIds: string[];
  installedMcpIds: string[];
  currentUserId: string;
}): PlazaItem[] {
  const builtinSkills: PlazaItem[] = STORE_SKILLS.map((s) => ({
    id: s.id,
    kind: 'skill',
    category: skillCategoryToPlaza(s.category),
    nameZh: s.nameZh,
    nameEn: s.nameEn,
    description: s.description,
    developer: s.developer,
    heat: s.heat,
    ownerType: 'platform',
    publishStatus: normalizePublishStatus(s.publishStatus),
    isInstalled: opts.installedSkillIds.includes(s.id),
    sourceLabel: '官方预置',
  }));

  const customPlatformSkills: PlazaItem[] = opts.createdSkills
    .filter((s) => normalizeOwnerType(s.ownerType) === 'platform')
    .map((s) => ({
      id: s.id,
      kind: 'skill' as const,
      category: skillCategoryToPlaza(s.category),
      nameZh: s.nameZh,
      nameEn: s.nameEn,
      description: s.description,
      developer: s.developer,
      heat: s.heat,
      ownerType: 'platform' as const,
      publishStatus: normalizePublishStatus(s.publishStatus),
      isInstalled: opts.installedSkillIds.includes(s.id),
      isCreatedByCurrentUser: s.creatorId === opts.currentUserId,
      sourceLabel: '管理员创建',
    }));

  const builtinMcps: PlazaItem[] = MCP_PLAZA_TOOLS.map((m) => ({
    id: m.id,
    kind: 'mcp',
    category: m.plazaCategory,
    icon: '🔌',
    nameZh: m.nameZh,
    nameEn: m.nameEn,
    description: m.description,
    developer: m.provider,
    heat: m.heat,
    toolCount: m.tools.length,
    ownerType: 'platform',
    publishStatus: 'published',
    isInstalled: opts.installedMcpIds.includes(m.id),
    sourceLabel: '官方预置',
  }));

  const customPlatformMcps: PlazaItem[] = opts.customMcpConnections
    .filter((m) => normalizeOwnerType(m.ownerType) === 'platform')
    .map((m) => ({
      id: m.id,
      kind: 'mcp' as const,
      category: m.category,
      icon: m.icon,
      nameZh: m.name,
      nameEn: m.name,
      description: m.description,
      developer: m.creatorName ?? '平台管理员',
      heat: 0,
      toolCount: 0,
      ownerType: 'platform' as const,
      publishStatus: normalizePublishStatus(m.publishStatus),
      isInstalled: opts.installedMcpIds.includes(m.id),
      isCreatedByCurrentUser: m.creatorId === opts.currentUserId,
      sourceLabel: '管理员创建',
    }));

  return [...builtinSkills, ...customPlatformSkills, ...builtinMcps, ...customPlatformMcps];
}

export function filterPlatformAssetItems(
  items: PlazaItem[],
  opts: {
    type: PlazaTypeFilter;
    keyword: string;
  },
) {
  const keyword = opts.keyword.trim().toLowerCase();
  return items.filter((item) => {
    if (opts.type === 'Skill' && item.kind !== 'skill') return false;
    if (opts.type === 'MCP' && item.kind !== 'mcp') return false;
    if (!keyword) return true;
    const haystack = [item.nameZh, item.nameEn, item.description].join(' ').toLowerCase();
    return haystack.includes(keyword);
  });
}

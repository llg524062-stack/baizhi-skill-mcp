import { SearchOutlined } from '@ant-design/icons';
import { Input, message } from 'antd';
import { ReactNode, forwardRef, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  buildPlazaItems,
  filterPlazaItems,
  PLAZA_CATEGORY_TABS,
  PLAZA_TYPE_TABS,
} from '../../data/marketplaceData';
import { MCP_PLAZA_TOOLS } from '../../data/mcpPlazaData';
import { PlazaTypeFilter, PlazaCategoryFilter } from '../../types/plaza';
import McpDetailModal from './McpDetailModal';
import PlazaCard from './PlazaCard';
import PlazaEmptyState from './PlazaEmptyState';
import SkillDetailModal from './SkillDetailModal';

export interface MarketplaceTabHandle {
  focusMcp: () => void;
  scrollToTop: () => void;
}

interface MarketplaceTabProps {
  actionSlot?: ReactNode;
}

const MarketplaceTab = forwardRef<MarketplaceTabHandle, MarketplaceTabProps>(function MarketplaceTab(
  { actionSlot },
  ref,
) {
  const {
    installSkill,
    installMcp,
    isSkillInstalled,
    installedMcpIds,
    useSkillOnHome,
    useMcpOnHome,
    createdSkills,
    customMcpConnections,
    getSkillById,
  } = useApp();
  const heroRef = useRef<HTMLDivElement>(null);
  const [typeFilter, setTypeFilter] = useState<PlazaTypeFilter>('全部');
  const [categoryFilter, setCategoryFilter] = useState<PlazaCategoryFilter>('全部');
  const [keyword, setKeyword] = useState('');
  const [detailSkillId, setDetailSkillId] = useState<string | null>(null);
  const [detailMcpId, setDetailMcpId] = useState<string | null>(null);

  useImperativeHandle(ref, () => ({
    focusMcp: () => {
      setTypeFilter('MCP');
      heroRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    scrollToTop: () => {
      heroRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
  }));

  const filtered = useMemo(
    () =>
      filterPlazaItems(
        buildPlazaItems({
          createdSkills,
          customMcpConnections,
        }),
        {
          type: typeFilter,
          category: categoryFilter,
          keyword,
        },
      ),
    [typeFilter, categoryFilter, keyword, createdSkills, customMcpConnections],
  );

  const detailSkill = detailSkillId ? getSkillById(detailSkillId) ?? null : null;
  const detailMcp = detailMcpId
    ? MCP_PLAZA_TOOLS.find((m) => m.id === detailMcpId) ??
      (() => {
        const custom = customMcpConnections.find((m) => m.id === detailMcpId);
        if (!custom) return null;
        return {
          id: custom.id,
          icon: custom.icon,
          nameZh: custom.name,
          description: custom.description,
          provider: custom.creatorName ?? '平台管理员',
          heat: 0,
          plazaCategory: custom.category,
          tools: [],
        };
      })()
    : null;

  const isAdded = (id: string, kind: 'skill' | 'mcp') =>
    kind === 'skill' ? isSkillInstalled(id) : installedMcpIds.includes(id);

  const handleInstall = (id: string, kind: 'skill' | 'mcp', nameZh: string) => {
    if (kind === 'skill') {
      if (isSkillInstalled(id)) return;
      installSkill(id);
      message.success(`「${nameZh}」已安装`);
      return;
    }
    if (installedMcpIds.includes(id)) return;
    installMcp(id);
    message.success(`「${nameZh}」已接入`);
  };

  const handleUseSkill = (id: string, nameZh: string) => {
    const skill = getSkillById(id);
    if (!skill) return;
    useSkillOnHome(skill);
    message.success(`已带入技能「${nameZh}」`);
  };

  const handleUseMcp = (id: string, nameZh: string) => {
    useMcpOnHome(id, nameZh);
    message.success(`已带入 MCP「${nameZh}」`);
  };

  const handleDetail = (id: string, kind: 'skill' | 'mcp') => {
    if (kind === 'skill') {
      setDetailSkillId(id);
      return;
    }
    setDetailMcpId(id);
  };

  return (
    <div className="marketplace-tab">
      <section ref={heroRef} className="marketplace-hero">
        <div className="marketplace-hero-header">
          <h2 className="marketplace-slogan">
            用 <span className="marketplace-kw">MCP</span> 缝合世界，用{' '}
            <span className="marketplace-kw">Skill</span> 驱动未来
          </h2>
          {actionSlot ? <div className="marketplace-hero-actions">{actionSlot}</div> : null}
        </div>
        <p className="marketplace-guide">
          欢迎来到 <strong>百智AI</strong> 的全能中心，这是专为高效人士打造的 AI 扩展坞。我们把底层的
          MCP 数据连接与上层的 Skill 业务逻辑完美融合。你可以像拼积木一样，在广场中自由组合全球创作者的智慧结晶，也可以化身造物主，几步发布你的专属协议与技能。
        </p>
        <div className="marketplace-search-wrap">
          <Input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            allowClear
            size="large"
            prefix={<SearchOutlined className="marketplace-search-icon" />}
            placeholder="搜索 Skill / MCP 名称、描述"
            className="marketplace-search-box"
          />
        </div>
      </section>

      <div className="marketplace-filter-bar">
        <div className="marketplace-type-tabs">
          {PLAZA_TYPE_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`marketplace-type-tab ${typeFilter === tab ? 'marketplace-type-tab-active' : ''}`}
              onClick={() => setTypeFilter(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="marketplace-category-tabs">
          {PLAZA_CATEGORY_TABS.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`marketplace-category-tab ${categoryFilter === cat ? 'marketplace-category-tab-active' : ''}`}
              onClick={() => setCategoryFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <PlazaEmptyState />
      ) : (
        <div className="grid plaza-grid gap-4">
          {filtered.map((item) => (
            <PlazaCard
              key={`${item.kind}-${item.id}`}
              item={item}
              added={isAdded(item.id, item.kind)}
              onDetail={() => handleDetail(item.id, item.kind)}
              onInstall={() => handleInstall(item.id, item.kind, item.nameZh)}
              onUse={
                item.kind === 'skill'
                  ? () => handleUseSkill(item.id, item.nameZh)
                  : () => handleUseMcp(item.id, item.nameZh)
              }
            />
          ))}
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
                message.success(`「${detailSkill.nameZh}」已安装`);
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

      <McpDetailModal
        tool={detailMcp}
        open={!!detailMcp}
        onClose={() => setDetailMcpId(null)}
        installed={detailMcp ? installedMcpIds.includes(detailMcp.id) : false}
        onInstall={
          detailMcp
            ? () => {
                installMcp(detailMcp.id);
                message.success(`「${detailMcp.nameZh}」已接入`);
              }
            : undefined
        }
        onUse={
          detailMcp && installedMcpIds.includes(detailMcp.id)
            ? () => {
                useMcpOnHome(detailMcp.id, detailMcp.nameZh);
                message.success(`已带入 MCP「${detailMcp.nameZh}」`);
              }
            : undefined
        }
      />
    </div>
  );
});

export default MarketplaceTab;

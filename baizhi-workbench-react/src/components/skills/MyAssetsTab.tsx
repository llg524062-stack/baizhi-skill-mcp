import { SearchOutlined } from '@ant-design/icons';
import { Input, Modal, message } from 'antd';
import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ASSET_SOURCE_TABS,
  AssetSourceFilter,
  buildMyAssetItems,
  filterAssetItems,
  PLAZA_TYPE_TABS,
} from '../../data/marketplaceData';
import { MCP_PLAZA_TOOLS } from '../../data/mcpPlazaData';
import { PlazaTypeFilter } from '../../types/plaza';
import McpConnectModal from '../home/McpConnectModal';
import McpDetailModal from './McpDetailModal';
import PlazaCard from './PlazaCard';
import PlazaEmptyState from './PlazaEmptyState';
import SkillEditModal from './SkillEditModal';
import SkillDetailModal from './SkillDetailModal';

export default function MyAssetsTab() {
  const {
    installedSkillIds,
    createdSkills,
    installedMcpIds,
    customMcpConnections,
    useSkillOnHome,
    useMcpOnHome,
    getSkillById,
    currentUserId,
    updateCreatedSkill,
    deleteCreatedSkill,
    updateCustomMcpConnection,
    deleteCustomMcpConnection,
    uninstallSkill,
    uninstallMcp,
  } = useApp();

  const [typeFilter, setTypeFilter] = useState<PlazaTypeFilter>('全部');
  const [sourceFilter, setSourceFilter] = useState<AssetSourceFilter>('全部');
  const [keyword, setKeyword] = useState('');
  const [detailSkillId, setDetailSkillId] = useState<string | null>(null);
  const [detailMcpId, setDetailMcpId] = useState<string | null>(null);
  const [editSkillId, setEditSkillId] = useState<string | null>(null);
  const [editMcpId, setEditMcpId] = useState<string | null>(null);

  const allItems = useMemo(
    () =>
      buildMyAssetItems({
        installedSkillIds,
        createdSkills,
        installedMcpIds,
        customMcpConnections,
        currentUserId,
      }),
    [installedSkillIds, createdSkills, installedMcpIds, customMcpConnections, currentUserId],
  );

  const filtered = useMemo(
    () =>
      filterAssetItems(allItems, {
        type: typeFilter,
        source: sourceFilter,
        keyword,
      }),
    [allItems, typeFilter, sourceFilter, keyword],
  );

  const detailSkill = detailSkillId ? getSkillById(detailSkillId) ?? null : null;
  const editSkill =
    editSkillId != null
      ? createdSkills.find((skill) => skill.id === editSkillId && skill.creatorId === currentUserId) ?? null
      : null;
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
          provider: custom.creatorName ?? '我',
          heat: 0,
          plazaCategory: custom.category,
          tools: [],
        };
      })()
    : null;
  const editMcp =
    editMcpId != null
      ? customMcpConnections.find((mcp) => mcp.id === editMcpId && mcp.creatorId === currentUserId) ?? null
      : null;

  const handleDetail = (id: string, kind: 'skill' | 'mcp') => {
    if (kind === 'skill') {
      setDetailSkillId(id);
      return;
    }
    setDetailMcpId(id);
  };

  const handleUseSkill = (id: string, nameZh: string) => {
    const skill = getSkillById(id);
    if (!skill) return;
    useSkillOnHome(skill);
    message.success(`已带入技能「${nameZh}」`);
  };

  const handleUseMcp = (id: string, name: string) => {
    useMcpOnHome(id, name);
    message.success(`已带入 MCP「${name}」`);
  };

  const confirmDelete = (kind: 'skill' | 'mcp', id: string, name: string) => {
    Modal.confirm({
      title: kind === 'skill' ? '确认删除 Skill' : '确认删除 MCP 工具',
      content: `确定要删除「${name}」吗？删除后不可恢复。`,
      okText: '确认删除',
      cancelText: '取消',
      okButtonProps: { danger: true },
      onOk: () => {
        if (kind === 'skill') {
          deleteCreatedSkill(id);
          message.success(`已删除 Skill「${name}」`);
          return;
        }
        deleteCustomMcpConnection(id);
        message.success(`已删除 MCP「${name}」`);
      },
    });
  };

  const confirmUninstall = (kind: 'skill' | 'mcp', id: string, name: string) => {
    Modal.confirm({
      title: kind === 'skill' ? '确认卸载 Skill' : '确认卸载 MCP 工具',
      content:
        kind === 'skill'
          ? `确定要卸载「${name}」吗？卸载后将无法直接在Agent继续使用该 Skill。`
          : `确定要卸载「${name}」吗？卸载后将无法直接在Agent 继续使用该 MCP。`,
      okText: '确认卸载',
      cancelText: '取消',
      okButtonProps: { danger: true },
      onOk: () => {
        if (kind === 'skill') {
          uninstallSkill(id);
          message.success(`已卸载 Skill「${name}」`);
          return;
        }
        uninstallMcp(id);
        message.success(`已卸载 MCP「${name}」`);
      },
    });
  };

  return (
    <div className="my-assets-page">
      <h2 className="my-assets-title">我的资产</h2>
      <div className="platform-assets-search my-assets-search">
        <Input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          allowClear
          prefix={<SearchOutlined className="marketplace-search-icon" />}
          placeholder="搜索我的 Skill / MCP"
        />
      </div>

      <div className="marketplace-filter-bar my-assets-filter-bar">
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
          {ASSET_SOURCE_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`marketplace-category-tab ${sourceFilter === tab ? 'marketplace-category-tab-active' : ''}`}
              onClick={() => setSourceFilter(tab)}
            >
              {tab}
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
              added
              onDetail={() => handleDetail(item.id, item.kind)}
              onInstall={() => {}}
              overlayMode={item.isCreatedByCurrentUser ? 'owned' : 'installed'}
              onUse={
                item.kind === 'skill'
                  ? () => handleUseSkill(item.id, item.nameZh)
                  : () => handleUseMcp(item.id, item.nameZh)
              }
              onUninstall={
                item.isCreatedByCurrentUser
                  ? undefined
                  : () => confirmUninstall(item.kind, item.id, item.nameZh)
              }
              onEdit={
                item.isCreatedByCurrentUser
                  ? item.kind === 'skill'
                    ? () => setEditSkillId(item.id)
                    : () => setEditMcpId(item.id)
                  : undefined
              }
              onDelete={
                item.isCreatedByCurrentUser
                  ? () => confirmDelete(item.kind, item.id, item.nameZh)
                  : undefined
              }
            />
          ))}
        </div>
      )}

      <SkillDetailModal
        skill={detailSkill}
        open={!!detailSkill}
        onClose={() => setDetailSkillId(null)}
        installed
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
        installed
        onUse={
          detailMcp
            ? () => {
                useMcpOnHome(detailMcp.id, detailMcp.nameZh);
                message.success(`已带入 MCP「${detailMcp.nameZh}」`);
              }
            : undefined
        }
      />

      <SkillEditModal
        skill={editSkill}
        open={!!editSkill}
        onClose={() => setEditSkillId(null)}
        onSave={(values) => {
          if (!editSkill) return;
          updateCreatedSkill(editSkill.id, values);
          message.success(`已更新 Skill「${values.nameZh}」`);
          setEditSkillId(null);
        }}
      />

      <McpConnectModal
        open={!!editMcp}
        mode="edit"
        initialValues={editMcp ?? undefined}
        onClose={() => setEditMcpId(null)}
        currentUserRole="user"
        ownerType={editMcp?.ownerType ?? 'personal'}
        onSubmit={(payload) => {
          if (!editMcp) return;
          updateCustomMcpConnection(editMcp.id, {
            ...payload,
            ownerType: editMcp.ownerType ?? 'personal',
          });
          message.success(`已更新 MCP「${payload.name}」`);
          setEditMcpId(null);
        }}
      />
    </div>
  );
}

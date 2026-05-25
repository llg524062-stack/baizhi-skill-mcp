import { Input, Modal, message } from 'antd';
import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  buildPlatformAssetItems,
  filterPlatformAssetItems,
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

export default function PlatformAssetsTab() {
  const {
    createdSkills,
    customMcpConnections,
    installedSkillIds,
    installedMcpIds,
    currentUserId,
    getSkillById,
    installSkill,
    installMcp,
    updateCreatedSkill,
    deleteCreatedSkill,
    updateCustomMcpConnection,
    deleteCustomMcpConnection,
    useSkillOnHome,
    useMcpOnHome,
  } = useApp();
  const [typeFilter, setTypeFilter] = useState<PlazaTypeFilter>('全部');
  const [keyword, setKeyword] = useState('');
  const [detailSkillId, setDetailSkillId] = useState<string | null>(null);
  const [detailMcpId, setDetailMcpId] = useState<string | null>(null);
  const [editSkillId, setEditSkillId] = useState<string | null>(null);
  const [editMcpId, setEditMcpId] = useState<string | null>(null);

  const allItems = useMemo(
    () =>
      buildPlatformAssetItems({
        createdSkills,
        customMcpConnections,
        installedSkillIds,
        installedMcpIds,
        currentUserId,
      }),
    [
      createdSkills,
      customMcpConnections,
      installedSkillIds,
      installedMcpIds,
      currentUserId,
    ],
  );

  const filtered = useMemo(
    () =>
      filterPlatformAssetItems(allItems, {
        type: typeFilter,
        keyword,
      }),
    [allItems, typeFilter, keyword],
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
  const editSkill =
    editSkillId != null
      ? createdSkills.find((skill) => skill.id === editSkillId && skill.ownerType === 'platform') ?? null
      : null;
  const editMcp =
    editMcpId != null
      ? customMcpConnections.find((mcp) => mcp.id === editMcpId && mcp.ownerType === 'platform') ?? null
      : null;

  const confirmDelete = (kind: 'skill' | 'mcp', id: string, name: string) => {
    Modal.confirm({
      title: kind === 'skill' ? '删除平台 Skill' : '删除平台 MCP',
      content: `删除后，「${name}」将从平台资产和我的资产中移除。`,
      okText: '确认删除',
      cancelText: '取消',
      okButtonProps: { danger: true },
      onOk: () => {
        if (kind === 'skill') {
          deleteCreatedSkill(id);
          message.success(`已删除平台 Skill「${name}」`);
          return;
        }
        deleteCustomMcpConnection(id);
        message.success(`已删除平台 MCP「${name}」`);
      },
    });
  };

  return (
    <div className="my-assets-page">
      <h2 className="my-assets-title">平台资产管理</h2>
      <div className="text-sm text-[#8C8C8C] mt-2 mb-4 leading-6">
        管理员可在此查看平台归属的 Skill / MCP，发布后的资产会出现在技能广场供普通用户安装。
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
        <Input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="搜索名称、描述"
          allowClear
          className="platform-assets-search"
        />
      </div>

      {filtered.length === 0 ? (
        <PlazaEmptyState />
      ) : (
        <div className="grid plaza-grid gap-4">
          {filtered.map((item) => (
            <PlazaCard
              key={`${item.kind}-${item.id}`}
              item={item}
              added={!!item.isInstalled}
              onDetail={() => {
                if (item.kind === 'skill') setDetailSkillId(item.id);
                else setDetailMcpId(item.id);
              }}
              overlayMode="manage"
              onEdit={
                item.kind === 'skill' && item.isCreatedByCurrentUser
                  ? () => setEditSkillId(item.id)
                  : item.kind === 'mcp' && item.isCreatedByCurrentUser
                    ? () => setEditMcpId(item.id)
                    : undefined
              }
              onDelete={
                item.kind === 'skill' && item.isCreatedByCurrentUser
                  ? () => confirmDelete('skill', item.id, item.nameZh)
                  : item.kind === 'mcp' && item.isCreatedByCurrentUser
                    ? () => confirmDelete('mcp', item.id, item.nameZh)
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
        installed={detailSkill ? installedSkillIds.includes(detailSkill.id) : false}
        onInstall={
          detailSkill
            ? () => {
                installSkill(detailSkill.id);
                message.success(`已安装平台技能「${detailSkill.nameZh}」到我的资产`);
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
                message.success(`已接入平台 MCP「${detailMcp.nameZh}」到我的资产`);
              }
            : undefined
        }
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
          message.success(`已更新平台 Skill「${values.nameZh}」`);
          setEditSkillId(null);
        }}
      />

      <McpConnectModal
        open={!!editMcp}
        mode="edit"
        initialValues={editMcp ?? undefined}
        onClose={() => setEditMcpId(null)}
        currentUserRole="admin"
        ownerType="platform"
        onSubmit={(payload) => {
          if (!editMcp) return;
          updateCustomMcpConnection(editMcp.id, {
            ...payload,
            ownerType: 'platform',
          });
          message.success(`已更新平台 MCP「${payload.name}」`);
          setEditMcpId(null);
        }}
      />
    </div>
  );
}

import { ApiOutlined } from '@ant-design/icons';
import { Button, Input, Modal, Select, message } from 'antd';
import { useEffect, useState } from 'react';
import { PLAZA_CATEGORY_TABS } from '../../data/marketplaceData';
import { PlazaCategoryFilter } from '../../types/plaza';
import { CustomMcpConnection } from '../../types/attachment';
import { AssetOwnerType, UserRole } from '../../types/skill';
import EmojiPicker from '../skills/EmojiPicker';

type ConnectMode = 'json' | 'url';

interface McpConnectModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (payload: Omit<CustomMcpConnection, 'id' | 'createdAt'>) => void;
  mode?: 'create' | 'edit';
  initialValues?: Partial<CustomMcpConnection>;
  currentUserRole?: UserRole;
  ownerType?: AssetOwnerType;
  onOwnerTypeChange?: (ownerType: AssetOwnerType) => void;
  autoInstallToMe?: boolean;
  onAutoInstallToMeChange?: (checked: boolean) => void;
}

const CATEGORY_OPTIONS = PLAZA_CATEGORY_TABS.filter((c) => c !== '全部').map((c) => ({
  label: c,
  value: c as PlazaCategoryFilter,
}));

export default function McpConnectModal({
  open,
  onClose,
  onSubmit,
  mode: modalMode = 'create',
  initialValues,
  ownerType = 'personal',
}: McpConnectModalProps) {
  const [icon, setIcon] = useState('');
  const [configMode, setConfigMode] = useState<ConnectMode>('json');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<PlazaCategoryFilter>('开发');
  const [jsonConfig, setJsonConfig] = useState('');
  const [serviceUrl, setServiceUrl] = useState('');

  useEffect(() => {
    if (!open) return;
    const nextMode = initialValues?.configType ?? 'json';
    setIcon(initialValues?.icon ?? '');
    setConfigMode(nextMode);
    setName(initialValues?.name ?? '');
    setDescription(initialValues?.description ?? '');
    setCategory(initialValues?.category ?? '开发');
    setJsonConfig(nextMode === 'json' ? initialValues?.config ?? '' : '');
    setServiceUrl(nextMode === 'url' ? initialValues?.config ?? '' : '');
  }, [initialValues, open]);

  const activeConfig = configMode === 'json' ? jsonConfig : serviceUrl;
  const isSubmitDisabled =
    !icon.trim() ||
    !name.trim() ||
    !description.trim() ||
    !category ||
    !activeConfig.trim();

  const handleOk = () => {
    if (isSubmitDisabled) {
      message.warning('请完整填写所有必填项');
      return;
    }
    onSubmit({
      icon: icon.trim(),
      name: name.trim(),
      description: description.trim(),
      category,
      configType: configMode,
      config: activeConfig.trim(),
      ownerType,
    });
    onClose();
  };

  const lastEditedAt = initialValues?.updatedAt ?? initialValues?.createdAt;
  const modalTitle = modalMode === 'edit' ? '编辑 MCP 工具' : '接入 MCP 工具';
  const modalSubtitle =
    modalMode === 'edit'
      ? '更新名称与连接配置，保存后会覆盖最近一次版本'
      : '选择 JSON 导入或 URL 直接配置，快速扩展 Agent 能力';

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={560}
      centered
      className="mcp-connect-modal"
      destroyOnClose
      title={null}
    >
      <div className="mcp-connect-shell">
        <div className="mcp-connect-head">
          <div className="mcp-connect-head-icon">
            <ApiOutlined />
          </div>
          <div>
            <h2 className="mcp-connect-title">{modalTitle}</h2>
            <p className="mcp-connect-subtitle">{modalSubtitle}</p>
            {lastEditedAt && (
              <div className="skill-edit-meta-note">最近编辑：{lastEditedAt}</div>
            )}
          </div>
        </div>

        <div className="mcp-connect-mode-tabs">
          <button
            type="button"
            className={`mcp-connect-mode-tab ${configMode === 'json' ? 'mcp-connect-mode-tab-active' : ''}`}
            onClick={() => setConfigMode('json')}
          >
            JSON 导入
          </button>
          <button
            type="button"
            className={`mcp-connect-mode-tab ${configMode === 'url' ? 'mcp-connect-mode-tab-active' : ''}`}
            onClick={() => setConfigMode('url')}
          >
            URL 直接配置
          </button>
        </div>

        <div className="mcp-connect-form">
          <div className="mcp-connect-field">
            <label>名称</label>
            <div className="skill-edit-name-row">
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="例如：内部 CRM 连接器"
              />
              <EmojiPicker value={icon} onChange={setIcon}>
                <button
                  type="button"
                  className="skill-edit-icon-btn"
                  style={{ background: 'rgba(159, 122, 234, 0.12)' }}
                  title="选择图标"
                >
                  {icon || '🔌'}
                </button>
              </EmojiPicker>
            </div>
          </div>
          <div className="mcp-connect-field">
            <label>描述</label>
            <Input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="例如：连接内部 CRM 系统，提供客户资料读取与业务查询能力"
            />
          </div>
          <div className="mcp-connect-field">
            <label>分类</label>
            <Select
              value={category}
              onChange={setCategory}
              options={CATEGORY_OPTIONS}
              className="w-full"
            />
          </div>
          {configMode === 'json' ? (
            <div className="mcp-connect-field">
              <label>JSON</label>
              <Input.TextArea
                value={jsonConfig}
                onChange={(e) => setJsonConfig(e.target.value)}
                placeholder={'{\n  "mcpServers": {\n    "my-server": { "command": "npx", "args": ["-y", "@modelcontextprotocol/server"] }\n  }\n}'}
                rows={5}
                className="font-mono text-xs"
              />
            </div>
          ) : (
            <div className="mcp-connect-field">
              <label>URL</label>
              <Input
                value={serviceUrl}
                onChange={(e) => setServiceUrl(e.target.value)}
                placeholder="https://your-mcp-server.example.com/sse"
              />
            </div>
          )}
        </div>

        <div className="mcp-connect-footer">
          <Button onClick={onClose}>取消</Button>
          <Button
            type="primary"
            className="!h-9 !rounded-lg !px-6"
            onClick={handleOk}
            disabled={isSubmitDisabled}
          >
            {modalMode === 'edit' ? '保存修改' : '确认接入'}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

import { FireOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Modal } from 'antd';
import { McpPlazaTool } from '../../data/mcpPlazaData';
import { formatHeat } from '../../data/skillsData';

type McpDetailTool = Pick<
  McpPlazaTool,
  'id' | 'nameZh' | 'description' | 'provider' | 'heat' | 'plazaCategory'
> & {
  nameEn?: string;
  icon?: string;
  tools?: McpPlazaTool['tools'];
};

interface McpDetailModalProps {
  tool: McpDetailTool | null;
  open: boolean;
  onClose: () => void;
  installed?: boolean;
  onInstall?: () => void;
  onUse?: () => void;
}

export default function McpDetailModal({
  tool,
  open,
  onClose,
  installed = false,
  onInstall,
  onUse,
}: McpDetailModalProps) {
  if (!tool) return null;

  const showAction = installed ? onUse : onInstall;

  const handleAction = () => {
    if (installed) {
      onUse?.();
    } else {
      onInstall?.();
    }
    onClose();
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={780}
      centered
      className="mcp-detail-modal"
      title={null}
      destroyOnClose
    >
      <div className="mcp-detail-shell">
        <div className="skill-detail-hero">
          <div className="skill-detail-hero-icon" style={{ background: 'rgba(159, 122, 234, 0.12)' }}>
            {tool.icon ?? '🔌'}
          </div>
          <div className="skill-detail-hero-text">
            <div className="skill-detail-heading-row">
              <h2 className="skill-detail-title">{tool.nameZh}</h2>
              {showAction ? (
                <Button type="primary" className="skill-detail-primary-btn" onClick={handleAction}>
                  {installed ? '立即使用' : '一键接入'}
                </Button>
              ) : null}
            </div>
            <div className="skill-detail-meta skill-detail-meta-under-desc">
              <div className="skill-detail-meta-inline-item">
                <span className="skill-detail-meta-inline-label">分类</span>
                <span className="skill-detail-meta-inline-value mcp-detail-inline-value">
                  {tool.plazaCategory}
                </span>
              </div>
              <div className="skill-detail-meta-inline-item">
                <span className="skill-detail-meta-inline-label">开发者</span>
                <span className="skill-detail-meta-inline-value inline-flex items-center gap-1">
                  <UserOutlined className="text-xs" />@{tool.provider}
                </span>
              </div>
              <div className="skill-detail-meta-inline-item">
                <span className="skill-detail-meta-inline-label">Tools 数量</span>
                <span className="skill-detail-meta-inline-value">{(tool.tools ?? []).length} 个</span>
              </div>
              <div className="skill-detail-meta-inline-item">
                <span className="skill-detail-meta-inline-label">热度</span>
                <span className="skill-detail-meta-inline-value heat-badge heat-badge-inline">
                  <FireOutlined />
                  {formatHeat(tool.heat)} 次使用
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="skill-detail-section">
          <div className="skill-detail-section-label">介绍</div>
          <div className="skill-detail-section-body">
            <div className="skill-detail-rich-text">
              <p>{tool.description}</p>
            </div>
          </div>
        </div>

        <div className="mcp-detail-tools skill-detail-section">
          <div className="skill-detail-section-label">具体 Tools</div>
          <div className="skill-detail-section-body">
            <div className="mcp-tools-list">
              {(tool.tools ?? []).map((t) => (
                <div key={t.name} className="mcp-tool-item">
                  <div className="mcp-tool-name">{t.name}</div>
                  <div className="mcp-tool-desc">{t.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}

import { Dropdown } from 'antd';
import type { MenuProps } from 'antd';
interface CreateAssetMenuProps {
  onConnectMcp: () => void;
  onCreateSkill: () => void;
}

export default function CreateAssetMenu({ onConnectMcp, onCreateSkill }: CreateAssetMenuProps) {
  const items: MenuProps['items'] = [
    {
      key: 'skill',
      label: '一句话创建Skill',
      onClick: onCreateSkill,
    },
    {
      key: 'mcp',
      label: '接入 MCP 工具',
      onClick: onConnectMcp,
    },
  ];

  return (
    <Dropdown menu={{ items }} trigger={['click']} placement="bottomLeft">
      <button type="button" className="skills-my-assets-btn create-asset-btn">
        <span className="skills-action-btn-content">
          <span className="create-asset-emoji" aria-hidden="true">
            ✨
          </span>
          <span>创造资产</span>
        </span>
      </button>
    </Dropdown>
  );
}

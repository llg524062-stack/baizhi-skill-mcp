import {
  DownOutlined,
  GiftOutlined,
  LogoutOutlined,
  RobotOutlined,
  UnorderedListOutlined,
  UserOutlined,
  WalletOutlined,
} from '@ant-design/icons';
import { message, Popover } from 'antd';
import { useState } from 'react';
import { useApp } from '../../context/AppContext';

interface UserPanelProps {
  user: {
    name: string;
    avatar: string;
    points: number;
    memberLevel: string;
    userType?: string;
  };
}

const MENU_ITEMS = [
  { key: 'workbench', label: '智能体工作台', icon: <RobotOutlined /> },
  { key: 'profile', label: '个人信息', icon: <UserOutlined /> },
  { key: 'points', label: '积分明细', icon: <UnorderedListOutlined /> },
  { key: 'recharge', label: '充值积分', icon: <WalletOutlined /> },
  { key: 'earn', label: '做任务赚积分', icon: <GiftOutlined /> },
  { key: 'logout', label: '退出登录', icon: <LogoutOutlined />, danger: true },
];

export default function UserPanel({ user }: UserPanelProps) {
  const [open, setOpen] = useState(false);
  const { openAgentWorkbench } = useApp();

  const handleMenuClick = (key: string) => {
    setOpen(false);
    switch (key) {
      case 'workbench':
        openAgentWorkbench();
        break;
      case 'profile':
        message.info('个人信息（原型演示）');
        break;
      case 'points':
        message.info('积分明细（原型演示）');
        break;
      case 'recharge':
        message.info('充值积分（原型演示）');
        break;
      case 'earn':
        message.info('做任务赚积分（原型演示）');
        break;
      case 'logout':
        message.success('已退出登录');
        break;
      default:
        break;
    }
  };

  const menuContent = (
    <div className="user-popover-menu w-[160px] py-1">
      {MENU_ITEMS.map((item, index) => (
        <div key={item.key}>
          {index === MENU_ITEMS.length - 1 && (
            <div className="my-1 mx-2 border-t border-[#F0F0F0]" />
          )}
          <button
            type="button"
            className={`user-popover-menu-item w-full flex items-center gap-2 px-3 py-2 text-sm text-left transition-colors ${
              item.danger
                ? 'text-[#F5222D] hover:bg-[#FFF1F0]'
                : 'text-[#262626] hover:bg-[#165DFF]/5'
            }`}
            onClick={() => handleMenuClick(item.key)}
          >
            <span className="text-base opacity-80">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        </div>
      ))}
    </div>
  );

  return (
    <Popover
      content={menuContent}
      trigger="click"
      placement="topLeft"
      open={open}
      onOpenChange={setOpen}
      overlayClassName="user-panel-popover"
      arrow={false}
    >
      <div className="w-full px-3 py-2 rounded-[8px] hover:bg-[#165DFF]/5 cursor-pointer flex items-center justify-start gap-2 truncate">
        <img
          src={user.avatar}
          alt={user.name}
          className="w-6 h-6 flex-shrink-0 rounded-full object-cover"
        />
        <div className="flex flex-col flex-1 min-w-0">
          <span className="text-[14px] font-normal text-[#262626] truncate text-left leading-[24px]">
            {user.name}
          </span>
          <div className="flex flex-row flex-wrap items-center gap-[6px]">
            <span className="inline-flex h-5 items-center rounded px-1.5 text-xs text-white bg-gradient-to-r from-[#3E3125] to-[#211A13]">
              {user.memberLevel}
            </span>
            {user.userType && (
              <span className="inline-flex h-5 shrink-0 items-center justify-center rounded bg-[#165DFF]/10 px-1 text-xs text-[#165DFF]">
                {user.userType}
              </span>
            )}
          </div>
        </div>
        <DownOutlined className="w-4 h-4 flex-shrink-0 text-[#8C8C8C] text-xs" />
      </div>
    </Popover>
  );
}

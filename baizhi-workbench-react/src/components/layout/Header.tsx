import {
  BellOutlined,
  FullscreenOutlined,
  SearchOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { Badge, Dropdown, Tooltip } from 'antd';
import { USER_INFO } from '../../data/mockData';

export default function Header() {
  const menuItems = [
    {
      key: 'logout',
      label: (
        <span className="flex items-center gap-2">
          <SettingOutlined style={{ margin: 5 }} />
          退出系统
        </span>
      ),
    },
  ];

  return (
    <div className="navbar bg-[#fff] shadow-xs shadow-[rgba(0,21,41,0.08)]" data-v-1acdde0d>
      <div className="vertical-header-right flex items-center justify-end h-12 min-w-[280px] pr-4 ml-auto">
        <Tooltip title="搜索">
          <div className="dropdown-badge flex items-center justify-center w-10 h-12 cursor-pointer navbar-bg-hover">
            <SearchOutlined className="text-base text-[#262626]" />
          </div>
        </Tooltip>
        <Tooltip title="全屏">
          <div className="dropdown-badge flex items-center justify-center w-10 h-12 cursor-pointer navbar-bg-hover">
            <FullscreenOutlined className="text-base text-[#262626]" />
          </div>
        </Tooltip>
        <Tooltip title="通知">
          <div className="dropdown-badge flex items-center justify-center w-10 h-12 cursor-pointer navbar-bg-hover">
            <Badge dot offset={[-2, 2]}>
              <BellOutlined className="text-lg text-[#262626]" />
            </Badge>
          </div>
        </Tooltip>
        <Dropdown menu={{ items: menuItems }} trigger={['click']}>
          <span className="el-dropdown-link flex items-center h-12 px-2.5 cursor-pointer navbar-bg-hover gap-2">
            <img
              src={USER_INFO.avatar}
              alt="avatar"
              className="w-[22px] h-[22px] rounded-full object-cover"
            />
            <p className="text-sm text-[rgba(0,0,0,0.85)] m-0">{USER_INFO.name}</p>
          </span>
        </Dropdown>
        <Tooltip title="打开系统配置">
          <span className="set-icon navbar-bg-hover flex items-center justify-center w-10 h-12 cursor-pointer">
            <SettingOutlined className="text-base text-[#262626]" />
          </span>
        </Tooltip>
      </div>
    </div>
  );
}

import { ReactNode } from 'react';
import {
  ApiOutlined,
  AppstoreOutlined,
  CloudUploadOutlined,
  FileTextOutlined,
  RobotOutlined,
  ShareAltOutlined,
} from '@ant-design/icons';
import { AGENT_PLATFORM_MENU } from '../../data/agentPlatformData';
import { USER_INFO } from '../../data/mockData';
import { useApp } from '../../context/AppContext';

const MENU_ICONS: Record<string, ReactNode> = {
  myAgent: <RobotOutlined />,
  shareAgent: <ShareAltOutlined />,
  publish: <CloudUploadOutlined />,
  report: <FileTextOutlined />,
  mcp: <ApiOutlined />,
  model: <AppstoreOutlined />,
};

interface AgentPlatformLayoutProps {
  children: ReactNode;
  activeMenu?: string;
}

export default function AgentPlatformLayout({
  children,
  activeMenu = 'myAgent',
}: AgentPlatformLayoutProps) {
  const { backToMainApp } = useApp();

  return (
    <div className="agent-platform-layout h-[100vh] flex bg-white">
      <aside className="agent-platform-sider flex flex-col shrink-0">
        <div className="flex items-center p-4 h-[64px] border-b border-[#F0F0F0]">
          <img src="/assets/logo.png" alt="百智" className="h-8" />
          <span className="ml-2 text-base font-semibold text-[#262626]">百智智能体平台</span>
        </div>

        <nav className="flex-1 overflow-y-auto py-2 px-2">
          <ul className="flex flex-col gap-0.5">
            {AGENT_PLATFORM_MENU.map((item) => (
              <li key={item.key}>
                <button
                  type="button"
                  className={`agent-platform-menu-item w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    activeMenu === item.key
                      ? 'agent-platform-menu-item-active font-medium'
                      : 'text-[#262626] hover:bg-[#F3F7FF]'
                  }`}
                >
                  <span className="text-base opacity-80">{MENU_ICONS[item.key]}</span>
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="agent-platform-sider-bottom p-4 border-t border-[#F0F0F0]">
          <button
            type="button"
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[#F3F7FF] transition-colors"
            onClick={backToMainApp}
          >
            <img
              src={USER_INFO.avatar}
              alt={USER_INFO.name}
              className="w-8 h-8 rounded-full object-cover"
            />
            <div className="flex flex-col items-start min-w-0">
              <span className="text-sm text-[#262626] truncate">{USER_INFO.name}</span>
              <span className="text-xs text-[#8C8C8C]">返回百智AI工作台</span>
            </div>
          </button>
        </div>
      </aside>

      <main className="agent-platform-content flex-1 min-w-0 overflow-hidden">{children}</main>
    </div>
  );
}

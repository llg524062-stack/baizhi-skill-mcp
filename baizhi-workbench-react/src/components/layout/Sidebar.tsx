import {
  AppstoreOutlined,
  HomeOutlined,
  PlusOutlined,
  ReadOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons';
import { Button } from 'antd';
import TaskList from './TaskList';
import UserPanel from './UserPanel';
import { USER_INFO } from '../../data/mockData';
import { useApp, PageKey } from '../../context/AppContext';

const NAV_ITEMS: { key: PageKey; label: string; icon: React.ReactNode }[] = [
  { key: 'home', label: '首页', icon: <HomeOutlined /> },
  { key: 'knowledge', label: '知识库', icon: <ReadOutlined /> },
  { key: 'skills', label: '技能', icon: <AppstoreOutlined /> },
  { key: 'task', label: '任务', icon: <UnorderedListOutlined /> },
];

export default function Sidebar() {
  const { currentPage, setCurrentPage, activeTask } = useApp();

  return (
    <div className="sidebar-container has-logo select-none" data-v-fdc8997f>
      <div className="sidebar-logo-container" data-v-24764dcd>
        <a
          className="sidebar-logo-link"
          href="/index"
          onClick={(e) => {
            e.preventDefault();
            setCurrentPage('home');
          }}
        >
          <img src="/assets/logo.png" alt="百智AI" />
          <span className="sidebar-title tracking-tight truncate">
            {currentPage === 'task' && activeTask
              ? activeTask.title
              : (
                <>
                  百智<span className="gradient">AI</span>工作台
                </>
              )}
          </span>
        </a>
      </div>

      <div className="flex flex-col h-[calc(100vh-64px)]">
        <div className="px-3 pb-3 pt-1 text-black flex flex-col gap-2 w-full justify-center items-center">
          <Button
            type="primary"
            icon={<PlusOutlined />}
            className="btn-new-task w-full h-10 rounded-xl font-medium"
          >
            新建任务
          </Button>
        </div>

        <div className="px-3 flex flex-col gap-0.5">
          {NAV_ITEMS.map((item) => (
            <div
              key={item.key}
              className={`nav-item flex items-center gap-2.5 px-3 py-2.5 rounded-xl cursor-pointer text-sm ${
                currentPage === item.key ? 'nav-item-active font-medium' : 'text-[#262626]'
              }`}
              onClick={() => setCurrentPage(item.key)}
            >
              <span className="nav-item-icon text-sm">{item.icon}</span>
              <span className="tracking-tight">{item.label}</span>
            </div>
          ))}
        </div>

        <div className="py-2.5 text-[11px] text-[#8C8C8C] ml-4 mt-3 font-medium tracking-wide uppercase">
          任务列表
        </div>

        <div className="flex-1 overflow-hidden pb-16 px-1">
          <TaskList />
        </div>

        <div className="flex flex-col gap-2 py-2 absolute w-full bottom-0 bg-white/90 backdrop-blur-md px-3 border-t border-[#F0F0F0]/80">
          <UserPanel user={USER_INFO} />
        </div>
      </div>
    </div>
  );
}

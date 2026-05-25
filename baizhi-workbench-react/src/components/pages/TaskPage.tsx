import { Empty } from 'antd';
import { useApp } from '../../context/AppContext';
import TaskExecutionPage from '../task/TaskExecutionPage';

export default function TaskPage() {
  const { activeTask } = useApp();

  if (activeTask) {
    return <TaskExecutionPage />;
  }

  return (
    <div className="h-full overflow-y-auto bg-[#F7F7FA] flex items-center justify-center p-8">
      <div className="ai-empty-state max-w-md w-full text-center">
        <Empty description="暂无进行中的任务，请从首页发起新任务" />
      </div>
    </div>
  );
}

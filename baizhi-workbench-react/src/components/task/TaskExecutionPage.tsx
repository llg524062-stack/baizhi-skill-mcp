import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import TaskConversation, { TaskTopBar } from './TaskConversation';
import TaskWorkbenchPanel from './TaskWorkbenchPanel';
import TaskBottomInput from './TaskBottomInput';

export default function TaskExecutionPage() {
  const { activeTask } = useApp();
  const [workbenchOpen, setWorkbenchOpen] = useState(true);

  if (!activeTask) return null;

  const allToolCalls = activeTask.steps.flatMap((s) => s.toolCalls);

  return (
    <div className="task-execution-page h-full flex bg-[#F7F7FA]" data-v-task-page>
      <div
        className="task-main-column flex flex-col min-w-0 transition-all duration-300"
        style={{ width: workbenchOpen ? '60%' : '100%' }}
      >
        <TaskTopBar task={activeTask} />
        <TaskConversation task={activeTask} />
        <TaskBottomInput task={activeTask} onOpenWorkbench={() => setWorkbenchOpen(true)} />
      </div>

      {workbenchOpen && (
        <>
          <div className="task-splitter w-1 bg-black/5 cursor-col-resize shrink-0" />
          <div className="task-workbench-column shrink-0 p-2 pr-2" style={{ width: '40%' }}>
            <TaskWorkbenchPanel
              open={workbenchOpen}
              onClose={() => setWorkbenchOpen(false)}
              toolCalls={allToolCalls}
            />
          </div>
        </>
      )}
    </div>
  );
}

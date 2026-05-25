import { TASK_LIST } from '../../data/mockData';

const STATUS_MAP = {
  running: { label: '进行中', color: '#165DFF', bg: 'rgba(22,93,255,0.1)' },
  waiting: { label: '待接管', color: '#FA8C16', bg: 'rgba(250,140,22,0.1)' },
  completed: { label: '已完成', color: '#0DC15B', bg: 'rgba(13,193,91,0.1)' },
};

export default function TaskList() {
  return (
    <div className="flex flex-col gap-1 px-2 overflow-y-auto no-scrollbar h-full">
      {TASK_LIST.map((task) => {
        const status = STATUS_MAP[task.status];
        return (
          <div
            key={task.id}
            className="task-list-item flex flex-col gap-1 p-2.5 rounded-xl cursor-pointer"
          >
            <div className="flex items-center justify-between text-sm font-medium text-[#262626] gap-1.5">
              <span className="truncate flex-1 tracking-tight">{task.title}</span>
              <span
                className="text-[10px] px-1.5 py-0.5 rounded-md shrink-0 font-medium"
                style={{ color: status.color, background: status.bg }}
              >
                {status.label}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-[#8C8C8C]">
              <span>{task.agentName}</span>
              <span>·</span>
              <span>{task.time}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

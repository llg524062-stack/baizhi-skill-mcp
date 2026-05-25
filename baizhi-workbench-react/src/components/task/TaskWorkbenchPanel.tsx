import { useState } from 'react';
import { CloseOutlined } from '@ant-design/icons';
import { TaskToolCall } from '../../types/task';

const ToolIcon = () => (
  <svg width={16} height={16} viewBox="0 0 16 16" fill="none" className="w-4 h-4">
    <path
      d="M4.66667 7.33333L6 6L4.66667 4.66667M7.33333 8.66667H10M3.33333 2H12.6667C13.403 2 14 2.59695 14 3.33333V12.6667C14 13.403 13.403 14 12.6667 14H3.33333C2.59695 14 2 13.403 2 12.6667V3.33333C2 2.59695 2.59695 2 3.33333 2Z"
      stroke="black"
      strokeWidth={1.33}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export function TaskToolCallChip({ call }: { call: TaskToolCall }) {
  return (
    <div className="flex items-center gap-2 bg-[#FBFBFD] border border-black/5 rounded-lg px-3 py-1.5 w-full hover:border-black/10">
      <span className="text-xs font-medium text-[#7C889A] shrink-0">{call.type}</span>
      <div className="w-px h-4 bg-black/10 shrink-0" />
      <div className="flex items-center gap-1.5 shrink-0">
        <ToolIcon />
        <span className="text-[13px] font-medium text-black/80">{call.action}</span>
      </div>
      <p className="text-xs text-[#7C889A] truncate flex-1 ml-1">{call.detail}</p>
    </div>
  );
}

export default function TaskWorkbenchPanel({
  open,
  onClose,
  toolCalls,
}: {
  open: boolean;
  onClose: () => void;
  toolCalls: TaskToolCall[];
}) {
  const [tab, setTab] = useState<'tools' | 'files' | 'revisions'>('tools');

  if (!open) return null;

  const tabs = [
    { key: 'tools' as const, label: '工具调用' },
    { key: 'files' as const, label: '文件列表' },
    { key: 'revisions' as const, label: '修订文件' },
  ];

  return (
    <div className="task-workbench h-full flex flex-col rounded-2xl bg-[#FBFBFD] border-l border-white/5 shadow-[0_0_16px_0_rgba(0,0,0,0.05)]">
      <div className="p-6 pb-0">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-semibold text-black/80">AI Agent工作台</div>
          <button
            type="button"
            className="w-8 h-8 hover:bg-[#F2F3F5] rounded-lg flex items-center justify-center"
            onClick={onClose}
          >
            <CloseOutlined />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-1 mt-4 px-6 pb-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            className={`text-sm font-medium px-3 py-2 rounded-lg transition-colors ${
              tab === t.key ? 'bg-[#F2F3F5] text-black' : 'text-[#8C8C8C] hover:bg-[#F2F3F5]'
            }`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="p-3 pt-0 flex-1 min-h-0">
        <div className="h-full overflow-hidden rounded-xl border border-black/5 bg-white flex flex-col">
          <div className="flex items-center gap-2 bg-white px-4 py-3 border-b border-black/5">
            <div className="text-sm font-medium text-black/80 truncate">
              执行操作: Agent技能正在调用与执行
            </div>
          </div>
          <div className="p-4 overflow-y-auto flex-1">
            {tab === 'tools' && (
              <div className="flex flex-col gap-2">
                {toolCalls.map((call) => (
                  <TaskToolCallChip key={call.id} call={call} />
                ))}
                <p className="text-xs text-[#8C8C8C] mt-4">
                  多路能力并行调度中，模型与外部工具正在建立连接
                </p>
              </div>
            )}
            {tab === 'files' && (
              <p className="text-sm text-[#8C8C8C] text-center py-8">暂无文件</p>
            )}
            {tab === 'revisions' && (
              <p className="text-sm text-[#8C8C8C] text-center py-8">暂无修订</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

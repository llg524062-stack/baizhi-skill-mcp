import { ArrowUpOutlined, ThunderboltOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import { ActiveTask } from '../../types/task';

interface TaskBottomInputProps {
  task: ActiveTask;
  onOpenWorkbench: () => void;
}

export default function TaskBottomInput({ task, onOpenWorkbench }: TaskBottomInputProps) {
  const hasTags = task.skillTag || task.mcpTag;

  return (
    <div className="task-bottom-input shrink-0 px-6 pb-4 pt-2 bg-[#F7F7FA]">
      <div className="chat-input-box !rounded-2xl">
        <div className="chat-input-body">
          <div className="chat-input-composer">
            {task.skillTag && (
              <span className="input-tag-chip input-tag-skill">
                <ThunderboltOutlined className="input-tag-icon" />
                <span>{task.skillTag.nameZh}</span>
                <span className="skill-tag-chip-en">{task.skillTag.nameEn}</span>
              </span>
            )}
            {task.mcpTag && (
              <span className="input-tag-chip input-tag-mcp">
                <span className="input-tag-mcp-dot">M</span>
                <span>{task.mcpTag.name}</span>
              </span>
            )}
            <textarea
              className={`chat-textarea !min-h-[72px] ${hasTags ? 'chat-textarea-inline' : ''}`}
              placeholder="任务已完成，可随时开启新任务或对你当前任务进行修改"
              rows={3}
              readOnly
              value={task.userMessage}
            />
          </div>
        </div>
        <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#F0F0F0]/80">
          <button
            type="button"
            className="text-xs text-[#165DFF] hover:underline"
            onClick={onOpenWorkbench}
          >
            打开 AI Agent 工作台
          </button>
          <Button
            type="primary"
            shape="circle"
            icon={<ArrowUpOutlined />}
            disabled
            className="bg-[#165DFF]/40 border-none w-9 h-9"
          />
        </div>
      </div>

      <div className="flex flex-col items-center mt-3">
        <div className="flex items-center text-xs text-[#262626]">
          <span className="cursor-pointer hover:text-[#165DFF]">@{task.agentName}</span>
          <span className="ml-1">发布于 {task.createdAt}</span>
        </div>
        <div className="text-[#8C8C8C] text-center text-xs mt-1">
          内容由AI生成，仅供参考，请仔细甄别
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { DownOutlined, ShareAltOutlined, ThunderboltOutlined } from '@ant-design/icons';
import { ActiveTask, TaskStep } from '../../types/task';
import { TaskToolCallChip } from './TaskWorkbenchPanel';

function TaskUserBubble({ task }: { task: ActiveTask }) {
  const hasTags = task.skillTag || task.mcpTag;

  return (
    <div className="flex justify-end mb-6">
      <div className="max-w-[80%] flex flex-col items-end">
        <div className="px-4 py-3 rounded-2xl bg-[#EBF1FF] inline-block w-fit">
          <div className={`task-inline-bubble ${hasTags ? 'task-inline-bubble-with-tags' : ''}`}>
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
            <div className="task-inline-message">
              {task.userMessage}
            </div>
          </div>
        </div>
        <div className="text-xs text-black/50 mt-2 px-1">{task.createdAt}</div>
      </div>
    </div>
  );
}

function AgentStepCard({ step, agentName }: { step: TaskStep; agentName: string }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="flex justify-start mb-6">
      <div className="flex items-start gap-4 w-full">
        <div className="flex flex-col w-full min-w-0">
          <div className="headerBox flex items-center gap-2.5 mb-3">
            <div className="logo rounded-lg overflow-hidden w-8 h-8 bg-[#165DFF]/10 flex items-center justify-center">
              <img src="/assets/logo.png" alt="logo" className="w-6 h-6 rounded-md" />
            </div>
            <div className="text-sm text-black">{agentName}</div>
          </div>

          <div className="bg-white rounded-xl overflow-hidden border border-black/5">
            <div className="relative p-4 space-y-2">
              <div className="stepItem gap-4">
                <button
                  type="button"
                  className="stepItem-title flex items-center gap-2 w-full text-left"
                  onClick={() => setExpanded(!expanded)}
                >
                  <DownOutlined
                    className={`w-4 h-4 text-black/80 transition-transform ${expanded ? 'rotate-0' : '-rotate-90'}`}
                  />
                  <div className="stepItem-title-text text-sm font-medium">{step.title}</div>
                </button>

                {expanded && (
                  <div className="flex gap-2 text-xs mt-4">
                    <div className="lineBox mx-2 flex items-center justify-center">
                      <div className="w-px h-full min-h-[60px] bg-black/5" />
                    </div>
                    <div className="contentBox flex flex-col gap-2 flex-1">
                      {step.messages.map((msg, i) => (
                        <div key={i} className="text-sm text-black/80 whitespace-pre-wrap">
                          {msg}
                        </div>
                      ))}
                      {step.toolCalls.map((call) => (
                        <TaskToolCallChip key={call.id} call={call} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TaskCompletionSummary({ task }: { task: ActiveTask }) {
  return (
    <div className="flex flex-col gap-4 w-full mb-6">
      <div className="text-black text-base leading-7 font-medium">任务完成总结</div>
      <div className="bg-white rounded-2xl p-4 flex flex-col gap-4 border border-black/5">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#165DFF]/10 to-[#9A3CFF]/10 flex items-center justify-center">
            <span className="text-lg">⚡</span>
          </div>
          <div>
            <div className="text-base font-medium">效率提升！</div>
            <div className="text-sm text-[#262626] mt-1">
              AI 正在处理你的任务，Agent 已根据输入内容开始执行。
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-[#F7F7FA] p-3 text-sm text-[#565656]">
          任务已完成，可随时开启新任务或对你当前任务进行修改
        </div>
        <div className="flex items-center justify-between text-sm text-[#8C8C8C]">
          <span>运行时间：{task.runDuration ?? '进行中'}</span>
          <button type="button" className="text-[#165DFF] hover:underline">
            查看回放
          </button>
        </div>
      </div>
    </div>
  );
}

interface TaskConversationProps {
  task: ActiveTask;
}

export default function TaskConversation({ task }: TaskConversationProps) {
  return (
    <div className="flex-1 overflow-y-auto px-6 py-4">
      <TaskUserBubble task={task} />
      {task.steps.map((step) => (
        <AgentStepCard key={step.id} step={step} agentName={task.agentName} />
      ))}
      {task.status === 'running' && (
        <div className="flex items-center gap-2 text-sm text-[#165DFF] mb-4 pl-10">
          <span className="task-running-dot" />
          Agent 正在执行中…
        </div>
      )}
      {task.status === 'completed' && <TaskCompletionSummary task={task} />}
    </div>
  );
}

export function TaskTopBar({ task }: { task: ActiveTask }) {
  return (
    <div className="backdrop-blur-xl w-full px-4 py-3 flex items-center justify-between flex-shrink-0 gap-2 bg-[#F7F7FA] h-16 border-b border-black/5">
      <div className="flex items-center overflow-hidden gap-2 min-w-0 flex-1">
        <div className="text-sm font-bold text-black tracking-tight truncate">{task.title}</div>
        <span className="shrink-0 h-6 px-2 rounded-xl border border-[#165DFF] bg-[#F3F7FF] text-[#165DFF] text-xs flex items-center">
          Agent loop模式
        </span>
        <span className="shrink-0 h-6 px-2 rounded-xl border border-[#165DFF] bg-[#F3F7FF] text-[#165DFF] text-xs flex items-center">
          智能检索
        </span>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          className="hover:bg-white p-2 gap-1 flex items-center rounded-lg cursor-pointer text-sm"
        >
          <ShareAltOutlined />
          分享
        </button>
      </div>
    </div>
  );
}

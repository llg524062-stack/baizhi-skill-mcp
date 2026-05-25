import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  HistoryOutlined,
  MoreOutlined,
  PlusOutlined,
  RobotOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import { Button, Input, Select } from 'antd';
import { useMemo, useState } from 'react';
import AgentPlatformLayout from './AgentPlatformLayout';
import { PLATFORM_AGENTS, PlatformAgent } from '../../data/agentPlatformData';
import { useApp } from '../../context/AppContext';

function ModeTag({ agent }: { agent: PlatformAgent }) {
  const colorMap = {
    multi: 'border-[rgba(122,69,235,0.1)] bg-[rgba(122,69,235,0.1)] text-[#7A45EB]',
    'single-loop': 'border-[rgba(0,68,229,0.1)] bg-[rgba(0,68,229,0.1)] text-[#0044E5]',
    single: 'border-[rgba(0,68,229,0.1)] bg-[rgba(0,68,229,0.1)] text-[#0044E5]',
  };

  return (
    <span
      className={`inline-flex h-6 items-center justify-center rounded-md border px-2 text-xs ${colorMap[agent.modeTag]}`}
    >
      {agent.modeLabel}
    </span>
  );
}

function AgentCard({
  agent,
  onClick,
}: {
  agent: PlatformAgent;
  onClick: () => void;
}) {
  return (
    <div
      className="agent-card relative flex cursor-pointer flex-col gap-4 rounded-2xl border border-[#F0F0F0] bg-white px-4 py-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0px_4px_16px_0px_rgba(0,0,0,0.08)]"
      onClick={onClick}
    >
      <div
        className={`absolute right-0 top-0 rounded-bl-2xl rounded-tr-2xl px-4 py-0.5 text-xs leading-[18px] ${
          agent.publishStatusTone === 'green'
            ? 'bg-[#F6FFED] font-medium text-[#52C41A]'
            : 'bg-[#F0F0F0] text-[#595959]'
        }`}
      >
        {agent.publishStatus}
      </div>

      <div>
        <div className="flex flex-row items-center gap-2">
          <div className="h-12 w-12 overflow-hidden rounded-lg bg-[#D0DFFF] shrink-0">
            <img src={agent.avatarUrl} alt={agent.name} className="h-full w-full object-cover" />
          </div>
          <div className="flex-1 flex flex-col gap-0.5 truncate">
            <div className="truncate text-base font-medium leading-6 text-[#262626]">
              {agent.name}
            </div>
            <span className="text-xs leading-5 text-[#8C8C8C]">{agent.category}</span>
          </div>
          {agent.publishStatusTone === 'green' && (
            <CheckCircleOutlined className="text-[#52C41A] ml-[-2px]" />
          )}
        </div>
        <div className="mt-2 text-sm leading-[22px] min-h-[44px] text-[#8C8C8C] line-clamp-2">
          {agent.description}
        </div>
      </div>

      <div>
        <div className="mt-2 flex flex-row items-center gap-2 flex-wrap">
          <ModeTag agent={agent} />
          <div className="flex h-6 items-center gap-2 rounded px-2 py-0.5 bg-[#F3F7FF]">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#00D58A]" />
            <span className="text-xs leading-[18px] text-[#262626]">
              访问网络环境：{agent.networkEnv}
            </span>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between gap-8">
          <div className="flex items-center gap-1 min-w-0">
            <RobotOutlined className="text-[#165DFF] shrink-0" />
            <div className="text-xs leading-[18px] text-[#8C8C8C] truncate">
              <span className="hover:text-[#165DFF] cursor-pointer">{agent.editor}</span> 最近编辑{' '}
              {agent.lastEdited}
            </div>
          </div>
          <div className="flex items-center shrink-0">
            <button
              type="button"
              className="flex h-6 w-6 items-center justify-center rounded hover:bg-[#FAFAFA]"
              onClick={(e) => e.stopPropagation()}
            >
              <HistoryOutlined className="text-[#8C8C8C]" />
            </button>
            <button
              type="button"
              className="flex h-6 w-6 items-center justify-center rounded hover:bg-[#FAFAFA]"
              onClick={(e) => e.stopPropagation()}
            >
              <MoreOutlined className="text-[#8C8C8C]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AgentWorkbenchPage() {
  const { openAgentCanvas } = useApp();
  const [keyword, setKeyword] = useState('');
  const [status, setStatus] = useState('all');

  const filteredAgents = useMemo(() => {
    return PLATFORM_AGENTS.filter((agent) => {
      const matchKeyword =
        !keyword ||
        agent.name.includes(keyword) ||
        agent.category.includes(keyword) ||
        agent.description.includes(keyword);
      const matchStatus =
        status === 'all' ||
        (status === 'published' && agent.publishStatusTone === 'green') ||
        (status === 'draft' && agent.publishStatusTone === 'gray');
      return matchKeyword && matchStatus;
    });
  }, [keyword, status]);

  return (
    <AgentPlatformLayout activeMenu="myAgent">
      <div className="agent-workbench-page h-full overflow-y-auto bg-[#FAFAFA]">
        <div className="px-6 pt-6 pb-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <h1 className="text-xl font-semibold text-[#262626]">我的智能体</h1>
            <Button type="primary" icon={<PlusOutlined />} className="!h-8 !rounded-lg">
              新建智能体
            </Button>
          </div>

          <div className="mt-4 flex items-center gap-3 flex-wrap">
            <Select
              value={status}
              onChange={setStatus}
              className="agent-workbench-select !w-[150px]"
              options={[
                { value: 'all', label: '全部状态' },
                { value: 'published', label: '已发布' },
                { value: 'draft', label: '草稿' },
              ]}
            />
            <Input
              prefix={<SearchOutlined className="text-[#8C8C8C]" />}
              placeholder="搜索智能体名称/描述"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="agent-workbench-search !w-[220px] !h-8 !rounded-lg"
              allowClear
            />
          </div>
        </div>

        <div className="px-6 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[15px]">
            <div className="group relative flex cursor-pointer flex-col rounded-2xl border border-[#D0DFFF] bg-[#F3F7FF] p-6 transition-all duration-300 hover:border-[#D0DFFF] hover:bg-[#165DFF]">
              <RobotOutlined className="text-4xl text-[#165DFF] group-hover:text-white transition-colors" />
              <div className="mt-3 text-lg font-medium group-hover:text-white">新建智能体</div>
              <div className="mt-1 text-[#595959] group-hover:text-white text-sm">
                快去创建你的第一个项目吧
              </div>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                className="mt-6 group-hover:!bg-white group-hover:!text-[#165DFF] !rounded-lg !h-9"
              >
                立即创建
              </Button>
            </div>

            {filteredAgents.map((agent) => (
              <AgentCard
                key={agent.id}
                agent={agent}
                onClick={() => {
                  if (agent.id === 'agent-sales-insight') {
                    openAgentCanvas(agent.id);
                  }
                }}
              />
            ))}
          </div>

          {filteredAgents.length === 0 && (
            <div className="text-center py-16 text-[#8C8C8C]">
              <ClockCircleOutlined className="text-2xl mb-2" />
              <div>暂无匹配的智能体</div>
            </div>
          )}
        </div>
      </div>
    </AgentPlatformLayout>
  );
}

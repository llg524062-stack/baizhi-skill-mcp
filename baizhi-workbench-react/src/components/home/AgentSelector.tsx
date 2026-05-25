import { DownOutlined, RobotOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { AGENT_CATEGORIES } from '../../data/mockData';
import AgentCard from './AgentCard';

export default function AgentSelector() {
  const [activeTab, setActiveTab] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const currentCategory = AGENT_CATEGORIES[activeTab];
  const agents = currentCategory?.agents ?? [];
  const displayAgents = expanded ? agents : agents.slice(0, 6);

  return (
    <div>
      <div className="flex items-center justify-between relative">
        <div className="flex-1 min-w-0 flex flex-col">
          <div className="h-6 flex items-center gap-1 text-sm text-[#262626] leading-6 mt-4 mb-2.5 font-medium">
            <RobotOutlined className="w-6 h-6" />
            智能体选择
          </div>
          <div className="flex items-center mb-2 gap-1">
            <div className="relative overflow-x-auto no-scrollbar flex-1 min-w-0">
              <div className="flex gap-1">
                {AGENT_CATEGORIES.map((cat, index) => (
                  <button
                    key={cat.name}
                    type="button"
                    className={`shrink-0 px-3 py-1 text-sm rounded-lg transition-colors ${
                      activeTab === index
                        ? 'bg-[#165DFF]/10 text-[#165DFF] font-medium'
                        : 'text-[#8C8C8C] hover:text-[#262626] hover:bg-[#F2F3F5]'
                    }`}
                    onClick={() => {
                      setActiveTab(index);
                      setExpanded(false);
                    }}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
            {agents.length > 6 && (
              <div
                className="flex shrink-0 items-center gap-1 cursor-pointer text-[#8C8C8C] text-xs hover:text-[#262626] pb-0.5"
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? '收起' : '展开'}
                <DownOutlined
                  className={`w-4 h-4 transition-transform duration-200 ${
                    expanded ? 'rotate-180' : ''
                  }`}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mt-3">
        {displayAgents.map((agent) => (
          <AgentCard key={agent.agentToken} agent={agent} />
        ))}
      </div>
    </div>
  );
}

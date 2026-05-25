import { AgentItem } from '../../data/mockData';

interface AgentCardProps {
  agent: AgentItem;
}

function AgentBadge({ agent }: { agent: AgentItem }) {
  if (agent.businessType === 'AI_PPT') {
    return (
      <div className="h-4 px-1.5 rounded-tl-lg rounded-br-lg border border-[#FA5316]/5 text-[10px] font-medium flex items-center gap-1 mb-2 bg-[linear-gradient(to_right,#FFF3EF_0%,#FFF5EA_100%)]">
        <span className="w-2 h-2 rounded-full bg-[#FA5316]" />
        AI PPT
      </div>
    );
  }
  if (agent.mode === 'multi') {
    return (
      <div className="h-4 px-1.5 rounded-tl-lg rounded-br-lg border border-[#165DFF]/5 text-[10px] font-medium flex items-center gap-1 mb-2 bg-[linear-gradient(to_right,#FAEFFF_0%,#FFECED_50%,#FFEEF9_100%)]">
        <span className="w-2 h-2 rounded-full bg-[#6F16FF]" />
        Multi Agent
      </div>
    );
  }
  return (
    <div className="h-4 px-1.5 rounded-tl-lg rounded-br-lg border border-[#165DFF]/5 text-[10px] font-medium flex items-center gap-1 mb-2 bg-[linear-gradient(to_right,#FAF3FF_0%,#F6F1FF_50%,#F9F6FF_100%)]">
      <span className="w-2 h-2 rounded-full bg-[#165DFF]" />
      Single Agent
    </div>
  );
}

export default function AgentCard({ agent }: AgentCardProps) {
  const isPpt = agent.businessType === 'AI_PPT';

  return (
    <div
      className={`group flex relative gap-2 px-2 cursor-pointer border rounded-2xl bg-white/85 backdrop-blur-sm border-black/5 hover:border-[#165DFF]/15 transition-all duration-300 hover:shadow-[0_8px_24px_rgba(22,93,255,0.08)] hover:-translate-y-0.5 ${
        isPpt
          ? 'items-start from-[#FFF7F2] to-[#FFF9F2] hover:bg-gradient-to-r hover:!border-[#FA5316]/10'
          : agent.mode === 'multi'
            ? 'items-center from-[#FAF3FF] to-[#F6F1FF] hover:bg-gradient-to-r hover:border-[#6F16FF]/10'
            : 'items-center from-[#EFF7FF] to-[#F2EEFF] hover:bg-gradient-to-r hover:border-[#165DFF]/10'
      }`}
      data-track-id="Home_PPT_Agent_Card"
    >
      <div className="flex-1 min-w-0 py-2">
        <AgentBadge agent={agent} />
        <div className="flex flex-col min-w-0">
          <div
            className="flex-1 font-medium text-base text-black leading-7 line-clamp-1 break-all"
            title={agent.name}
          >
            {agent.name}
          </div>
          <div
            className="flex-1 text-xs text-[#8C8C8C] mt-2 line-clamp-2 break-all"
            title={agent.description}
          >
            {agent.description}
          </div>
        </div>
      </div>
      <img
        src={agent.avatarUrl}
        alt="头像"
        className="w-14 h-14 rounded-lg self-end object-cover shrink-0"
      />
    </div>
  );
}

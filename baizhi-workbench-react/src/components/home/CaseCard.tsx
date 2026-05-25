import { CaretRightOutlined, PlayCircleOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { CaseItem } from '../../data/mockData';

interface CaseCardProps {
  data: CaseItem;
  index: number;
}

export default function CaseCard({ data }: CaseCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative rounded-2xl border border-black/5 hover:border-[#165DFF]/15 cursor-pointer transition-all duration-300 overflow-hidden h-[134px] hover:shadow-[0_8px_24px_rgba(22,93,255,0.08)] hover:-translate-y-0.5"
      data-track-id="Home_Case"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="absolute inset-0 z-0"
        style={{
          background: `linear-gradient(180deg, rgba(${data.colorRgb}, 0.32) 0%, #fff 25%)`,
        }}
      />
      <div className="relative z-10 h-full flex justify-between p-4">
        <div className="flex flex-col flex-1 min-w-0 pr-2">
          <div
            className="h-5 w-fit rounded-tl-md rounded-br-md px-1.5 text-xs leading-5 text-black truncate"
            style={{ background: `rgb(${data.colorRgb})` }}
          >
            {data.label}
          </div>
          <div className="mt-2 flex flex-col gap-1 min-w-0">
            <div
              className="text-sm font-medium text-[#262626] leading-6 truncate"
              title={data.title}
            >
              {data.title}
            </div>
            <div
              className="text-xs text-[#8C8C8C] leading-[18px] line-clamp-2 break-all"
              title={data.description}
            >
              {data.description}
            </div>
          </div>
        </div>
        <div className="flex items-end shrink-0">
          {data.isAiPpt ? (
            <div className="w-16 h-10 bg-[#F0F0F0] rounded flex items-center justify-center">
              <span className="text-[10px] text-[#8C8C8C]">PPT</span>
            </div>
          ) : (
            <img
              src="/assets/mask-group.png"
              alt=""
              className="w-16 h-16 object-contain opacity-80"
            />
          )}
        </div>
      </div>
      {hovered && (
        <div className="absolute left-0 bottom-0 w-full h-10 p-4 bg-white shadow-[0_-20px_40px_rgba(255,255,255,0.9)] flex items-end z-20">
          <div
            className="w-full flex items-center justify-center gap-1 border border-[#E5E6EB] rounded-lg p-1 bg-white"
            data-track-id="Home_Case_Replay"
          >
            <PlayCircleOutlined className="w-3 h-3" />
            <span className="text-sm text-black leading-6">查看回放</span>
          </div>
        </div>
      )}
    </div>
  );
}

interface CaseSectionProps {
  cases: CaseItem[];
}

export function CaseSection({ cases }: CaseSectionProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        <div className="h-6 flex items-center gap-1 text-sm text-[#262626] leading-6 mt-4 mb-2.5 font-medium">
          <CaretRightOutlined className="w-6 h-6" />
          优秀案例
        </div>
        {cases.length >= 6 && (
          <div className="h-6 leading-6 mt-4 mb-2.5 text-[#8c8c8c] text-xs flex gap-1 items-center cursor-pointer hover:text-[#262626]">
            更多案例
            <CaretRightOutlined className="w-4 h-4 -rotate-90" />
          </div>
        )}
      </div>
      <div className="mt-2 w-full gap-2.5 grid grid-cols-3">
        {cases.map((item, index) => (
          <CaseCard key={item.id} data={item} index={index} />
        ))}
      </div>
    </div>
  );
}

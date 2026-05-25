import { ArrowRightOutlined } from '@ant-design/icons';
import { RECOMMENDED_QUERIES } from '../../data/mockData';

interface RecommendedQueriesProps {
  onSelect: (content: string) => void;
}

export default function RecommendedQueries({ onSelect }: RecommendedQueriesProps) {
  return (
    <div className="mt-4 flex flex-wrap gap-2 select-none">
      {RECOMMENDED_QUERIES.map((item) => (
        <div
          key={item.id}
          className="query-chip group flex items-center justify-between gap-2 text-[#262626] text-sm leading-6 rounded-3xl px-4 py-2 cursor-pointer"
          data-track-id="Home_Recommend_Query_Enterprise"
          onClick={() => onSelect(item.content)}
        >
          <svg
            className="w-4 h-4 text-[#165DFF]/40 group-hover:text-[#165DFF] transition-colors shrink-0"
            viewBox="0 0 16 16"
            fill="currentColor"
          >
            <path d="M8 1a7 7 0 100 14A7 7 0 008 1zm0 12.5a5.5 5.5 0 110-11 5.5 5.5 0 010 11z" />
          </svg>
          <div className="text-sm tracking-tight">{item.content}</div>
          <ArrowRightOutlined className="w-3 h-3 text-[#BFBFBF] group-hover:text-[#165DFF] transition-colors shrink-0" />
        </div>
      ))}
    </div>
  );
}

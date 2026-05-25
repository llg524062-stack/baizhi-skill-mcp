import { CloseOutlined } from '@ant-design/icons';
import { useEffect, useRef, useState } from 'react';
import { ACTIVITY_BANNER_TEXT } from '../../data/mockData';

export default function ActivityBanner() {
  const [visible, setVisible] = useState(true);
  const [marquee, setMarquee] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const check = () => {
      if (wrapRef.current && innerRef.current) {
        setMarquee(innerRef.current.scrollWidth > wrapRef.current.clientWidth);
      }
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="flex items-center h-8 rounded-[32px] border border-[#F0F0F0] bg-white mb-4 box-border pl-1 pr-2 max-w-[528px] w-fit min-w-0 cursor-pointer"
      data-v-870bdf02
    >
      <div className="flex items-center justify-center h-6 px-2 rounded-2xl text-white text-xs font-medium bg-gradient-to-r from-[#165DFF] to-[#4D21FF] mr-4 shrink-0">
        NEW
      </div>
      <div
        ref={wrapRef}
        className="activity-banner-text-wrap flex-1 min-w-0 overflow-hidden mr-2"
      >
        <div
          ref={innerRef}
          className={`activity-banner-text-inner text-[#262626] text-sm whitespace-nowrap ${
            marquee ? 'activity-banner-text-inner--marquee' : ''
          }`}
        >
          <span>{ACTIVITY_BANNER_TEXT}</span>
          {marquee && <span>{ACTIVITY_BANNER_TEXT}</span>}
        </div>
      </div>
      <div
        className="flex items-center justify-center p-0.5 hover:bg-gray-100 rounded-full transition-colors shrink-0"
        onClick={(e) => {
          e.stopPropagation();
          setVisible(false);
        }}
      >
        <CloseOutlined className="text-xs text-[#8C8C8C]" />
      </div>
    </div>
  );
}

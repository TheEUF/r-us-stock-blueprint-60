'use client';
import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import InstitutionCard from './InstitutionCard';
import institutions from '../data/institutions';
import InstitutionHoldings from './InstitutionHoldings';

export default function InstitutionSelector() {
  const [selectedId, setSelectedId] = useState('gates');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300; // 每次捲動的距離
      const newScrollLeft = scrollContainerRef.current.scrollLeft + (direction === 'right' ? scrollAmount : -scrollAmount);
      
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="w-full space-y-6">
      {/* 橫向滑動卡片列表區域 - 使用 Grid minmax(0, 1fr) 解決溢出問題 */}
      <div className="relative group grid grid-cols-[minmax(0,1fr)]">
        {/* 左側漸層與按鈕 */}
        <div className="absolute left-0 top-0 bottom-4 w-16 bg-gradient-to-r from-white via-white/80 to-transparent z-10 flex items-center justify-start pl-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none group-hover:pointer-events-auto">
          <button
            onClick={() => scroll('left')}
            className="p-2 rounded-full bg-white/90 shadow-lg border border-gray-200 hover:bg-gray-50 text-gray-700 transition-all hover:scale-110 active:scale-95"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        </div>

        {/* 右側漸層與按鈕 */}
        <div className="absolute right-0 top-0 bottom-4 w-16 bg-gradient-to-l from-white via-white/80 to-transparent z-10 flex items-center justify-end pr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none group-hover:pointer-events-auto">
          <button
            onClick={() => scroll('right')}
            className="p-2 rounded-full bg-white/90 shadow-lg border border-gray-200 hover:bg-gray-50 text-gray-700 transition-all hover:scale-110 active:scale-95"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* 捲動容器 */}
        <div 
          ref={scrollContainerRef}
          className="w-full overflow-x-auto pb-4 scrollbar-hide scroll-smooth"
        >
          <div className="flex gap-4 px-4 min-w-max">
            {institutions.map((inst) => (
              <div key={inst.id} className="flex-shrink-0">
                <InstitutionCard
                  name={inst.name}
                  nameEn={inst.nameEn}
                  org={inst.org}
                  avatar={inst.avatar}
                  tag={inst.tag}
                  tagColor={inst.tagColor}
                  selected={selectedId === inst.id}
                  onClick={() => setSelectedId(inst.id)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 持股清單 */}
      <div className="px-4">
        <InstitutionHoldings institutionId={selectedId} />
      </div>
    </div>
  );
}

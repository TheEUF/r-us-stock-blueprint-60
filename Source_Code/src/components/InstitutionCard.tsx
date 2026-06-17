import clsx from "clsx";
import { Star } from "lucide-react";

interface Props {
  name: string;        // 中文名稱
  nameEn: string;      // 英文名稱
  org: string;         // 機構名稱
  avatar: string;      // 頭像圖片 (相對路徑，如 /avatars/xxx.png)
  tag: string;         // 投資風格標籤
  tagColor: string;    // 標籤顏色（Tailwind 類名）
  selected?: boolean;  // 選中狀態
  onClick: () => void; // 點擊事件
}

export default function InstitutionCard({
  name,
  nameEn,
  org,
  avatar,
  tag,
  tagColor,
  selected = false,
  onClick,
}: Props) {
  return (
    <div
      className={clsx(
        // 卡牌基礎樣式 - 更窄的長方形
        "relative w-[180px] h-[280px] rounded-2xl overflow-hidden",
        "cursor-pointer transition-all duration-300",
        "group",
        // 選中狀態
        selected 
          ? "scale-105 shadow-2xl shadow-blue-500/50" 
          : "hover:scale-105 hover:shadow-2xl hover:shadow-amber-500/30"
      )}
      onClick={onClick}
    >
      {/* 卡片背景 - 統一底色 */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-400 via-orange-400 to-yellow-500" />
      
      {/* 閃光效果 */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* 內容容器 */}
      <div className="relative h-full flex flex-col p-4">
        {/* 星級評價 - 左上角 */}
        <div className="flex gap-0.5 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              className="w-4 h-4 fill-yellow-300 text-yellow-400 drop-shadow-[0_2px_2px_rgba(0,0,0,0.3)]" 
            />
          ))}
        </div>

        {/* 投資風格標籤 - 右上角 */}
        <div className="absolute top-4 right-4">
          <div className="bg-black/80 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full border-2 border-white/50 shadow-lg">
            {tag}
          </div>
        </div>

        {/* 圖片區域 - 加入黃色邊框 */}
        <div className="relative flex-1 my-2 rounded-xl overflow-hidden border-4 border-yellow-400 shadow-lg bg-white">
          <img 
            src={`${import.meta.env.BASE_URL}${avatar.startsWith('/') ? avatar.slice(1) : avatar}`} 
            alt={name} 
            className="w-full h-full object-contain" 
          />
          {/* 圖片底部漸層遮罩 - 用於顯示英文名稱 */}
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          
          {/* 英文名稱疊加在圖片上 */}
          <div className="absolute bottom-2 left-0 right-0 text-center">
            <div className="text-sm font-black text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              {nameEn}
            </div>
          </div>
        </div>

        {/* 底部資訊區域 */}
        <div className="bg-white/95 backdrop-blur-sm rounded-xl p-2 shadow-lg border-2 border-white/80">
          {/* 中文名稱 */}
          <div className="text-sm font-bold text-gray-700 truncate text-center">
            {name}
          </div>
          
          {/* 機構名稱 - 中文翻譯 */}
          <div className="text-xs text-gray-600 truncate text-center mt-1 font-medium">
            {org === 'Gates Foundation' && '蓋茲基金會'}
            {org === 'Berkshire Hathaway' && '波克夏海瑟威'}
            {org === 'ARK Invest' && '方舟投資'}
            {org === 'Bridgewater' && '橋水基金'}
            {org === 'Scion Asset Management' && '西恩資產管理'}
            {org === 'JP Morgan AM' && '摩根大通資產管理'}
            {org === 'Fidelity' && '富達投資'}
            {org === 'Oaktree' && '橡樹資本'}
            {org === 'Vanguard' && '先鋒集團'}
            {org === 'State Street' && '道富集團'}
            {org === 'Invesco' && '景順投資'}
          </div>
        </div>
      </div>

      {/* 選中標記 - 右上角打勾 */}
      {selected && (
        <div className="absolute top-2 right-2 w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center border-3 border-white shadow-2xl animate-pulse z-10">
          <svg className="w-6 h-6 text-white font-bold" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
      )}

      {/* 卡片邊框光效 */}
      <div className={clsx(
        "absolute inset-0 rounded-2xl pointer-events-none",
        selected
          ? "ring-4 ring-blue-400 ring-opacity-80"
          : "ring-2 ring-white/50"
      )} />
    </div>
  );
}

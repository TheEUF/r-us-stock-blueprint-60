import { StockDetailPage } from '@/components/StockDetailPage';
import { useParams } from 'react-router-dom';

const StockDetail = () => {
  const { symbol } = useParams();

  return (
    <div className="overflow-y-auto custom-scrollbar h-screen w-full">
      <StockDetailPage symbol={symbol} />
    </div>
  );
};

export default StockDetail;
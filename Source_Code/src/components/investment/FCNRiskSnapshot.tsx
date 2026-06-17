import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle } from 'lucide-react';

interface FCNRiskSnapshotProps {
  formData: {
    strike?: string;
    koLevel?: string;
    kiLevel?: string;
    underlyings?: Array<{ ticker: string }>;
  };
}

export const FCNRiskSnapshot = ({ formData }: FCNRiskSnapshotProps) => {
  const strike = parseFloat(formData.strike || '0');
  const koLevel = parseFloat(formData.koLevel || '0');
  const kiLevel = parseFloat(formData.kiLevel || '0');
  const cushion = strike - kiLevel;

  const hasNoKO = koLevel >= 999;
  const isWorstOf = (formData.underlyings?.filter(u => u.ticker).length || 0) > 1;

  return (
    <Card className="p-6 space-y-4 bg-card border-border">
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-2">風險摘要</h3>
      </div>

      <div className="space-y-4">
        {/* Structure Levels */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Strike Level</span>
            <span className="font-mono font-medium text-foreground">
              {strike > 0 ? `${strike}%` : '-'}
            </span>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">KO Level</span>
            <span className="font-mono font-medium text-foreground">
              {koLevel > 0 ? `${koLevel}%` : '-'}
            </span>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">KI Level</span>
            <span className="font-mono font-medium text-loss">
              {kiLevel > 0 ? `${kiLevel}%` : '-'}
            </span>
          </div>
        </div>

        {/* Cushion */}
        {strike > 0 && kiLevel > 0 && (
          <div className="p-3 rounded-lg bg-muted/50 border border-border">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">結構緩衝 (Cushion)</span>
              <span className={`text-lg font-bold font-mono ${
                cushion >= 20 ? 'text-profit' : cushion >= 10 ? 'text-warning' : 'text-loss'
              }`}>
                {cushion.toFixed(1)}%
              </span>
            </div>
            {cushion < 15 && (
              <div className="flex items-center gap-2 mt-2 text-xs text-warning">
                <AlertTriangle className="h-3 w-3" />
                <span>緩衝空間較小，風險較高</span>
              </div>
            )}
          </div>
        )}

        {/* Structure Features */}
        <div className="flex flex-wrap gap-2">
          {hasNoKO && (
            <Badge variant="secondary" className="text-xs">
              無 KO 結構
            </Badge>
          )}
          {isWorstOf && (
            <Badge variant="secondary" className="text-xs">
              Worst-of 結構
            </Badge>
          )}
        </div>

        {/* Visual Bar */}
        {strike > 0 && kiLevel > 0 && (
          <div className="space-y-2 pt-2">
            <div className="text-xs text-muted-foreground">結構視覺化</div>
            <div className="relative h-3 bg-muted rounded-full overflow-hidden">
              <div 
                className="absolute left-0 h-full bg-loss/30"
                style={{ width: `${kiLevel}%` }}
              />
              <div 
                className="absolute h-full bg-profit/30"
                style={{ left: `${strike}%`, width: `${100 - strike}%` }}
              />
              <div 
                className="absolute top-0 w-0.5 h-full bg-foreground"
                style={{ left: `${strike}%` }}
              />
              <div 
                className="absolute top-0 w-0.5 h-full bg-loss"
                style={{ left: `${kiLevel}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-muted-foreground">
              <span>0%</span>
              <span>KI: {kiLevel}%</span>
              <span>Strike: {strike}%</span>
              <span>100%</span>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};

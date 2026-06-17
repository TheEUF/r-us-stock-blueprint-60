import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface StockInstitutionalContentProps {
  symbol?: string;
}

// Mock data for institutional holdings
const mockInstitutionalHoldings = [
  {
    id: "1",
    institutionName: "Vanguard Group Inc",
    holdingsChange: 2.34,
    stockRatio: 8.7,
    investmentRatio: 1.2
  },
  {
    id: "2", 
    institutionName: "BlackRock Inc",
    holdingsChange: 1.89,
    stockRatio: 6.5,
    investmentRatio: 0.9
  },
  {
    id: "3",
    institutionName: "Berkshire Hathaway Inc",
    holdingsChange: -0.45,
    stockRatio: 5.8,
    investmentRatio: 15.6
  },
  {
    id: "4",
    institutionName: "State Street Corp",
    holdingsChange: 0.78,
    stockRatio: 4.2,
    investmentRatio: 0.8
  },
  {
    id: "5",
    institutionName: "Fidelity Management & Research",
    holdingsChange: -1.23,
    stockRatio: 3.9,
    investmentRatio: 2.1
  },
  {
    id: "6",
    institutionName: "T. Rowe Price Associates",
    holdingsChange: 1.56,
    stockRatio: 2.8,
    investmentRatio: 1.8
  },
  {
    id: "7",
    institutionName: "Capital Research Global Investors",
    holdingsChange: 0.0,
    stockRatio: 2.5,
    investmentRatio: 1.4
  },
  {
    id: "8",
    institutionName: "JPMorgan Chase & Co",
    holdingsChange: 0.89,
    stockRatio: 2.1,
    investmentRatio: 0.6
  },
  {
    id: "9",
    institutionName: "Geode Capital Management",
    holdingsChange: -0.67,
    stockRatio: 1.9,
    investmentRatio: 1.1
  },
  {
    id: "10",
    institutionName: "Northern Trust Corp",
    holdingsChange: 0.34,
    stockRatio: 1.6,
    investmentRatio: 0.5
  }
];

export const StockInstitutionalContent: React.FC<StockInstitutionalContentProps> = ({ symbol = "AAPL" }) => {

  const getChangeIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="h-3 w-3 text-success" />;
    if (change < 0) return <TrendingDown className="h-3 w-3 text-destructive" />;
    return <Minus className="h-3 w-3 text-muted-foreground" />;
  };

  const getChangeColor = (change: number) => {
    if (change > 0) return "text-success";
    if (change < 0) return "text-destructive";
    return "text-muted-foreground";
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>{symbol} 機構持股</CardTitle>
          <p className="text-sm text-muted-foreground">
            主要機構投資者持股情況與變動
          </p>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="w-[250px]">機構名稱</TableHead>
                <TableHead className="text-right">持股增減 (%)</TableHead>
                <TableHead className="text-right">佔個股比例 (%)</TableHead>
                <TableHead className="text-right">佔投資比例 (%)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockInstitutionalHoldings.map((holding) => (
                <TableRow key={holding.id} className="cursor-pointer hover:bg-muted/50">
                  <TableCell>
                    <div className="font-medium text-foreground">
                      {holding.institutionName}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      {getChangeIcon(holding.holdingsChange)}
                      <span className={getChangeColor(holding.holdingsChange)}>
                        {holding.holdingsChange > 0 ? '+' : ''}
                        {holding.holdingsChange.toFixed(2)}%
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant="outline" className="border-primary text-primary">
                      {holding.stockRatio.toFixed(1)}%
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <span className="font-medium">
                      {holding.investmentRatio.toFixed(1)}%
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default StockInstitutionalContent;
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { PatientCensusProps } from '@/types/schema';
import { formatPercentage } from '@/utils/formatters';

export function PatientCensusCard({ current, currentTrend, forecast, forecastError }: PatientCensusProps) {
  return (
    <Card className="bg-(--color-bg-card-1) border-2 border-(--color-border-card) rounded-[22px]">
      <CardHeader>
        <CardTitle className="heading-lg">Patient Census</CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex gap-3">
          {/* Current */}
          <div className="flex-1 bg-(--color-bg-metric) rounded-[4px] p-4">
            <div className="metric-xl">{current}</div>
            <div className="label-md mt-1">Now</div>
            
            <div className="flex items-center gap-2 mt-2">
              <img src="/icons/trend-down.png" alt="Trend" className="w-[15px] h-[15px]" />
              <span className="trend-negative">{formatPercentage(currentTrend)}</span>
            </div>
          </div>
          
          {/* Forecast */}
          <div className="flex-1 bg-(--color-bg-metric-alt) rounded-[2px] p-4">
            <div className="metric-lg">{forecast}</div>
            <div className="label-md mt-1">Forecast</div>
          </div>
        </div>
        
        {/* Forecast Error */}
        <div className="bg-(--color-bg-card-1) rounded-[6px] p-4 flex justify-between items-center">
          <div className="trend-positive">
            <span className="text-[14.8px] text-[#36497f]">+</span>
            {forecastError}% vs last wk
          </div>
          <div className="label-sm">Forecast error</div>
        </div>
      </CardContent>
    </Card>
  );
}
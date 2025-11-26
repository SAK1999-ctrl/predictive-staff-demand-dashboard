import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Line, LineChart, CartesianGrid, XAxis, YAxis, Legend } from 'recharts';
import type { PredictiveDemandProps } from '@/types/schema';

const chartConfig = {
  staffing: {
    label: 'Staffing',
    color: 'var(--color-chart-staffing)',
  },
  forecast: {
    label: 'Forecast',
    color: 'var(--color-chart-forecast)',
  },
};

export function PredictiveDemandCard({ period, data }: PredictiveDemandProps) {
  return (
    <Card className="bg-(--color-bg-card-5) border border-(--color-border-light) rounded-[16px]">
      <CardHeader>
        <CardTitle className="heading-lg text-[#272c34]">Predictive Demand</CardTitle>
        <div className="label-md text-[#282d37] font-light mt-2">{period}</div>
      </CardHeader>
      
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[240px] w-full">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e7f0" />
            <XAxis 
              dataKey="day" 
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#464e5b', fontSize: 16.9, fontWeight: 400 }}
            />
            <YAxis 
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#505866', fontSize: 18.5, fontWeight: 300 }}
              ticks={[40, 60]}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Legend 
              verticalAlign="bottom" 
              height={60}
              iconType="line"
              wrapperStyle={{ paddingTop: '20px' }}
              formatter={(value) => <span className="text-[20.3px] text-[#2b3039]">{value}</span>}
            />
            <Line 
              type="monotone" 
              dataKey="staffing" 
              stroke="var(--color-chart-staffing)" 
              strokeWidth={2}
              dot={false}
            />
            <Line 
              type="monotone" 
              dataKey="forecast" 
              stroke="var(--color-chart-forecast)" 
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
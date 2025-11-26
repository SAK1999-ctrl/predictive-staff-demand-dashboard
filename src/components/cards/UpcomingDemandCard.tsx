import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Legend } from 'recharts';
import type { UpcomingDemandProps } from '@/types/schema';

const chartConfig = {
  staffing: {
    label: 'Staffing',
    color: 'var(--color-chart-bar-staffing)',
  },
  forecast: {
    label: 'Forecast',
    color: 'var(--color-chart-bar-forecast)',
  },
};

export function UpcomingDemandCard({ ward, data }: UpcomingDemandProps) {
  return (
    <Card className="bg-(--color-bg-card-4) border border-(--color-border-card) rounded-[15px]">
      <CardHeader>
        <CardTitle className="heading-lg text-[#464b53]">Upcoming Demand</CardTitle>
        <div className="label-md text-[#353a43] font-medium mt-2">{ward}</div>
      </CardHeader>
      
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[240px] w-full">
          <BarChart data={data} barGap={8} barCategoryGap="20%">
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e7f0" />
            <XAxis 
              dataKey="day" 
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#3f4854', fontSize: 17.8, fontWeight: 300 }}
            />
            <YAxis hide />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Legend 
              verticalAlign="bottom" 
              height={60}
              iconType="circle"
              wrapperStyle={{ paddingTop: '20px' }}
              formatter={(value) => <span className="text-[23px] text-[#242931]">{value}</span>}
            />
            <Bar dataKey="staffing" fill="var(--color-chart-bar-staffing)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="forecast" fill="var(--color-chart-bar-forecast)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
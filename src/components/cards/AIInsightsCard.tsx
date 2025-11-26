import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { AIInsightProps } from '@/types/schema';

export function AIInsightsCard({ message }: AIInsightProps) {
  return (
    <Card className="bg-(--color-bg-card-6) rounded-[7px]">
      <CardHeader>
        <CardTitle className="heading-lg text-[#242730]">Al Insights</CardTitle>
      </CardHeader>
      
      <CardContent>
        <div className="bg-(--color-bg-card-6) border border-[#e8eef9] rounded-[23px] p-6 flex items-start gap-4">
          <img 
            src="/icons/lightbulb.png" 
            alt="AI Insight" 
            className="w-[79px] h-[78px] rounded-full flex-shrink-0"
          />
          
          <div className="flex-1">
            <p className="text-[23.3px] leading-[34.3px] text-[#3d4048] font-normal">
              {message}
            </p>
            
            <img 
              src="/icons/arrow-right.png" 
              alt="View more" 
              className="w-[25px] h-[21px] mt-4 cursor-pointer hover:opacity-80 transition-opacity"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
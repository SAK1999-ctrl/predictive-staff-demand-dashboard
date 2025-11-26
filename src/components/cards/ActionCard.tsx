import { Card, CardContent } from '@/components/ui/card';

export function ActionCard() {
  return (
    <Card className="bg-(--color-bg-card-1) rounded-[12px] border border-(--color-border-light)">
      <CardContent className="p-8">
        <div className="flex items-center justify-around gap-8">
          <button className="text-[25.3px] font-normal text-[#3a3e46] hover:opacity-80 transition-opacity">
            Optimize Load
          </button>
          
          <div className="w-px h-12 bg-(--color-border-light)" />
          
          <button className="text-[24.6px] font-normal text-[#20242b] hover:opacity-80 transition-opacity">
            Review Schedule
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
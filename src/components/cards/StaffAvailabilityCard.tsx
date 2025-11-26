import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { StaffAvailabilityProps } from '@/types/schema';

export function StaffAvailabilityCard({ available, needed, onCall }: StaffAvailabilityProps) {
  return (
    <Card className="bg-(--color-bg-card-3) border border-(--color-border-light) rounded-[7px]">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="heading-lg text-[#383b44]">Staff Availability</CardTitle>
        <img src="/icons/menu-dots.png" alt="Menu" className="w-[28px] h-[7px]" />
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex gap-3">
          {/* Available Today */}
          <div className="flex-1 bg-(--color-bg-metric) rounded-[2px] p-4">
            <div className="metric-xl">{available}</div>
            <div className="label-md mt-1 text-[#50555e]">Today</div>
          </div>
          
          {/* Needed */}
          <div className="flex-1 bg-(--color-bg-metric-border) border-2 border-(--color-border-subtle) rounded-[6px] p-4">
            <div className="metric-xl">{needed}</div>
            <div className="label-md mt-1 text-[#484c56]">Needed</div>
          </div>
        </div>
        
        {/* On-call */}
        <div className="label-md text-[#4d525e]">+{onCall} Oh-call</div>
      </CardContent>
    </Card>
  );
}
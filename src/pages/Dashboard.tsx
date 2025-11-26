import { PatientCensusCard } from '@/components/cards/PatientCensusCard';
import { StaffAvailabilityCard } from '@/components/cards/StaffAvailabilityCard';
import { UpcomingDemandCard } from '@/components/cards/UpcomingDemandCard';
import { PredictiveDemandCard } from '@/components/cards/PredictiveDemandCard';
import { AIInsightsCard } from '@/components/cards/AIInsightsCard';
import { ActionCard } from '@/components/cards/ActionCard';
import {
  patientCensusData,
  staffAvailabilityData,
  upcomingDemandData,
  predictiveDemandData,
  aiInsightData,
} from '@/data/mockData';

export function Dashboard() {
  return (
    <div className="grid grid-cols-3 gap-6 max-w-[1500px]">
      {/* Row 1 */}
      <div className="col-span-1">
        <PatientCensusCard {...patientCensusData} />
      </div>
      
      <div className="col-span-1">
        <StaffAvailabilityCard {...staffAvailabilityData} />
      </div>
      
      <div className="col-span-1 row-span-2">
        <AIInsightsCard {...aiInsightData} />
      </div>
      
      {/* Row 2 */}
      <div className="col-span-1">
        <UpcomingDemandCard {...upcomingDemandData} />
      </div>
      
      <div className="col-span-1">
        <PredictiveDemandCard {...predictiveDemandData} />
      </div>
      
      {/* Row 3 - Action Card spans full width */}
      <div className="col-span-3">
        <ActionCard />
      </div>
    </div>
  );
}
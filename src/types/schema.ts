// Props types (data passed to components)
export interface PatientCensusProps {
  current: number;
  currentTrend: number;
  forecast: number;
  forecastError: number;
}

export interface StaffAvailabilityProps {
  available: number;
  needed: number;
  onCall: number;
}

export interface UpcomingDemandDataPoint {
  day: string;
  staffing: number;
  forecast: number;
}

export interface UpcomingDemandProps {
  ward: string;
  data: UpcomingDemandDataPoint[];
}

export interface PredictiveDemandDataPoint {
  day: string;
  staffing: number;
  forecast: number;
}

export interface PredictiveDemandProps {
  period: string;
  data: PredictiveDemandDataPoint[];
}

export interface AIInsightProps {
  message: string;
}

export interface NavItemData {
  id: string;
  label: string;
  icon: string;
  path: string;
}
import type {
  PatientCensusProps,
  StaffAvailabilityProps,
  UpcomingDemandProps,
  PredictiveDemandProps,
  AIInsightProps,
  NavItemData,
} from '@/types/schema';

export const patientCensusData: PatientCensusProps = {
  current: 68,
  currentTrend: -4,
  forecast: 74,
  forecastError: 1,
};

export const staffAvailabilityData: StaffAvailabilityProps = {
  available: 56,
  needed: 10,
  onCall: 4,
};

export const upcomingDemandData: UpcomingDemandProps = {
  ward: 'Ward B',
  data: [
    { day: 'Yesterday', staffing: 45, forecast: 42 },
    { day: 'Today', staffing: 48, forecast: 50 },
    { day: 'Tum', staffing: 52, forecast: 55 },
    { day: 'Tomorrow', staffing: 58, forecast: 62 },
  ],
};

export const predictiveDemandData: PredictiveDemandProps = {
  period: 'Next 30 Days',
  data: [
    { day: 'Mon', staffing: 42, forecast: 45 },
    { day: 'Tue', staffing: 44, forecast: 46 },
    { day: 'Wed', staffing: 46, forecast: 48 },
    { day: 'Thu', staffing: 50, forecast: 58 },
    { day: 'Fri', staffing: 48, forecast: 52 },
    { day: 'Sat', staffing: 45, forecast: 48 },
  ],
};

export const aiInsightData: AIInsightProps = {
  message: 'We forecast Ward B will need an extra 3 staff to meet demand next Wednesday.',
};

export const navItems: NavItemData[] = [
  { id: 'dashboard', label: 'Dashboard', icon: '/icons/dashboard.png', path: '/' },
  { id: 'operations', label: 'Operations', icon: '/icons/operations.png', path: '/operations' },
  { id: 'staffing', label: 'Staffing', icon: '/icons/staffing.png', path: '/staffing' },
  { id: 'employees', label: 'Employees', icon: '/icons/employees.png', path: '/employees' },
  { id: 'scheduling', label: 'Scheduling', icon: '/icons/scheduling.png', path: '/scheduling' },
  { id: 'payroll', label: 'Payroll', icon: '/icons/payroll.png', path: '/payroll' },
  { id: 'reports', label: 'Reports', icon: '/icons/reports.png', path: '/reports' },
  { id: 'ai-insights', label: 'Al Insights', icon: '/icons/ai-insights.png', path: '/ai-insights' },
];
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DashboardLayout } from './components/DashboardLayout';
import { Dashboard } from './pages/Dashboard';
import { Operations } from './pages/Operations';
import { Staffing } from './pages/Staffing';
import { Employees } from './pages/Employees';
import { Scheduling } from './pages/Scheduling';
import { Payroll } from './pages/Payroll';
import { Reports } from './pages/Reports';
import { AIInsights } from './pages/AIInsights';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="operations" element={<Operations />} />
          <Route path="staffing" element={<Staffing />} />
          <Route path="employees" element={<Employees />} />
          <Route path="scheduling" element={<Scheduling />} />
          <Route path="payroll" element={<Payroll />} />
          <Route path="reports" element={<Reports />} />
          <Route path="ai-insights" element={<AIInsights />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
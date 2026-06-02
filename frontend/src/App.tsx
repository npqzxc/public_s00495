import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import {
  DashboardPage,
  ShiftTemplatePage,
  NursePage,
  HandoverItemPage,
  BedsideTaskPage,
  GapRequestPage,
  OvertimeRecordPage,
  StatisticsPage,
  SettingsPage,
} from './pages';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/shift-templates" element={<ShiftTemplatePage />} />
        <Route path="/nurses" element={<NursePage />} />
        <Route path="/handover-items" element={<HandoverItemPage />} />
        <Route path="/bedside-tasks" element={<BedsideTaskPage />} />
        <Route path="/gap-requests" element={<GapRequestPage />} />
        <Route path="/overtime-records" element={<OvertimeRecordPage />} />
        <Route path="/statistics" element={<StatisticsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </Layout>
  );
}

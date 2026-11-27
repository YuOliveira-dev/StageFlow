import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { AgendaPage } from './pages/AgendaPage';
import { TalentsPage } from './pages/TalentsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AssistantPage } from './pages/AssistantPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/agenda" element={<AgendaPage />} />
        <Route path="/talents" element={<TalentsPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/assistant" element={<AssistantPage />} />
      </Route>
    </Routes>
  );
}

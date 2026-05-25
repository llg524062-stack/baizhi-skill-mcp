import AppLayout from './components/layout/AppLayout';
import HomePage from './components/home/HomePage';
import SkillsPage from './components/skills/SkillsPage';
import KnowledgePage from './components/pages/KnowledgePage';
import TaskPage from './components/pages/TaskPage';
import AgentWorkbenchPage from './components/agent/AgentWorkbenchPage';
import AgentCanvasPage from './components/agent/AgentCanvasPage';
import { AppProvider, useApp } from './context/AppContext';

function AppContent() {
  const { currentPage } = useApp();

  if (currentPage === 'agent-workbench') {
    return <AgentWorkbenchPage />;
  }

  if (currentPage === 'agent-canvas') {
    return <AgentCanvasPage />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'knowledge':
        return <KnowledgePage />;
      case 'skills':
        return <SkillsPage />;
      case 'task':
        return <TaskPage />;
      default:
        return <HomePage />;
    }
  };

  return <AppLayout>{renderPage()}</AppLayout>;
}

export default function App() {
  return (
    <AppProvider>
      <div className="app-wrapper" data-v-2a981273>
        <AppContent />
      </div>
    </AppProvider>
  );
}

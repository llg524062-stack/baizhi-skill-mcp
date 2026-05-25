import { ReactNode } from 'react';
import { useApp } from '../../context/AppContext';
import Sidebar from './Sidebar';
import Header from './Header';

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const { currentPage } = useApp();
  const showHeader = currentPage !== 'skills';

  return (
    <>
      <Sidebar />
      <div className="main-container" data-v-e925bea8>
        {showHeader ? <Header /> : null}
        <div className="app-main app-main-nofixed-header" data-v-e925bea8>
          <div className="transition-wrapper" data-v-e925bea8>
            {children}
          </div>
        </div>
      </div>
    </>
  );
}


import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import ChatInterface from './components/ChatInterface';
import ClinicDemo from './components/ClinicDemo';
import ROICalculator from './components/ROICalculator';
import Profile from './components/Profile';
import { AppView } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard />;
      case AppView.CHATS:
        return <ChatInterface />;
      case AppView.CLINIC_DEMO:
        return <ClinicDemo />;
      case AppView.ROI_CALC:
        return <ROICalculator />;
      case AppView.PROFILE:
        return <Profile />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50">
      <Navigation currentView={currentView} setView={setCurrentView} />
      
      <main className="flex-1 overflow-y-auto pb-20 md:pb-0 h-[calc(100vh-60px)] md:h-screen">
        <div className="h-full">
          {renderView()}
        </div>
      </main>

      {/* Floating Action Button for Profile on Mobile */}
      <button 
        onClick={() => setCurrentView(AppView.PROFILE)}
        className="md:hidden fixed bottom-24 right-4 bg-emerald-600 text-white p-4 rounded-full shadow-lg z-40 active:scale-95 transition-all"
      >
        <UserIcon size={24} />
      </button>
    </div>
  );
};

const UserIcon = ({ size }: { size?: number }) => (
  <svg width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
);

export default App;


import React from 'react';
import { LayoutDashboard, MessageSquare, Stethoscope, Calculator, User, Zap } from 'lucide-react';
import { AppView } from '../types';

interface NavigationProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  const items = [
    { id: AppView.DASHBOARD, label: 'Market Overview', icon: LayoutDashboard },
    { id: AppView.CHATS, label: 'Smart Assistant', icon: MessageSquare },
    { id: AppView.CLINIC_DEMO, label: 'Clinic Automation', icon: Stethoscope },
    { id: AppView.ROI_CALC, label: 'ROI Calculator', icon: Calculator },
    { id: AppView.PROFILE, label: 'Engineer Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 p-2 flex justify-around md:relative md:w-64 md:h-screen md:flex-col md:justify-start md:border-t-0 md:border-r md:p-4 z-50">
      <div className="hidden md:flex items-center gap-2 mb-8 px-2">
        <div className="bg-emerald-600 p-2 rounded-lg">
          <Zap className="text-white w-5 h-5" />
        </div>
        <span className="font-bold text-xl tracking-tight">Luebra<span className="text-emerald-600">Concept</span></span>
      </div>
      
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => setView(item.id)}
          className={`flex flex-col items-center md:flex-row md:gap-3 p-2 md:px-4 md:py-3 rounded-xl transition-all ${
            currentView === item.id 
              ? 'text-emerald-600 bg-emerald-50 md:bg-emerald-600 md:text-white' 
              : 'text-slate-500 hover:bg-slate-100'
          } mb-1`}
        >
          <item.icon size={20} />
          <span className="text-[10px] md:text-sm font-medium mt-1 md:mt-0">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default Navigation;

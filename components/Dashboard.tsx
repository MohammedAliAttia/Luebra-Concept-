
import React from 'react';
import { TrendingUp, Users, ShoppingCart, Clock, Building2 } from 'lucide-react';

const Dashboard: React.FC = () => {
  const stats = [
    { label: 'Avg. Response Time', value: '< 2.4s', icon: Clock, color: 'text-blue-600' },
    { label: 'Customer Satisfaction', value: '94%', icon: Users, color: 'text-emerald-600' },
    { label: 'Automation ROI', value: '3.5x', icon: TrendingUp, color: 'text-purple-600' },
  ];

  const industries = [
    { name: 'Clinics', count: '120+ Integrations', icon: Building2 },
    { name: 'Restaurants', count: '450+ Active Bots', icon: ShoppingCart },
    { name: 'eCommerce', count: '85% Conversion Lift', icon: Zap },
  ];

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Automated Service Leader</h1>
        <p className="text-slate-600">Driving Saudi digital transformation with high-speed AI solutions.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className={`${stat.color} bg-slate-50 p-3 rounded-xl`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mb-12">
        <h2 className="text-xl font-bold mb-6">Target Segments</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {industries.map((ind, i) => (
            <div key={i} className="group cursor-pointer bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-emerald-300 transition-all hover:shadow-md">
              <ind.icon className="text-emerald-600 mb-4 group-hover:scale-110 transition-transform" size={32} />
              <h3 className="text-lg font-bold mb-1">{ind.name}</h3>
              <p className="text-slate-500 text-sm">{ind.count}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-4">"Speed is a Core Value"</h2>
          <p className="max-w-xl opacity-90 mb-6 leading-relaxed">
            Mohammed Ali Attia understands that in the Saudi market, execution beats perfection. This concept proves his ability to deploy complex NLP systems that integrate directly with WhatsApp APIs and business workflows.
          </p>
          <button className="bg-white text-emerald-700 px-6 py-2 rounded-full font-semibold hover:bg-slate-100 transition-colors">
            View Live API Integration
          </button>
        </div>
        <Zap className="absolute right-[-20px] top-[-20px] text-white/10 w-64 h-64" />
      </div>
    </div>
  );
};

const Zap = ({ className, size }: { className?: string, size?: number }) => (
  <svg className={className} width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
);

export default Dashboard;

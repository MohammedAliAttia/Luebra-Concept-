
import React, { useState } from 'react';
import { DollarSign, Clock, Zap, BarChart3 } from 'lucide-react';

const ROICalculator: React.FC = () => {
  const [leads, setLeads] = useState(1000);
  const [costPerLead, setCostPerLead] = useState(15);
  const [automationEfficiency, setAutomationEfficiency] = useState(40);

  const monthlyCostManual = leads * costPerLead;
  const savings = monthlyCostManual * (automationEfficiency / 100);
  const monthlyCostAuto = monthlyCostManual - savings;

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold mb-2">The ROI of Intelligence</h2>
        <p className="text-slate-600">Mohammed's "Sales Engineering" approach: Data-driven proof of value.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-8">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-4">Monthly Customer Queries</label>
            <input 
              type="range" min="100" max="10000" step="100" 
              value={leads} onChange={(e) => setLeads(Number(e.target.value))}
              className="w-full h-2 bg-emerald-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
            <div className="flex justify-between mt-2 text-sm font-bold text-emerald-700">{leads.toLocaleString()} / mo</div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-4">Cost per Manual Interaction (SAR)</label>
            <input 
              type="range" min="5" max="50" step="1" 
              value={costPerLead} onChange={(e) => setCostPerLead(Number(e.target.value))}
              className="w-full h-2 bg-emerald-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
            <div className="flex justify-between mt-2 text-sm font-bold text-emerald-700">{costPerLead} SAR</div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-4">Desired Automation Rate (%)</label>
            <input 
              type="range" min="10" max="90" step="5" 
              value={automationEfficiency} onChange={(e) => setAutomationEfficiency(Number(e.target.value))}
              className="w-full h-2 bg-emerald-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
            <div className="flex justify-between mt-2 text-sm font-bold text-emerald-700">{automationEfficiency}%</div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-emerald-600 p-8 rounded-3xl text-white shadow-lg shadow-emerald-200 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-2 opacity-80 uppercase tracking-widest text-xs font-bold">
              <Zap size={16} /> Estimated Monthly Savings
            </div>
            <div className="text-5xl font-black mb-2">{savings.toLocaleString()} SAR</div>
            <p className="text-emerald-100 text-sm">Equivalent to {Math.floor(savings/3000)} human agents workload.</p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
              <div className="text-slate-400 text-xs font-bold uppercase mb-2">Manual Cost</div>
              <div className="text-xl font-bold text-slate-800">{monthlyCostManual.toLocaleString()} SAR</div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
              <div className="text-emerald-600 text-xs font-bold uppercase mb-2">Automated Cost</div>
              <div className="text-xl font-bold text-slate-800">{monthlyCostAuto.toLocaleString()} SAR</div>
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-3xl text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BarChart3 className="text-emerald-400" />
              <div>
                <div className="text-xs text-slate-400">Response Speedup</div>
                <div className="font-bold">Instant (0.0s delay)</div>
              </div>
            </div>
            <button className="bg-emerald-500 hover:bg-emerald-400 px-4 py-2 rounded-xl text-sm font-bold transition-all">
              Export Analysis
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ROICalculator;

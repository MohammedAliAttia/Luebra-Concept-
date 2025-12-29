
import React, { useState } from 'react';
import { Calendar, User, Clock, CheckCircle, Database, Search } from 'lucide-react';
import { GeminiService } from '../services/geminiService';
import { Appointment } from '../types';

const ClinicDemo: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [extractedData, setExtractedData] = useState<Appointment | null>(null);
  const gemini = new GeminiService();

  const handleProcess = async () => {
    if (!inputText) return;
    setLoading(true);
    const data = await gemini.extractAppointmentData(inputText);
    if (data) {
      setExtractedData(data);
    }
    setLoading(false);
  };

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">NLP Extraction Concept</h2>
        <p className="text-slate-600">This demo shows how Mohammed's AI logic converts unstructured chat into database-ready JSON for clinics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
            <MessageSquare size={16} className="text-emerald-600" />
            Raw Patient Input (WhatsApp/Chat)
          </label>
          <textarea
            className="w-full h-48 p-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none resize-none bg-white shadow-sm"
            placeholder="Example: Hello, I am Ahmed. I want to book a Dental appointment next Monday at 10:00 AM."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <button
            onClick={handleProcess}
            disabled={loading}
            className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all disabled:opacity-50"
          >
            {loading ? <Search className="animate-spin" size={20} /> : <Database size={20} />}
            {loading ? 'Processing NLP...' : 'Extract Structured Data'}
          </button>
        </div>

        <div className="bg-slate-900 rounded-2xl p-6 text-emerald-400 font-mono text-sm relative overflow-hidden">
          <div className="absolute top-4 right-4 text-slate-700 uppercase tracking-widest text-[10px] font-sans">Output: Structured JSON</div>
          <h3 className="text-slate-400 mb-4 border-b border-slate-800 pb-2 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
            ClinicAPI_Payload.v1
          </h3>
          
          {extractedData ? (
            <pre className="whitespace-pre-wrap">
{JSON.stringify(extractedData, null, 2)}
            </pre>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-600 italic">
              Awaiting data extraction...
            </div>
          )}
        </div>
      </div>

      {extractedData && (
        <div className="mt-8 bg-white border border-emerald-100 rounded-2xl p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <CheckCircle className="text-emerald-500" />
            Booking Confirmation Preview
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-3 bg-slate-50 rounded-lg">
              <span className="text-[10px] uppercase text-slate-400 block mb-1">Patient</span>
              <span className="font-semibold">{extractedData.patientName || 'N/A'}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <span className="text-[10px] uppercase text-slate-400 block mb-1">Clinic</span>
              <span className="font-semibold">{extractedData.clinicType || 'N/A'}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <span className="text-[10px] uppercase text-slate-400 block mb-1">Date</span>
              <span className="font-semibold">{extractedData.date || 'N/A'}</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <span className="text-[10px] uppercase text-slate-400 block mb-1">Time</span>
              <span className="font-semibold">{extractedData.time || 'N/A'}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const MessageSquare = ({ className, size }: { className?: string, size?: number }) => (
  <svg className={className} width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
);

export default ClinicDemo;

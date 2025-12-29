
import React from 'react';
import { Mail, Linkedin, Github, Phone, Award, BrainCircuit, Code, Briefcase } from 'lucide-react';

const Profile: React.FC = () => {
  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-12 pb-24">
      <div className="flex flex-col md:flex-row items-center gap-8 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <div className="relative">
          <div className="w-40 h-40 rounded-full bg-emerald-100 overflow-hidden border-4 border-emerald-50 shadow-lg">
            <img 
              src="https://picsum.photos/seed/attia/400/400" 
              alt="Mohammed Ali Attia"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute bottom-2 right-2 bg-emerald-600 p-2 rounded-full text-white">
            <Award size={20} />
          </div>
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl font-bold text-slate-900 mb-1">Mohammed Ali Attia</h1>
          <p className="text-emerald-600 font-semibold mb-4">AI Engineer & Sales Engineer</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <a href="#" className="p-2 bg-slate-100 rounded-lg text-slate-600 hover:bg-emerald-600 hover:text-white transition-all"><Linkedin size={20} /></a>
            <a href="#" className="p-2 bg-slate-100 rounded-lg text-slate-600 hover:bg-emerald-600 hover:text-white transition-all"><Github size={20} /></a>
            <a href="#" className="p-2 bg-slate-100 rounded-lg text-slate-600 hover:bg-emerald-600 hover:text-white transition-all"><Mail size={20} /></a>
            <a href="#" className="p-2 bg-slate-100 rounded-lg text-slate-600 hover:bg-emerald-600 hover:text-white transition-all"><Phone size={20} /></a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="space-y-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <BrainCircuit className="text-emerald-600" />
            AI Specialization
          </h2>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <ul className="space-y-4 text-slate-600">
              <li className="flex gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2"></div>
                <span>Advanced NLP: LLM fine-tuning, RAG pipelines, and intent recognition.</span>
              </li>
              <li className="flex gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2"></div>
                <span>Saudi Market Focus: Localized Arabic sentiment & dialect processing.</span>
              </li>
              <li className="flex gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2"></div>
                <span>Speed: Ready to deploy and scale in high-growth environments.</span>
              </li>
            </ul>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Briefcase className="text-emerald-600" />
            Business Value
          </h2>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <ul className="space-y-4 text-slate-600">
              <li className="flex gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2"></div>
                <span>Sales Engineering: Translating tech features into client ROI.</span>
              </li>
              <li className="flex gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2"></div>
                <span>Sector Depth: Specialized bots for clinics, F&B, and eCommerce.</span>
              </li>
              <li className="flex gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2"></div>
                <span>Integration Strategy: Seamless connection with CRM & WhatsApp APIs.</span>
              </li>
            </ul>
          </div>
        </section>
      </div>

      <div className="bg-slate-900 rounded-3xl p-8 text-white">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Code className="text-emerald-400" />
          Technical Muscle (Teeth Disease Classification)
        </h2>
        <p className="text-slate-300 mb-6 leading-relaxed">
          One of my flagship projects involved developing a deep learning model for Teeth Disease Classification. While different from chatbots, it proves my capability in handling complex data, model optimization, and production-grade AI development.
        </p>
        <div className="flex flex-wrap gap-2">
          {['Python', 'TensorFlow', 'PyTorch', 'FastAPI', 'React', 'Gemini API', 'LangChain'].map(tag => (
            <span key={tag} className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-xs text-slate-400 font-mono">
              {tag}
            </span>
          ))}
        </div>
      </div>
      
      <div className="text-center bg-emerald-600 py-10 rounded-3xl text-white">
        <h3 className="text-2xl font-bold mb-2">Ready to contribute to Luebra's growth.</h3>
        <p className="opacity-90 mb-6">Let's discuss the future of automated customer service in 10 minutes.</p>
        <button className="bg-white text-emerald-700 px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform">
          Download Full CV
        </button>
      </div>
    </div>
  );
};

export default Profile;

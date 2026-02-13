
import React from 'react';
import { 
  Database, 
  Cpu, 
  ShieldCheck, 
  Globe, 
  Layers, 
  Activity, 
  Search,
  MessageCircle,
  HardDrive,
  Network
} from 'lucide-react';

const Box = ({ title, icon: Icon, items, color }: { title: string, icon: any, items: string[], color: string }) => (
  <div className={`p-6 bg-slate-900 border border-slate-800 rounded-2xl relative overflow-hidden group hover:border-${color}-500/50 transition-colors`}>
    <div className={`absolute top-0 left-0 w-1 h-full bg-${color}-500`}></div>
    <div className="flex items-center gap-3 mb-4">
      <div className={`w-10 h-10 rounded-xl bg-${color}-500/10 flex items-center justify-center`}>
        <Icon className={`w-5 h-5 text-${color}-500`} />
      </div>
      <h3 className="font-bold text-lg">{title}</h3>
    </div>
    <ul className="space-y-2">
      {items.map((it, i) => (
        <li key={i} className="flex items-center gap-2 text-sm text-slate-400">
          <div className="w-1 h-1 rounded-full bg-slate-600"></div>
          {it}
        </li>
      ))}
    </ul>
  </div>
);

const ArchitectureView: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold">System Blueprint & Flow</h2>
        <p className="text-slate-400 max-w-xl mx-auto">
          Industrial-grade architecture designed for scalability, modularity, and rapid deployment. 
          Perfectly aligned with MCA Major Project expectations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Box 
          title="Frontend Layer" 
          icon={Layers} 
          color="indigo"
          items={["React SPA (TSX)", "Tailwind Design System", "Lucide Icon Fabric", "State & Context Mgmt"]}
        />
        <Box 
          title="Orchestration" 
          icon={Cpu} 
          color="purple"
          items={["Gemini 3 Pro/Flash", "Thinking Budget Config", "Agent Persona Controller", "Prompt Templating"]}
        />
        <Box 
          title="Tools & API" 
          icon={Network} 
          color="emerald"
          items={["Google Search Grounding", "Schema-based Functions", "External Webhooks", "Token Validation"]}
        />
        <Box 
          title="Data Persistence" 
          icon={Database} 
          color="amber"
          items={["ChromaDB Vector Store", "PostgreSQL User Data", "Session History Cache", "Redis State Management"]}
        />
        <Box 
          title="Security & Ops" 
          icon={ShieldCheck} 
          color="rose"
          items={["RBAC Controls", "PII Redaction Filter", "API Gateway & Limiting", "JWT Authentication"]}
        />
        <Box 
          title="Monitoring" 
          icon={Activity} 
          color="sky"
          items={["OpenTelemetry Traces", "Prompt Logging", "Cost/Token Analytics", "Latency Monitoring"]}
        />
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 relative overflow-hidden">
        <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
          <Network className="w-6 h-6 text-indigo-400" /> Data Flow Sequence
        </h3>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative">
          {/* Flow Diagram (CSS based) */}
          <div className="flex flex-col items-center gap-4 group">
            <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center border border-slate-700 shadow-xl">
              <MessageCircle className="w-8 h-8 text-indigo-400" />
            </div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">User Query</span>
          </div>

          <div className="hidden md:block flex-1 h-[2px] bg-slate-800 relative">
            <div className="absolute top-1/2 left-0 w-full h-full bg-gradient-to-r from-indigo-500 to-purple-500 animate-pulse"></div>
          </div>

          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/20">
              <Cpu className="w-8 h-8 text-white" />
            </div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Gateway</span>
          </div>

          <div className="hidden md:block flex-1 h-[2px] bg-slate-800"></div>

          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center border border-slate-700">
              <Search className="w-8 h-8 text-emerald-400" />
            </div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Retrieval</span>
          </div>

          <div className="hidden md:block flex-1 h-[2px] bg-slate-800"></div>

          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center border border-slate-700">
              <HardDrive className="w-8 h-8 text-amber-400" />
            </div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Synthesis</span>
          </div>
        </div>

        <div className="mt-12 p-6 bg-slate-950 rounded-2xl border border-slate-800 text-sm text-slate-400 italic">
          "The system utilizes a <strong>modular decoupled architecture</strong> where the agent engine acts as a central hub, orchestrating between vector retrieval (RAG) and tool execution before synthesizing the final output for the user interface."
        </div>
      </div>
    </div>
  );
};

export default ArchitectureView;


import React from 'react';
import { 
  Zap, 
  Terminal, 
  Server, 
  Cpu, 
  Database, 
  ArrowRight,
  Code2,
  Lock,
  Globe,
  Layers
} from 'lucide-react';
import { Link } from 'react-router-dom';

const FeatureCard = ({ icon: Icon, title, desc, tag }: { icon: any, title: string, desc: string, tag?: string }) => (
  <div className="group relative p-6 bg-slate-900/50 border border-slate-800 rounded-2xl hover:bg-slate-800/50 transition-all duration-300">
    <div className="absolute top-4 right-4 text-[10px] font-bold uppercase tracking-wider text-slate-600 bg-slate-950 px-2 py-1 rounded border border-slate-800">
      {tag || 'Module'}
    </div>
    <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      <Icon className="w-6 h-6 text-indigo-400" />
    </div>
    <h3 className="text-lg font-semibold mb-2">{title}</h3>
    <p className="text-slate-400 text-sm leading-relaxed mb-4">{desc}</p>
    <div className="flex items-center gap-2 text-indigo-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
      View Integration <ArrowRight className="w-4 h-4" />
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-12 max-w-7xl mx-auto pb-20">
      <section className="space-y-4">
        <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight">
          Enterprise AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Agent Fabric</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl leading-relaxed">
          A production-level architectural framework for scalable, context-aware AI agents. Built with Gemini 3, LangGraph concepts, and industrial observability.
        </p>
        <div className="flex flex-wrap gap-4 pt-4">
          <Link to="/agent" className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-600/20">
            <Terminal className="w-5 h-5" /> Launch Agent Hub
          </Link>
          <Link to="/architecture" className="bg-slate-800 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-slate-700 transition-all">
            <Layers className="w-5 h-5" /> View Blueprint
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <FeatureCard 
          icon={Cpu} 
          title="LLM Orchestration" 
          desc="Advanced multi-step reasoning layer powered by Gemini 3. Support for custom system instructions and prompt engineering." 
          tag="Core Engine"
        />
        <FeatureCard 
          icon={Database} 
          title="Persistent Memory" 
          desc="Hybrid vector-relational storage system using ChromaDB & PostgreSQL. Supports short-term cache and long-term recall." 
          tag="State Management"
        />
        <FeatureCard 
          icon={Zap} 
          title="Tool Integration" 
          desc="Autonomous function calling with schema validation. Connects to real-time search, APIs, and proprietary databases." 
          tag="Action Layer"
        />
        <FeatureCard 
          icon={Lock} 
          title="RBAC Security" 
          desc="Role-Based Access Control integrated at the model level. Ensures data privacy and compliant agent behavior." 
          tag="Safety"
        />
        <FeatureCard 
          icon={Code2} 
          title="CI/CD Pipeline" 
          desc="Docker-ready microservices with automated testing, linting, and deployment hooks for cloud environments." 
          tag="Ops"
        />
        <FeatureCard 
          icon={Globe} 
          title="Global Context" 
          desc="Built-in Google Search grounding for real-time fact-checking and up-to-date information retrieval." 
          tag="Grounding"
        />
      </section>

      <section className="bg-slate-900/30 border border-slate-800 rounded-3xl p-8 lg:p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-indigo-600/5 blur-[100px] pointer-events-none"></div>
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-wider">
              MCA Final Year Project
            </div>
            <h2 className="text-3xl font-bold">Industrial Deployment Ready</h2>
            <div className="space-y-4">
              {[
                "Scalable FastAPI Backend Architecture",
                "Advanced Vector Search with Semantic Retrieval",
                "Observability Dashboard for Token & Latency tracking",
                "Modular Tooling System with Schema validation"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  </div>
                  <span className="text-slate-300 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="w-full lg:w-96 bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-2xl space-y-4 font-mono text-sm">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
            </div>
            <div className="space-y-2 text-slate-400">
              <p className="text-indigo-400">$ docker-compose up -d</p>
              <p>Creating lumina-api ... done</p>
              <p>Creating lumina-vector-db ... done</p>
              <p>Creating lumina-ui ... done</p>
              <p className="pt-2 text-green-400">✓ Systems Online (Port 8000, 3000)</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;


import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Settings, 
  Layers, 
  Activity, 
  ShieldCheck, 
  Menu, 
  X,
  Github,
  ChevronRight
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import ChatAgent from './components/ChatAgent';
import ArchitectureView from './components/ArchitectureView';
import ObservabilityView from './components/ObservabilityView';

const Sidebar = ({ isOpen, toggle }: { isOpen: boolean, toggle: () => void }) => {
  const location = useLocation();
  const menuItems = [
    { path: '/', icon: LayoutDashboard, label: 'Control Center' },
    { path: '/agent', icon: MessageSquare, label: 'Agent Workspace' },
    { path: '/architecture', icon: Layers, label: 'System Design' },
    { path: '/observability', icon: Activity, label: 'Monitoring' },
  ];

  return (
    <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 border-r border-slate-800 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform lg:translate-x-0`}>
      <div className="flex flex-col h-full">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <ShieldCheck className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight">Lumina AI</span>
          <button onClick={toggle} className="lg:hidden ml-auto">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive 
                    ? 'bg-indigo-600/10 text-indigo-400 border-r-4 border-indigo-600' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 mt-auto border-t border-slate-800">
          <div className="bg-slate-800/50 rounded-xl p-4 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500"></div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium truncate">Senior Architect</p>
              <p className="text-xs text-slate-500 truncate">Admin Access</p>
            </div>
            <Settings className="w-4 h-4 text-slate-500 cursor-pointer hover:text-white" />
          </div>
        </div>
      </div>
    </div>
  );
};

const Header = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
  return (
    <header className="sticky top-0 z-40 h-16 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 px-4 flex items-center justify-between">
      <button onClick={toggleSidebar} className="lg:hidden p-2 text-slate-400">
        <Menu className="w-6 h-6" />
      </button>
      
      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center bg-slate-900 border border-slate-800 rounded-full px-4 py-1.5 text-xs text-slate-400 gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          Gateway: Node-01 (Active)
        </div>
      </div>

      <div className="flex items-center gap-3">
        <a href="https://github.com" target="_blank" className="p-2 text-slate-400 hover:text-white transition-colors">
          <Github className="w-5 h-5" />
        </a>
        <div className="h-4 w-[1px] bg-slate-800 mx-2"></div>
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-lg shadow-indigo-600/20">
          Deploy Production
        </button>
      </div>
    </header>
  );
};

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <HashRouter>
      <div className="min-h-screen bg-slate-950 flex">
        <Sidebar isOpen={isSidebarOpen} toggle={() => setIsSidebarOpen(false)} />
        <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
          <Header toggleSidebar={() => setIsSidebarOpen(true)} />
          <main className="flex-1 p-4 lg:p-8">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/agent" element={<ChatAgent />} />
              <Route path="/architecture" element={<ArchitectureView />} />
              <Route path="/observability" element={<ObservabilityView />} />
            </Routes>
          </main>
        </div>
      </div>
    </HashRouter>
  );
}

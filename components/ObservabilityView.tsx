
import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Activity, 
  Clock, 
  Hash, 
  Server, 
  AlertCircle,
  CheckCircle2,
  Terminal,
  Zap,
  ShieldCheck
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockData = [
  { time: '10:00', latency: 450, tokens: 120 },
  { time: '10:05', latency: 520, tokens: 240 },
  { time: '10:10', latency: 480, tokens: 180 },
  { time: '10:15', latency: 610, tokens: 450 },
  { time: '10:20', latency: 590, tokens: 320 },
  { time: '10:25', latency: 430, tokens: 150 },
  { time: '10:30', latency: 460, tokens: 210 },
];

const StatCard = ({ label, value, icon: Icon, color }: { label: string, value: string, icon: any, color: string }) => (
  <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
    <div className="flex items-center justify-between mb-4">
      <div className={`p-2 rounded-lg bg-${color}-500/10 text-${color}-500`}>
        <Icon className="w-5 h-5" />
      </div>
      <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Real-time</span>
    </div>
    <div className="text-2xl font-bold">{value}</div>
    <div className="text-slate-500 text-xs mt-1">{label}</div>
  </div>
);

const LogEntry = ({ status, msg, time }: { status: 'ok' | 'err' | 'warn', msg: string, time: string }) => (
  <div className="flex items-center gap-3 py-3 border-b border-slate-800 last:border-0 group">
    <div className={`shrink-0 ${status === 'ok' ? 'text-emerald-500' : status === 'err' ? 'text-rose-500' : 'text-amber-500'}`}>
      {status === 'ok' ? <CheckCircle2 className="w-4 h-4" /> : status === 'err' ? <AlertCircle className="w-4 h-4" /> : <Activity className="w-4 h-4" />}
    </div>
    <div className="text-xs font-mono text-slate-400 flex-1 truncate group-hover:text-slate-200 transition-colors">{msg}</div>
    <div className="text-[10px] font-mono text-slate-600 shrink-0">{time}</div>
  </div>
);

const ObservabilityView: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">System Health</h2>
          <p className="text-slate-500">Global traffic and agent performance analytics</p>
        </div>
        <div className="flex items-center gap-4 bg-slate-900 px-4 py-2 rounded-xl border border-slate-800">
          <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-sm font-medium">Gateway Healthy</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Avg. Latency" value="482ms" icon={Clock} color="indigo" />
        <StatCard label="Token Consumption" value="1.2M" icon={Hash} color="purple" />
        <StatCard label="Request Rate" value="42/min" icon={Activity} color="emerald" />
        <StatCard label="Success Rate" value="99.98%" icon={Zap} color="amber" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl h-[400px]">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-indigo-400" /> Latency Over Time (ms)
            </h3>
            <div className="w-full h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockData}>
                  <defs>
                    <linearGradient id="colorLat" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="time" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                    itemStyle={{ color: '#818cf8' }}
                  />
                  <Area type="monotone" dataKey="latency" stroke="#6366f1" fillOpacity={1} fill="url(#colorLat)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
              <div className="flex items-center gap-2 mb-4 font-bold">
                <Server className="w-4 h-4 text-emerald-400" /> Active Nodes
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Node-East-01</span>
                  <span className="text-emerald-400 font-bold">Online</span>
                </div>
                <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                  <div className="w-[85%] h-full bg-emerald-500"></div>
                </div>
                <div className="flex items-center justify-between text-xs pt-2">
                  <span className="text-slate-400">Node-West-02</span>
                  <span className="text-emerald-400 font-bold">Online</span>
                </div>
                <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                  <div className="w-[42%] h-full bg-emerald-500"></div>
                </div>
              </div>
            </div>
            <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
              <div className="flex items-center gap-2 mb-4 font-bold">
                <ShieldCheck className="w-4 h-4 text-indigo-400" /> Security Log
              </div>
              <div className="text-[11px] font-mono text-slate-500 space-y-2">
                <p>[10:32:01] Auth validated - Admin</p>
                <p>[10:31:45] Rate limit check: OK</p>
                <p>[10:31:12] Data masked: PII-Filter-04</p>
                <p>[10:30:55] WAF check: Pass</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl flex flex-col h-full max-h-[600px]">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2 shrink-0">
            <Terminal className="w-5 h-5 text-indigo-400" /> Audit Logs
          </h3>
          <div className="flex-1 overflow-y-auto space-y-1 pr-2 scrollbar-thin scrollbar-thumb-slate-800">
            <LogEntry status="ok" msg="Agent 'Research' session initiated" time="10:34:02" />
            <LogEntry status="ok" msg="Google Search grounding request: Successful" time="10:33:55" />
            <LogEntry status="warn" msg="Token usage exceeding threshold (Alert)" time="10:33:12" />
            <LogEntry status="ok" msg="Vector search index refreshed (Hybrid)" time="10:32:45" />
            <LogEntry status="err" msg="API Connection Timeout - Retrying Node-02" time="10:32:10" />
            <LogEntry status="ok" msg="User authentication: JWT Verified" time="10:31:55" />
            <LogEntry status="ok" msg="Database migrations applied: lumina_v2" time="10:30:12" />
            <LogEntry status="ok" msg="Agent system instruction updated: V3" time="10:29:45" />
            <LogEntry status="ok" msg="Production deploy successful" time="10:28:10" />
            <LogEntry status="ok" msg="Node-01 joined the cluster" time="10:25:00" />
            <LogEntry status="ok" msg="System Cold Start Complete" time="10:20:00" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ObservabilityView;

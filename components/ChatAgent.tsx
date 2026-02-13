
import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Bot, 
  User, 
  RotateCcw, 
  Settings2, 
  BrainCircuit, 
  ChevronDown,
  Globe,
  Loader2,
  Terminal,
  Search,
  ExternalLink
} from 'lucide-react';
import { AgentRole, Message } from '../types';
import { agentService, getSystemInstruction } from '../services/geminiService';

const RoleBadge = ({ role }: { role: AgentRole }) => {
  const styles = {
    [AgentRole.GENERAL]: 'bg-slate-800 text-slate-300',
    [AgentRole.RESEARCHER]: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    [AgentRole.CODER]: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    [AgentRole.HEALTHCARE]: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    [AgentRole.RECRUITER]: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  };

  return (
    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${styles[role]}`}>
      {role}
    </span>
  );
};

export default function ChatAgent() {
  const [role, setRole] = useState<AgentRole>(AgentRole.GENERAL);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [searchGrounding, setSearchGrounding] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    agentService.initChat(role);
    setMessages([{
      id: 'system-1',
      role: 'system',
      content: `Agent initialized in ${role} mode. ${getSystemInstruction(role)}`,
      timestamp: Date.now()
    }]);
  }, [role]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      if (searchGrounding) {
        // Use the dedicated searchGrounding method for web search capabilities.
        const aiResponse = await agentService.searchGrounding(input);
        
        // Extract grounding sources as required by Gemini API guidelines.
        const groundingChunks = aiResponse.candidates?.[0]?.groundingMetadata?.groundingChunks;
        const sources = groundingChunks?.map((chunk: any) => ({
          title: chunk.web?.title,
          uri: chunk.web?.uri
        })).filter((s: any) => s.uri);

        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: aiResponse.text || "I found some information for you.",
          timestamp: Date.now(),
          sources: sources
        };
        setMessages(prev => [...prev, assistantMessage]);
      } else {
        const { text } = await agentService.sendMessage(input);
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: text,
          timestamp: Date.now()
        };
        setMessages(prev => [...prev, assistantMessage]);
      }
    } catch (error) {
      console.error(error);
      const errorMessage: Message = {
        id: 'err-' + Date.now(),
        role: 'system',
        content: 'Error communicating with Agent Gateway. Ensure API key is valid.',
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-160px)] max-w-5xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
      {/* Agent Header */}
      <div className="px-6 py-4 bg-slate-900/50 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <BrainCircuit className="text-white w-7 h-7" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-slate-950"></div>
          </div>
          <div>
            <h2 className="text-lg font-bold flex items-center gap-2">
              Lumina Orchestrator <ChevronDown className="w-4 h-4 text-slate-500" />
            </h2>
            <div className="flex items-center gap-2 mt-1">
              <RoleBadge role={role} />
              <span className="text-[10px] text-slate-500 flex items-center gap-1">
                <Terminal className="w-3 h-3" /> GEMINI-3-FLASH
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
            <Globe className={`w-4 h-4 ${searchGrounding ? 'text-indigo-400' : 'text-slate-600'}`} />
            <span className="text-xs font-medium text-slate-400">Google Grounding</span>
            <button 
              onClick={() => setSearchGrounding(!searchGrounding)}
              className={`w-8 h-4 rounded-full relative transition-colors ${searchGrounding ? 'bg-indigo-600' : 'bg-slate-700'}`}
            >
              {/* Fix the toggle animation position using a specific pixel value */}
              <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all ${searchGrounding ? 'left-[18px]' : 'left-0.5'}`}></div>
            </button>
          </div>
          <button 
            onClick={() => setMessages([])} 
            className="p-2 text-slate-400 hover:text-white bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
          <select 
            value={role} 
            onChange={(e) => setRole(e.target.value as AgentRole)}
            className="bg-slate-800 text-sm font-medium border-none rounded-lg focus:ring-2 focus:ring-indigo-500 py-2 pl-3 pr-8 cursor-pointer"
          >
            {Object.values(AgentRole).map(r => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Message Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
        {messages.map((m) => (
          <div key={m.id} className={`flex gap-4 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
              m.role === 'user' ? 'bg-indigo-600 text-white' : 
              m.role === 'system' ? 'bg-slate-800 text-slate-400' : 'bg-slate-800 text-indigo-400'
            }`}>
              {m.role === 'user' ? <User className="w-5 h-5" /> : 
               m.role === 'system' ? <Settings2 className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
            </div>
            <div className={`flex flex-col max-w-[80%] ${m.role === 'user' ? 'items-end' : ''}`}>
              <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                m.role === 'user' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/10' : 
                m.role === 'system' ? 'bg-slate-800/50 text-slate-400 italic' : 'bg-slate-800/80 text-slate-200 border border-slate-700/50 shadow-xl'
              }`}>
                {m.content.split('\n').map((line, i) => <p key={i} className={i > 0 ? 'mt-2' : ''}>{line}</p>)}
                
                {/* List grounding sources if available as required by Gemini API guidelines */}
                {m.sources && m.sources.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-slate-700/50">
                    <p className="text-[10px] font-bold text-slate-500 uppercase mb-2 flex items-center gap-1">
                      <Search className="w-2.5 h-2.5" /> Web Sources
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {m.sources.map((source, idx) => (
                        <a 
                          key={idx} 
                          href={source.uri} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-[10px] bg-slate-900/80 px-2 py-1.5 rounded border border-slate-700 text-indigo-400 hover:text-indigo-300 transition-all flex items-center gap-1.5 truncate max-w-[220px]"
                        >
                          <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                          <span className="truncate">{source.title || source.uri}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <span className="text-[10px] text-slate-600 mt-1 uppercase font-bold tracking-widest">
                {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-4">
            <div className="w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center shrink-0">
              <Loader2 className="w-5 h-5 text-indigo-400 animate-spin" />
            </div>
            <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/50 flex gap-2">
              <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-6 bg-slate-900 border-t border-slate-800">
        <div className="relative group">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
            placeholder={searchGrounding ? "Search query with Google grounding..." : "Ask Lumina agent anything..."}
            className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 pr-32 focus:outline-none focus:ring-2 focus:ring-indigo-600/50 transition-all resize-none h-20 shadow-inner text-slate-200"
          />
          <div className="absolute right-3 bottom-3 flex items-center gap-2">
            <span className="text-[10px] text-slate-600 font-medium px-2 py-1 bg-slate-900 rounded border border-slate-800">
              Shift + Enter for new line
            </span>
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white p-2.5 rounded-xl transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

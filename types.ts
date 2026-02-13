
export enum AgentRole {
  GENERAL = 'Generalist',
  RESEARCHER = 'Research Specialist',
  CODER = 'Engineering Architect',
  HEALTHCARE = 'Medical Assistant',
  RECRUITER = 'Technical Recruiter'
}

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
  tokens?: number;
  thinking?: string;
  sources?: Array<{ title?: string; uri?: string }>;
}

export interface AgentConfig {
  role: AgentRole;
  systemInstruction: string;
  temperature: number;
  toolsEnabled: boolean;
}

export interface MetricPoint {
  time: string;
  latency: number;
  tokens: number;
}

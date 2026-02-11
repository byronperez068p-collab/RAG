export enum MessageRole {
  USER = 'user',
  MODEL = 'model',
  SYSTEM = 'system'
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  text: string;
  timestamp: number;
  // Optional metadata for showing what tools were used
  toolCall?: string;
  attachments?: FileAttachment[];
}

export interface FileAttachment {
  name: string;
  type: string;
  data: string; // Base64
}

// Domain Entities
export interface Client {
  id: string;
  name: string;
  industry: string;
  status: 'Active' | 'Lead' | 'Churned';
  lastContact: string;
  accountManager: string;
  revenue: number;
}

export interface EmailThread {
  id: string;
  subject: string;
  sender: string;
  date: string;
  snippet: string;
  sentiment: 'Positive' | 'Neutral' | 'Negative';
}

export interface KnowledgeDocument {
  id: string;
  clientId: string | null; // Null means general knowledge
  title: string;
  type: 'PDF' | 'VIDEO' | 'AUDIO' | 'TEXT';
  content: string; // Simulating indexed content
  dateUploaded: string;
}

// Integration Interface for Modularity
export interface DataSourcePlugin {
  name: string;
  type: 'CRM' | 'KNOWLEDGE' | 'EMAIL';
  isConnected: boolean;
}
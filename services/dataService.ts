import { Client, EmailThread, KnowledgeDocument } from '../types';
import { MOCK_CLIENTS_INITIAL, MOCK_EMAILS_INITIAL, MOCK_KNOWLEDGE_INITIAL } from '../constants';

// --- CONFIGURATION ---
// TODO: Replace these with your actual keys/endpoints when available
const CRM_API_URL = "https://crm.ahora.es/webapi"; // Base URL provided
const CRM_API_TOKEN = process.env.CRM_TOKEN || ""; // Needs to be set in environment
const USE_MOCK_DATA = true; // Set to false when you have real keys

class DataManager {
  private clients: Client[] = [...MOCK_CLIENTS_INITIAL];
  private emails: EmailThread[] = [...MOCK_EMAILS_INITIAL];
  private documents: KnowledgeDocument[] = [...MOCK_KNOWLEDGE_INITIAL];

  // --- CRM INTEGRATION ---
  async getClientByName(name: string): Promise<Client | undefined> {
    console.log(`[CRM Integration] Searching for: ${name}`);

    // REAL IMPLEMENTATION (Commented out until you have the Token)
    /*
    if (!USE_MOCK_DATA && CRM_API_TOKEN) {
      try {
        const response = await fetch(`${CRM_API_URL}/api/clients/search?name=${encodeURIComponent(name)}`, {
          headers: {
            'Authorization': `Bearer ${CRM_API_TOKEN}`,
            'Content-Type': 'application/json'
          }
        });
        if (response.ok) {
          const data = await response.json();
          // Map external API format to our internal Client interface
          return {
            id: data.Id,
            name: data.RazonSocial,
            industry: data.Sector,
            status: data.Estado,
            lastContact: data.UltimoContacto,
            accountManager: data.Comercial,
            revenue: data.Facturacion
          };
        }
      } catch (error) {
        console.error("CRM Connection Failed:", error);
      }
    }
    */

    // FALLBACK / MOCK
    await new Promise(resolve => setTimeout(resolve, 300));
    return this.clients.find(c => c.name.toLowerCase().includes(name.toLowerCase()));
  }

  async getAllClients(): Promise<Client[]> {
    return this.clients;
  }

  // --- EMAIL INTEGRATION ---
  async getRecentEmails(clientName: string): Promise<EmailThread[]> {
    console.log(`[Email Integration] Fetching threads for: ${clientName}`);
    
    // REAL IMPLEMENTATION: Would connect to Gmail/Outlook API
    // Requires OAuth2 flow which is complex for a frontend-only demo.
    
    // MOCK
    if (clientName.toLowerCase().includes('technova')) {
      return this.emails.filter(e => e.sender.includes('technova'));
    }
    if (clientName.toLowerCase().includes('greenleaf')) {
      return this.emails.filter(e => e.sender.includes('greenleaf'));
    }
    return [];
  }

  // --- KNOWLEDGE BASE / NOTEBOOK LM REPLACEMENT ---
  // NOTE: NotebookLM does NOT have a public API. 
  // We simulate this using our own document store which Gemini reads via RAG.
  async searchKnowledgeBase(query: string, clientContext?: string): Promise<KnowledgeDocument[]> {
    console.log(`[RAG Integration] Searching vector store for: "${query}" with context: ${clientContext}`);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    let results = this.documents;

    if (clientContext) {
      const client = await this.getClientByName(clientContext);
      if (client) {
        results = results.filter(d => d.clientId === client.id || d.clientId === null);
      }
    }

    return results.filter(d => 
      d.content.toLowerCase().includes(query.toLowerCase()) || 
      d.title.toLowerCase().includes(query.toLowerCase())
    );
  }

  async uploadDocument(file: File, clientName: string | null): Promise<boolean> {
    console.log(`[Ingestion] Processing file: ${file.name} for client: ${clientName}`);
    
    // 1. Resolve Client ID
    let clientId: string | null = null;
    if (clientName) {
      const client = await this.getClientByName(clientName);
      if (client) clientId = client.id;
    }

    // 2. REAL IMPLEMENTATION: Gemini File API (This is the NotebookLM alternative)
    // In a production app, you would upload this file to the Google GenAI File API
    // enabling the model to "read" it directly.
    /*
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    // Upload logic requires backend usually to handle streams securely, 
    // but here we simulate the ingestion into our local context.
    */

    // 3. SIMULATION (Local Store)
    const mockContent = `Content ingested from ${file.name}. This document contains important details regarding ${clientName || 'general business'}. (Real file content reading requires PDF parsing lib)`;

    const newDoc: KnowledgeDocument = {
      id: `doc_${Date.now()}`,
      clientId,
      title: file.name,
      type: 'TEXT',
      content: mockContent,
      dateUploaded: new Date().toISOString()
    };

    this.documents.push(newDoc);
    return true;
  }
}

export const dataService = new DataManager();
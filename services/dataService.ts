import { Client, EmailThread, KnowledgeDocument } from '../types';
import { MOCK_CLIENTS_INITIAL, MOCK_EMAILS_INITIAL, MOCK_KNOWLEDGE_INITIAL } from '../constants';

// --- CONFIGURATION ---
// TODO: Replace these with your actual keys/endpoints when available
const CRM_API_URL = "https://crm.ahora.es/webapi"; // Base URL provided
const CRM_API_TOKEN = import.meta.env.VITE_CRM_TOKEN || ""; // Needs to be set in environment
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
  private notebookCache: any[] = [];

  async searchKnowledgeBase(query: string, clientContext?: string): Promise<KnowledgeDocument[]> {
    console.log(`[RAG Integration] Searching NotebookLM via Bridge: "${query}" for context: ${clientContext}`);

    try {
      // 1. Resolve Notebook ID if context is provided
      let targetNotebookId: string | null = null;

      if (clientContext) {
        // Refresh cache if empty or try to find
        if (this.notebookCache.length === 0) {
          const lbResponse = await fetch("http://localhost:8002/notebooks");
          const lbData = await lbResponse.json();
          this.notebookCache = lbData.result?.notebooks || [];
        }

        const notebook = this.notebookCache.find(n =>
          n.title.toLowerCase().includes(clientContext.toLowerCase()) ||
          clientContext.toLowerCase().includes(n.title.toLowerCase())
        );

        if (notebook) {
          targetNotebookId = notebook.notebook_id;
          console.log(`[RAG] Resolved ${clientContext} to ID: ${targetNotebookId}`);
        }
      }

      // If no ID resolved and we have a context, we might still try without it or fail gracefully
      // but the MCP notebook_query REQUIRES notebook_id if it's not the default one.
      // Actually, the MCP notebook_query ALWAYS requires notebook_id.

      if (!targetNotebookId) {
        // Fallback: Get the first notebook if none specified/found
        if (this.notebookCache.length === 0) {
          const lbResponse = await fetch("http://localhost:8002/notebooks");
          const lbData = await lbResponse.json();
          this.notebookCache = lbData.result?.notebooks || [];
        }
        if (this.notebookCache.length > 0) {
          targetNotebookId = this.notebookCache[0].notebook_id;
          console.log(`[RAG] Using default notebook: ${this.notebookCache[0].title}`);
        }
      }

      if (!targetNotebookId) {
        throw new Error("No notebooks found to query.");
      }

      const response = await fetch("http://localhost:8002/call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "notebook_query",
          arguments: {
            query: query,
            notebook_id: targetNotebookId
          }
        })
      });

      if (response.ok) {
        const data = await response.json();
        const mcpResult = data.result;

        let extractedText = "No info found.";

        if (typeof mcpResult === 'string') {
          extractedText = mcpResult;
        } else if (mcpResult?.text) {
          extractedText = mcpResult.text;
        } else if (mcpResult?.content?.[0]?.text) {
          extractedText = mcpResult.content[0].text;
        } else if (mcpResult?.answer) {
          extractedText = mcpResult.answer;
        }

        // OPTIMIZATION: Truncate very long documents to save tokens in the prompt
        const trimmedText = extractedText.length > 3000 ?
          extractedText.substring(0, 3000) + "... [Content Truncated for token efficiency]" :
          extractedText;

        return [{
          id: `rag_${Date.now()}`,
          clientId: null,
          title: "NotebookLM Response",
          type: 'TEXT',
          content: trimmedText,
          dateUploaded: new Date().toISOString()
        }];
      }
    } catch (error) {
      console.error("Bridge Connection Failed:", error);
    }

    // FALLBACK
    await new Promise(resolve => setTimeout(resolve, 500));
    return this.documents.filter(d =>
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
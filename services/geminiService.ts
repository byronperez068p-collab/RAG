import { GoogleGenerativeAI } from "@google/generative-ai";
import { dataService } from "./dataService";

// 1. Define Tools (Function Declarations)
const getClientDetailsTool = {
  name: "getClientDetails",
  description: "Retrieve full client details from the CRM including revenue, status, and account manager.",
  parameters: {
    type: "OBJECT",
    properties: {
      clientName: {
        type: "STRING",
        description: "The name of the client to search for."
      }
    },
    required: ["clientName"]
  }
};

const getRecentEmailsTool = {
  name: "getRecentEmails",
  description: "Fetch recent email threads associated with a client to understand recent sentiment and agreements.",
  parameters: {
    type: "OBJECT",
    properties: {
      clientName: {
        type: "STRING",
        description: "The name of the client."
      }
    },
    required: ["clientName"]
  }
};

const searchKnowledgeBaseTool = {
  name: "searchKnowledgeBase",
  description: "Search and QUERY the live NotebookLM knowledge base. Use this for ANY question about client documents, summaries, context, proposals, or specific data stored in notebooks. If asked for 'context' or 'summary', provide a broad query like 'Resumen general del contenido'.",
  parameters: {
    type: "OBJECT",
    properties: {
      query: {
        type: "STRING",
        description: "The search or summary query (e.g. 'Resumen de este cuaderno', 'Lista de proyectos')."
      },
      clientName: {
        type: "STRING",
        description: "The name of the notebook or client to filter by (Crucial: use names from listNotebooks)."
      }
    },
    required: ["query"]
  }
};

const listNotebooksTool = {
  name: "listNotebooks",
  description: "List ALL notebooks currently active in your account. This is a LIVE connection; if a notebook is added in NotebookLM, it will appear here instantly.",
  parameters: {
    type: "OBJECT",
    properties: {},
  }
};

const getNotebookSourcesTool = {
  name: "getNotebookSources",
  description: "List the names and IDs of all source files (PDFs, docs, etc.) contained within a specific notebook. Use this to know exactly what info is available.",
  parameters: {
    type: "OBJECT",
    properties: {
      notebook_id: {
        type: "STRING",
        description: "The ID of the notebook (get this from listNotebooks)."
      }
    },
    required: ["notebook_id"]
  }
};

const tools = [{
  functionDeclarations: [getClientDetailsTool, getRecentEmailsTool, searchKnowledgeBaseTool, listNotebooksTool, getNotebookSourcesTool]
}];

// 2. Initialize Service
class AIProcessor {
  private ai: GoogleGenerativeAI;
  private modelName = "gemini-2.5-flash";

  constructor() {
    this.ai = null as any;
  }

  private getClient(): GoogleGenerativeAI {
    if (this.ai) return this.ai;

    const apiKey = import.meta.env.VITE_GEMINI_API_KEY || "";
    if (!apiKey) {
      throw new Error("VITE_GEMINI_API_KEY is not defined. Please add it to your .env file.");
    }

    this.ai = new GoogleGenerativeAI(apiKey);
    return this.ai;
  }

  async generateResponse(
    history: { role: string; parts: { text: string }[] }[],
    newMessage: string
  ): Promise<{ text: string; toolCalls: any[] }> {

    // OPTIMIZATION: Sliding window for history to save tokens
    const MAX_HISTORY_MESSAGES = 10;
    const trimmedHistory = history.slice(-MAX_HISTORY_MESSAGES);

    const systemInstruction = `
      You are Nexus, a Client Intelligence Assistant. LIVE access to NotebookLM via MCP Bridge.
      MISSION: Provide NotebookLM-level synthesis.
      TOOLS: listNotebooks (IDs), getNotebookSources (files), searchKnowledgeBase (query).
      RULE: Use getNotebookSources before queries if unsure of content. Cross-reference CRM/Email. Professional & Concise.
    `;

    const aiClient = this.getClient();
    const model = aiClient.getGenerativeModel({
      model: this.modelName,
      systemInstruction: {
        role: "system",
        parts: [{ text: systemInstruction.trim() }]
      },
      tools: tools as any,
    });

    const chat = model.startChat({
      history: trimmedHistory as any,
    });

    // Send message and handle potential function calls loop
    let result = await chat.sendMessage(newMessage);
    let finalResponse = "";
    const executedTools: any[] = [];

    // Loop to handle function calls (Agentic behavior)
    while (result.response.candidates?.[0]?.content?.parts?.some(p => p.functionCall)) {
      const toolResponseParts: any[] = [];
      const functionCalls = result.response.candidates[0].content.parts.filter(p => p.functionCall);

      for (const part of functionCalls) {
        const call = part.functionCall!;
        executedTools.push(call);
        console.log(`[AI Agent] Invoking tool: ${call.name}`);

        let functionResult;

        try {
          switch (call.name) {
            case "getClientDetails":
              functionResult = await dataService.getClientByName((call.args as any).clientName);
              break;
            case "getRecentEmails":
              functionResult = await dataService.getRecentEmails((call.args as any).clientName);
              break;
            case "searchKnowledgeBase":
              functionResult = await dataService.searchKnowledgeBase((call.args as any).query, (call.args as any).clientName);
              break;
            case "listNotebooks":
              const lbResponse = await fetch("http://localhost:8002/notebooks");
              const mcpData = await lbResponse.json();
              functionResult = mcpData.result || mcpData;
              break;
            case "getNotebookSources":
              const gsResponse = await fetch("http://localhost:8002/call", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  name: "notebook_get",
                  arguments: { notebook_id: (call.args as any).notebook_id }
                })
              });
              const gsData = await gsResponse.json();
              functionResult = gsData.result || gsData;
              break;
            default:
              functionResult = { error: "Unknown tool" };
          }
        } catch (e) {
          functionResult = { error: "Failed to execute tool" };
        }

        toolResponseParts.push({
          functionResponse: {
            name: call.name,
            response: { result: functionResult || "No data found." }
          }
        });
      }

      // Send tool results back to model
      result = await chat.sendMessage(toolResponseParts);
    }

    finalResponse = result.response.text();

    return {
      text: finalResponse,
      toolCalls: executedTools
    };
  }
}

export const aiService = new AIProcessor();
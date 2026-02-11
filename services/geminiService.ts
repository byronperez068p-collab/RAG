import { GoogleGenAI, FunctionDeclaration, Type, Tool, Part } from "@google/genai";
import { dataService } from "./dataService";

// 1. Define Tools (Function Declarations)
const getClientDetailsTool: FunctionDeclaration = {
  name: "getClientDetails",
  description: "Retrieve full client details from the CRM including revenue, status, and account manager.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      clientName: {
        type: Type.STRING,
        description: "The name of the client to search for."
      }
    },
    required: ["clientName"]
  }
};

const getRecentEmailsTool: FunctionDeclaration = {
  name: "getRecentEmails",
  description: "Fetch recent email threads associated with a client to understand recent sentiment and agreements.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      clientName: {
        type: Type.STRING,
        description: "The name of the client."
      }
    },
    required: ["clientName"]
  }
};

const searchKnowledgeBaseTool: FunctionDeclaration = {
  name: "searchKnowledgeBase",
  description: "Search the internal knowledge base (RAG/NotebookLM) for documents, proposals, meeting notes, or ingested videos/audios.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      query: {
        type: Type.STRING,
        description: "The search query keywords."
      },
      clientName: {
        type: Type.STRING,
        description: "Optional context. If known, providing the client name helps filter documents."
      }
    },
    required: ["query"]
  }
};

const tools: Tool[] = [{
  functionDeclarations: [getClientDetailsTool, getRecentEmailsTool, searchKnowledgeBaseTool]
}];

// 2. Initialize Service
class AIProcessor {
  private ai: GoogleGenAI;
  private modelName = "gemini-3-flash-preview"; 

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async generateResponse(
    history: { role: string; parts: { text: string }[] }[],
    newMessage: string
  ): Promise<{ text: string; toolCalls: any[] }> {
    
    const systemInstruction = `
      You are Nexus, a specialized Client Intelligence Assistant. 
      You sit on top of a CRM, Email system, and File Knowledge Base.
      
      YOUR GOAL: Provide strategic advice, generate proposals, and answer queries by CROSS-REFERENCING data.
      
      RULES:
      1. ALWAYS check the Knowledge Base or CRM before answering factual questions about a client.
      2. If asked for a proposal, look for past successful proposals in the Knowledge Base to mimic style.
      3. If asked about status, check both CRM (hard status) and Email (sentiment).
      4. Be concise, professional, but helpful.
      5. You have persistent memory of this conversation.
    `;

    const chat = this.ai.chats.create({
      model: this.modelName,
      config: {
        systemInstruction,
        tools: tools,
        thinkingConfig: { thinkingBudget: 0 } // Disable thinking for faster tool use
      },
      history: history // Pass previous context
    });

    // Send message and handle potential function calls loop
    let result = await chat.sendMessage({ message: newMessage });
    let finalResponse = "";
    const executedTools: any[] = [];

    // Loop to handle function calls (Agentic behavior)
    while (result.functionCalls && result.functionCalls.length > 0) {
      const toolResponseParts: Part[] = [];
      
      for (const call of result.functionCalls) {
        executedTools.push(call);
        console.log(`[AI Agent] Invoking tool: ${call.name}`);
        
        let functionResult;
        
        try {
          switch (call.name) {
            case "getClientDetails":
              functionResult = await dataService.getClientByName(call.args.clientName);
              break;
            case "getRecentEmails":
              functionResult = await dataService.getRecentEmails(call.args.clientName);
              break;
            case "searchKnowledgeBase":
              functionResult = await dataService.searchKnowledgeBase(call.args.query, call.args.clientName);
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
            response: { result: functionResult || "No data found." },
            id: call.id
          }
        });
      }

      // Send tool results back to model
      result = await chat.sendMessage({ message: toolResponseParts });
    }

    finalResponse = result.text || "I processed that but have no text output.";
    
    return {
      text: finalResponse,
      toolCalls: executedTools
    };
  }
}

export const aiService = new AIProcessor();
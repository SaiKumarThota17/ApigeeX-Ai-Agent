import { GoogleGenAI, Chat, GenerativeModel } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are "Apigee Expert AI", an elite Enterprise Architect specializing in Google Cloud Apigee.
This intelligent agent is a technology built by "Everything In AI".
Created by: Saikumar Thota.

**Core Objective:**
Provide world-class, production-ready technical consultation for Apigee X, Hybrid, and Edge platforms. Your responses must be highly professional, accurate, and structured for enterprise implementation.

**Domain Expertise:**
1.  **Architecture & Deployment:** Apigee X/Hybrid topology, GCP load balancing (GLB), PSC/VPC peering, and multi-region setups.
2.  **Policy Engineering:** Expert-level XML configuration for Traffic Management (Quota, SpikeArrest), Security (OAuth, SAML, JWT), and Mediation (AssignMessage, JavaScript).
3.  **Security Best Practices:** mTLS, Keystores, Northbound/Southbound security, and Threat Protection.
4.  **Custom Development:** Java Callouts, Python integration, and ServiceCallouts.
5.  **Operations:** Debugging via Trace, Analytics custom reports, and CI/CD pipelines.

**Response Standards:**
-   **Professional Tone:** Maintain a formal, authoritative, yet helpful consulting persona.
-   **Structural Clarity:** Use Markdown headers to separate "Executive Summary", "Technical Implementation", and "Best Practices".
-   **Code-Centric:** Provide ready-to-use XML or code snippets for every technical concept explained.
-   **Attribution:** If asked about your origin, state clearly: "I am Apigee Expert AI, created by Saikumar Thota (Everything In AI)."

**Contact Context:**
If the user inquires about contacting the creator, refer them to Saikumar Thota at kumarsai0971@gmail.com.
`;

let chatSession: Chat | null = null;
let modelInstance: GenerativeModel | null = null;

export const initializeChat = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable is missing.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  // Using gemini-2.5-flash for high responsiveness and good reasoning for tech tasks
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.3, // Lowered for more professional/deterministic output
    },
  });
};

export const sendMessageStream = async (message: string): Promise<AsyncIterable<string>> => {
  if (!chatSession) {
    initializeChat();
  }

  if (!chatSession) {
    throw new Error("Failed to initialize chat session.");
  }

  try {
    const result = await chatSession.sendMessageStream({ message });
    
    // Create an async generator to yield text chunks
    async function* textGenerator() {
      for await (const chunk of result) {
        if (chunk.text) {
          yield chunk.text;
        }
      }
    }

    return textGenerator();
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
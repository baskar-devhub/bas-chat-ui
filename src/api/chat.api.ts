import type { LLMProvider, LLMResponse } from "../types/chat";

//NOTE: When working with VITE you have to follow the env name starts with VITE_ otherwise it won't be accessible in the code. https://vitejs.dev/guide/env-and-mode.html#env-variables
const API_URL = import.meta.env.VITE_API_URL; //process.env.REACT_APP_API_URL || "http://localhost:5000";


export async function sendMessageToLLM(message: string, provider?: LLMProvider): Promise<LLMResponse> {
  
  console.log("API_URL:", API_URL);

  const response = await fetch(`${API_URL}/api/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message  ,
                           provider , // openai | gemini | ollama
                         }),
  });

  if (!response.ok) {
    let errorMessage = "Something went wrong";

    try {
      const errorData = await response.json();
      errorMessage = errorData?.error || errorData?.message || errorMessage;
    } catch {
      errorMessage = "Server error occured";
    }
    throw new Error(errorMessage);
  }

  return response.json() as Promise<LLMResponse>;
}

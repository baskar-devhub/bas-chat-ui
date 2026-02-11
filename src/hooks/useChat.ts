import { useState, useCallback } from "react";
import type { Message,LLMProvider } from "../types/chat";
import { sendMessageToLLM } from "../api/chat.api";

const DEFAULT_PROVIDER = import.meta.env.VITE_LLM_PROVIDER || "openai";

export const useChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(async (usrmsg: string,provider?: LLMProvider) => {
    if (!usrmsg.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      message: usrmsg,
      sender: "user",
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);
    setError(null);

    try {
      //const response = await sendMessageToLLM(usrmsg);
        const response = await sendMessageToLLM(usrmsg, provider);

      const botMessage: Message = {
        id: Date.now() + 1,
        message: response.reply,
        sender: "bot",
      };

      setMessages((prev) => [...prev, botMessage]);

    } catch (err: unknown) {
      console.error("sendMessage failed:", err);

      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred");
      }

    } finally {
      setLoading(false);
    }
  }, []);

  return {
    messages,
    loading,
    error,
    sendMessage,
  };
};
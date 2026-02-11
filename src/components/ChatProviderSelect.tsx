import React from "react";
import type { LLMProvider } from "../types/chat";

interface Props {
  provider: LLMProvider;
  onChange: (provider: LLMProvider) => void;
}

const ChatProviderSelect: React.FC<Props> = ({ provider, onChange }) => {
  return (
   <div className="absolute top-3 right-4 flex items-center gap-2 text-xs text-gray-600 dark:text-gray-300">
      <span className="font-medium">LLM1:</span>


     <select
        value={provider}
        onChange={(e) => onChange(e.target.value as LLMProvider)}
        className="
          px-2 py-1
          text-xs
          rounded-md
          border border-gray-300
          bg-white
          dark:bg-gray-700 dark:border-gray-600 dark:text-white
          focus:outline-none focus:ring-1 focus:ring-teal-500
        " 
      > 
        <option value="openai">OpenAI</option>
        <option value="gemini">Gemini</option>
        <option value="ollama">Ollama</option>
      </select>
    </div>
  );
};

export default ChatProviderSelect;
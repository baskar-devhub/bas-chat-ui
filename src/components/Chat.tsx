import React, { useState } from "react";
import { useChat } from "../hooks/useChat";
import ChatHeader from "./ChatHeader";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";
import ChatProviderSelect from "./ChatProviderSelect";


const Chat: React.FC = () => {

  const { messages, loading, error, sendMessage } = useChat();

  const [provider, setProvider] = useState(import.meta.env.VITE_LLM_PROVIDER || "openai");

  return (
    <div className="h-screen w-screen flex items-center justify-center sm:p-4 font-sans bg-gray-100 dark:bg-gray-900">
      <div className="flex flex-col h-full w-full max-w-2xl sm:max-h-[90%] shadow-2xl overflow-hidden sm:rounded-3xl bg-white dark:bg-gray-800">
        {/* Header */}
        <ChatHeader />

        <ChatProviderSelect provider={provider} onChange={setProvider} />

        {/* Chat History */}
        <ChatMessages messages={messages} loading={loading} />


        {/* Input Form */}
         {/* <ChatInput sendMessage={sendMessage} loading={loading} error={error} />  */}
        <ChatInput sendMessage={(msg) => sendMessage(msg, provider)} loading={loading} error={error} />
      </div>
    </div>
  );
};

export default Chat;

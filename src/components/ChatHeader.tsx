import type { LLMProvider } from "../types/chat";
import ChatProviderSelect from "./ChatProviderSelect";


interface Props {
  provider: LLMProvider;
  onProviderChange: (provider: LLMProvider) => void;
}

const ChatHeader = () => {
//const ChatHeader: React.FC<Props> = ({ provider, onProviderChange }) => {
  return (
    //teal -> orange
    //bi-chat-dots-fill -> bi-robot
    // <i className="bi bi-robot text-orange-700 dark:text-orange-600  text-3xl md:text-4xl mr-4"></i>
   
   <header className="flex items-center p-4 border-b border-gray-200 dark:border-gray-700">  
     <i className="bi bi-robot text-orange-600 dark:text-orange-500 text-3xl md:text-4xl mr-4 animate-pulse"></i>
      <div>
        <h1 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white">
          Baskar AI Chat
        </h1>
        <p className="text-sm md:text-base text-gray-400">Your AI assistant</p>
      </div>

       
    </header>
  );
};

export default ChatHeader;

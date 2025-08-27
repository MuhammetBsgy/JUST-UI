import Sidebar from "./components/Sidebar";
import ChatInterface from "./components/ChatInterface";
import FeatureCards from "./components/FeatureCards";
import ChatInput from "./components/ChatInput";

export default function App() {
  return (
    <div className="h-screen flex bg-white">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Chat Interface */}
        <div className="flex-1 flex flex-col">
          <ChatInterface />

          {/* Feature Cards */}
          <div className="px-8 pb-8">
            <FeatureCards />
          </div>
        </div>

        {/* Chat Input */}
        <ChatInput />
      </div>
    </div>
  );
}
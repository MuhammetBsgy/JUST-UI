import { useState } from 'react';
import { Send, Paperclip, Mic } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export default function ChatInput() {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim()) {
      // Handle sending message
      console.log('Sending message:', message);
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t border-gray-200 bg-white p-4">
      <div className="max-w-4xl mx-auto">
        <div className="relative flex items-center space-x-2">
          <div className="flex-1 relative">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Stel uw technische vraag..."
              className="pr-20 bg-gray-50 border-gray-200 focus:border-emerald-300 focus:ring-emerald-200"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center space-x-1">
              <Button variant="ghost" size="sm" className="w-8 h-8 p-0 text-gray-500 hover:text-gray-700">
                <Paperclip className="w-4 h-4" />
              </Button>
              <div className="text-gray-300">|</div>
              <Button variant="ghost" size="sm" className="w-8 h-8 p-0 text-gray-500 hover:text-gray-700">
                <span className="text-xs">Tools</span>
              </Button>
            </div>
          </div>
          <Button
            onClick={handleSend}
            disabled={!message.trim()}
            className="w-10 h-10 p-0 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="w-10 h-10 p-0 text-gray-500 hover:text-gray-700">
            <Mic className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
import { Plus, MessageSquare, Clock, Bookmark, Settings } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';

export default function Sidebar() {
  return (
    <div className="w-16 bg-white border-r border-gray-200 flex flex-col items-center py-4 space-y-4">
      {/* Logo/Avatar at top */}
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center">
        <span className="text-white text-sm font-medium">M</span>
      </div>
      
      <div className="w-8 h-px bg-gray-200"></div>
      
      {/* Navigation icons */}
      <div className="flex flex-col space-y-3">
        <Button variant="ghost" size="sm" className="w-10 h-10 p-0 text-gray-600 hover:text-gray-900 hover:bg-gray-100">
          <Plus className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="sm" className="w-10 h-10 p-0 text-gray-600 hover:text-gray-900 hover:bg-gray-100">
          <MessageSquare className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="sm" className="w-10 h-10 p-0 text-gray-600 hover:text-gray-900 hover:bg-gray-100">
          <Clock className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="sm" className="w-10 h-10 p-0 text-gray-600 hover:text-gray-900 hover:bg-gray-100">
          <Bookmark className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="sm" className="w-10 h-10 p-0 text-gray-600 hover:text-gray-900 hover:bg-gray-100">
          <Settings className="w-5 h-5" />
        </Button>
      </div>
      
      {/* User avatar at bottom */}
      <div className="flex-1"></div>
      <Avatar className="w-8 h-8">
        <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" />
        <AvatarFallback>U</AvatarFallback>
      </Avatar>
    </div>
  );
}
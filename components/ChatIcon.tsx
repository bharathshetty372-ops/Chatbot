import React from 'react';

interface ChatIconProps {
  onClick: () => void;
  isOpen: boolean;
}

const ChatIcon: React.FC<ChatIconProps> = ({ onClick, isOpen }) => {
  return (
    <button
      onClick={onClick}
      className={`fixed bottom-6 right-6 lg:bottom-8 lg:right-8 bg-gradient-to-br from-amber-500 to-orange-600 text-white p-4 rounded-full shadow-lg hover:from-amber-600 hover:to-orange-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-opacity-50 transition-all duration-300 transform ${isOpen ? 'rotate-180 scale-110' : 'hover:scale-110 animate-pulse-custom'}`}
      aria-label={isOpen ? "Close chat" : "Open chat"}
    >
      <div className="relative h-8 w-8">
        {/* Chat Icon */}
        <svg xmlns="http://www.w3.org/2000/svg" className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`} viewBox="0 0 24 24" fill="currentColor">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z"/>
        </svg>
        {/* Close Icon */}
        <svg xmlns="http://www.w3.org/2000/svg" className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
      </div>
    </button>
  );
};

export default ChatIcon;
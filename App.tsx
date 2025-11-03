import React, { useState } from 'react';
import Chatbot from './components/Chatbot';
import ChatIcon from './components/ChatIcon';

const App: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isChatVisible, setIsChatVisible] = useState(false);

  const openChat = () => {
    setIsChatOpen(true);
    setTimeout(() => setIsChatVisible(true), 10);
  };

  const closeChat = () => {
    setIsChatVisible(false);
    setTimeout(() => setIsChatOpen(false), 300); // Corresponds to animation duration
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans flex flex-col">
      <header className="border-b border-gray-700/50 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex justify-center items-center">
          <div>
            <h1 className="text-4xl font-bold text-center animate-shimmer">ಕನ್ನಡ ಚಿತ್ರರಂಗದ ವೈಭವ</h1>
            <p className="text-center text-lg mt-1 text-gray-400">The Glory of Kannada Cinema</p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12 flex-grow flex items-center justify-center">
        <div className="text-center opacity-0 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          <h2 className="text-5xl font-extrabold text-white mb-4">
            Welcome!
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Explore the legacy of Dr. Rajkumar and the golden era of Kannada cinema. Click the chat icon in the bottom-right corner to ask our AI expert, CineGuru, anything!
          </p>
        </div>
      </main>

      <footer className="py-8 bg-black/30 text-center text-gray-500 opacity-0 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <p>A humble tribute to Annavru and the golden era of Kannada Cinema.</p>
      </footer>

      <ChatIcon onClick={() => (isChatOpen ? closeChat() : openChat())} isOpen={isChatOpen} />
      {isChatOpen && <Chatbot onClose={closeChat} isVisible={isChatVisible} />}
    </div>
  );
};

export default App;
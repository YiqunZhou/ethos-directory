import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChatMessage } from '../types';
import { ChevronLeft, X } from 'lucide-react';

interface SidebarProps {
  onSendMessage: (msg: string) => void;
  chatHistory: ChatMessage[];
}

const MOCK_HISTORY = [
  { id: 'h1', title: 'Fabric for t-Shirt' },
  { id: 'h2', title: 'Chips for radio' },
];

const CHAT_CONTENT = [
  "APY means Annual Percentage Yield",
  "** Your mobile carrier's message and data rates may apply.",
  "1 This account can only be opened online. It cannot be opened at an Amalgamated Bank branch.",
  "2 New money is required to open an account. New money is defined as deposits not previously held by Amalgamated Bank.",
  "3 The Federal Deposit Insurance Corporation (FDIC) grants deposit insurance of $250,000 per account title. You may also qualify for more than $250,000 in FDIC coverage at Amalgamated Bank if you have single accounts, joint accounts, Individual Retirement Accounts and trust accounts.",
  "4 Additional information about our services and vendor network can be found in our newsletter or by contacting support directly.",
  "5 We prioritize sustainable manufacturing processes across all our partners.",
  "6 Quality assurance is guaranteed for all vendors listed in our directory."
];

export const Sidebar: React.FC<SidebarProps> = ({ onSendMessage, chatHistory }) => {
  const [input, setInput] = useState('');
  const [sidebarView, setSidebarView] = useState<'ask' | 'history'>('ask');
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSendMessage(input);
      setInput('');
    }
  };

  const handleHistoryClick = () => {
    setSidebarView('history');
    setSelectedChatId(null);
  };

  const handleBackToAsk = () => {
    setSidebarView('ask');
    setSelectedChatId(null);
  };

  return (
    <div className="w-[30%] h-full border-r border-black flex flex-col p-8 bg-white overflow-hidden">
      {/* Logo */}
      <div className="mb-16">
        <h1 
          className="text-8xl font-black tracking-tighter leading-none flex flex-col cursor-pointer"
          onClick={handleBackToAsk}
        >
          <span>ETH</span>
          <span className="flex items-center">
            <span>OS</span>
            <span className="text-2xl align-top ml-1">©</span>
          </span>
        </h1>
      </div>

      <div className="flex-1 flex flex-col relative overflow-hidden">
        {/* Ask View */}
        <AnimatePresence mode="wait">
          {sidebarView === 'ask' && (
            <motion.div
              key="ask-view"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col gap-12"
            >
              <div className="flex flex-col gap-6">
                <h2 className="text-4xl font-bold leading-tight tracking-tight">
                  Ask to find the perfect manufacturers/vendors for you.
                </h2>

                <form onSubmit={handleSubmit} className="relative">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="What's on your mind?"
                    className="w-full h-16 px-6 rounded-full border border-black text-lg placeholder:text-gray-400 focus:outline-none"
                  />
                </form>
              </div>
            </motion.div>
          )}

          {/* History View */}
          {sidebarView === 'history' && (
            <motion.div
              key="history-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="flex flex-col gap-8 h-full overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {selectedChatId && (
                    <button 
                      onClick={() => setSelectedChatId(null)}
                      className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      <ChevronLeft size={24} />
                    </button>
                  )}
                  <h3 className="text-4xl font-bold">Chat History</h3>
                </div>
                <button 
                  onClick={handleBackToAsk}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  title="Back to Ask"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-auto pr-2 custom-scrollbar">
                {!selectedChatId ? (
                  <div className="flex flex-col gap-4">
                    {MOCK_HISTORY.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setSelectedChatId(item.id)}
                        className="w-full p-6 border border-black rounded-full text-left text-xl font-bold hover:bg-gray-50 transition-colors"
                      >
                        {item.title}
                      </button>
                    ))}
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-8 border border-black rounded-[40px] bg-white flex flex-col gap-4 text-sm leading-relaxed"
                  >
                    {CHAT_CONTENT.map((text, i) => (
                      <p key={i}>{text}</p>
                    ))}
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Chat History Header at bottom when in Ask view */}
        {sidebarView === 'ask' && (
          <motion.div
            layoutId="history-header"
            className="absolute bottom-0 left-0 w-full"
          >
            <button
              onClick={handleHistoryClick}
              className="text-4xl font-bold hover:text-gray-600 transition-colors"
            >
              Chat History
            </button>
          </motion.div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-12 flex justify-between text-xs text-gray-500 uppercase tracking-widest font-medium">
        <button className="hover:text-black">About</button>
        <button className="hover:text-black">Newsletter</button>
        <button className="hover:text-black">Policy</button>
      </div>
    </div>
  );
};

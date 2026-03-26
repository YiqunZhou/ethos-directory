import React, { useState, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { VendorList } from './components/VendorList';
import { VendorDetail } from './components/VendorDetail';
import { MOCK_VENDORS } from './data/vendors';
import { Vendor, ChatMessage } from './types';
import { GoogleGenAI } from "@google/genai";

export default function App() {
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('');
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);

  const filteredVendors = useMemo(() => {
    return MOCK_VENDORS.filter((v) => {
      const matchesSearch = v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          v.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === '' || v.material === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const handleSendMessage = async (content: string) => {
    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content };
    setChatHistory(prev => [...prev, userMsg]);

    try {
      // Vite uses import.meta.env for environment variables
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `The user is asking about ecommerce vendors. Context: We have vendors like Amalgamated Bank, Precision Metals, Global Fabricators. User said: "${content}". Provide a helpful, concise response in the style of a professional directory assistant.`,
      });

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.text || "I'm sorry, I couldn't process that request."
      };
      setChatHistory(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error("AI Error:", error);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I'm having trouble connecting to my AI brain right now. Please try again later."
      };
      setChatHistory(prev => [...prev, errorMsg]);
    }
  };

  return (
    <div className="flex h-screen w-full bg-white text-black font-sans selection:bg-black selection:text-white overflow-hidden">
      {/* Left Sidebar */}
      <Sidebar onSendMessage={handleSendMessage} chatHistory={chatHistory} />

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        <Header
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />
        
        <VendorList
          vendors={filteredVendors}
          onSelectVendor={setSelectedVendor}
          selectedVendorId={selectedVendor?.id}
        />

        {/* Detail Panel */}
        <VendorDetail
          vendor={selectedVendor}
          onClose={() => setSelectedVendor(null)}
        />
      </main>
    </div>
  );
}

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronDown } from 'lucide-react';
import { Vendor, Product } from '../types';

interface VendorDetailProps {
  vendor: Vendor | null;
  onClose: () => void;
}

type Tab = 'product' | 'service' | 'material';

export const VendorDetail: React.FC<VendorDetailProps> = ({ vendor, onClose }) => {
  const [activeTab, setActiveTab] = useState<Tab | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isQuoteFormOpen, setIsQuoteFormOpen] = useState(false);

  if (!vendor) return null;

  const handleTabClick = (tab: Tab) => {
    setActiveTab(tab);
    setSelectedProduct(null);
    setIsQuoteFormOpen(false);
  };

  const handleBack = () => {
    if (isQuoteFormOpen) {
      setIsQuoteFormOpen(false);
    } else if (selectedProduct) {
      setSelectedProduct(null);
    } else {
      setActiveTab(null);
    }
  };

  const closeAll = () => {
    setActiveTab(null);
    setSelectedProduct(null);
    setIsQuoteFormOpen(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {vendor && (
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 200 }}
          className="fixed top-0 right-0 w-[60%] h-full bg-white border-l border-black z-50 overflow-auto flex flex-col"
        >
          {/* Header */}
          {!isQuoteFormOpen && (
            <>
              <div className="p-12 flex justify-between items-start">
                <div className="flex flex-col gap-2 max-w-[65%]">
                  <h2 className="text-7xl font-black tracking-tighter leading-none">{vendor.name}</h2>
                  <p className="text-sm leading-relaxed mt-6 font-medium">{vendor.description}</p>
                  <div className="mt-6 flex flex-col gap-1 font-bold text-lg">
                    <a href={`https://${vendor.website}`} target="_blank" rel="noreferrer" className="hover:underline">
                      {vendor.website}
                    </a>
                    <span>{vendor.certificate}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-12">
                  <button onClick={closeAll} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <X size={48} strokeWidth={2.5} />
                  </button>
                  <div className="w-64 h-32 bg-black flex items-center justify-center p-6">
                    <span className="text-white font-serif italic text-3xl">campanylogo</span>
                  </div>
                </div>
              </div>

              {/* 3 Blocks */}
              <div className="px-12 grid grid-cols-3 gap-6">
                <TabBlock 
                  label="product" 
                  isActive={activeTab === 'product'} 
                  onClick={() => handleTabClick('product')}
                  image="https://picsum.photos/seed/prod/800/1000"
                />
                <TabBlock 
                  label="service" 
                  isActive={activeTab === 'service'} 
                  onClick={() => handleTabClick('service')}
                  image="https://picsum.photos/seed/serv/800/1000"
                />
                <TabBlock 
                  label="material" 
                  isActive={activeTab === 'material'} 
                  onClick={() => handleTabClick('material')}
                  image="https://picsum.photos/seed/mat/800/1000"
                />
              </div>
            </>
          )}

          {/* Content Area */}
          <div className={`flex-1 px-12 ${isQuoteFormOpen ? 'py-12' : 'py-16'} bg-white min-h-[500px]`}>
            <AnimatePresence mode="wait">
              {isQuoteFormOpen ? (
                <motion.div
                  key="quote-form-full"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="flex flex-col gap-8 max-w-4xl mx-auto w-full"
                >
                  <div className="flex justify-end">
                    <button 
                      onClick={() => setIsQuoteFormOpen(false)}
                      className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      <X size={48} strokeWidth={2.5} />
                    </button>
                  </div>

                  <div className="flex flex-col gap-6">
                    {/* Customer Name */}
                    <div className="flex flex-col gap-1">
                      <label className="text-xl font-bold ml-8">Customer Name *</label>
                      <input 
                        type="text" 
                        className="w-full px-10 py-3 border border-black rounded-full text-lg focus:outline-none"
                      />
                    </div>

                    {/* Billing Address */}
                    <div className="flex flex-col gap-1">
                      <label className="text-xl font-bold ml-8">Billing Address *</label>
                      <input 
                        type="text" 
                        className="w-full px-10 py-3 border border-black rounded-full text-lg focus:outline-none"
                      />
                    </div>

                    {/* Item Details */}
                    <div className="flex flex-col gap-4">
                      <label className="text-xl font-bold ml-8">Item Details *</label>
                      
                      {/* Table Header */}
                      <div className="bg-[#E5E5E5] rounded-full px-14 py-2 grid grid-cols-3 gap-10">
                        <span className="text-xl font-bold text-center">Name</span>
                        <span className="text-xl font-bold text-center">QTy</span>
                        <span className="text-xl font-bold text-center">Cost</span>
                      </div>

                      {/* Item Rows */}
                      {[1, 2].map((i) => (
                        <div key={i} className="grid grid-cols-3 gap-10 items-center">
                          <div className="relative">
                            <select className="w-full px-10 py-3 border border-black rounded-full text-lg font-bold appearance-none bg-white focus:outline-none pr-20">
                              <option>Iteam {i}</option>
                            </select>
                            <ChevronDown className="absolute right-10 top-1/2 -translate-y-1/2 pointer-events-none" size={24} />
                          </div>
                          <input 
                            type="text" 
                            placeholder="min 100"
                            className="w-full px-4 py-3 border border-black rounded-full text-lg text-center placeholder:text-gray-300 focus:outline-none"
                          />
                          <input 
                            type="text" 
                            className="w-full px-4 py-3 border border-black rounded-full text-lg text-center focus:outline-none"
                          />
                        </div>
                      ))}

                      <button className="text-xl font-bold ml-8 mt-1 hover:opacity-60 transition-opacity w-fit">
                        + add item
                      </button>
                    </div>

                    <hr className="border-black my-4" />

                    {/* Financials */}
                    <div className="grid grid-cols-3 gap-10">
                      <div className="flex flex-col gap-1">
                        <label className="text-xl font-bold text-center">Discount</label>
                        <input type="text" className="w-full px-4 py-3 border border-black rounded-full text-lg text-center focus:outline-none" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-xl font-bold text-center">Tax</label>
                        <input type="text" className="w-full px-4 py-3 border border-black rounded-full text-lg text-center focus:outline-none" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-xl font-bold text-center">Total</label>
                        <input type="text" className="w-full px-4 py-3 border border-black rounded-full text-lg text-center focus:outline-none" />
                      </div>
                    </div>

                    <div className="mt-4 ml-8">
                      <p className="text-xl font-bold">Terms and the conditions</p>
                    </div>

                    <div className="mt-12 pb-32 flex justify-center">
                      <button 
                        onClick={() => {
                          alert("Quote request submitted!");
                          setIsQuoteFormOpen(false);
                        }}
                        className="px-40 py-8 border-2 border-black rounded-full text-5xl font-black tracking-tighter hover:bg-black hover:text-white transition-all duration-500"
                      >
                        Submit
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <>
                  {activeTab === 'product' && !selectedProduct && (
                    <motion.div
                      key="product-grid"
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 30 }}
                      className="grid grid-cols-3 gap-6 pb-12"
                    >
                      {vendor.products.map((product) => (
                        <button
                          key={product.id}
                          onClick={() => setSelectedProduct(product)}
                          className="aspect-square bg-black flex items-center justify-center p-10 hover:opacity-90 transition-all duration-300 group"
                        >
                          <span className="text-white font-serif italic text-2xl text-center leading-tight group-hover:scale-110 transition-transform">
                            {product.name}<br/>image
                          </span>
                        </button>
                      ))}
                    </motion.div>
                  )}

                  {selectedProduct && (
                    <motion.div
                      key="product-detail"
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -40 }}
                      className="flex flex-col gap-10"
                    >
                      <div className="flex items-center gap-6">
                        <button onClick={handleBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                          <ChevronLeft size={40} strokeWidth={2.5} />
                        </button>
                        <h3 className="text-5xl font-black tracking-tighter">{selectedProduct.name}</h3>
                      </div>
                      <p className="text-lg leading-relaxed max-w-3xl font-medium">{selectedProduct.description}</p>
                      
                      <div className="grid grid-cols-3 gap-6 mt-6 pb-12">
                        {selectedProduct.variants.map((variant, idx) => (
                          <div key={idx} className="aspect-square bg-black flex items-center justify-center p-10">
                            <span className="text-white font-serif italic text-3xl">{variant}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-16 pb-24 flex justify-center">
                        <button 
                          onClick={() => setIsQuoteFormOpen(true)}
                          className="px-24 py-8 border-2 border-black rounded-full text-5xl font-black tracking-tighter hover:bg-black hover:text-white transition-all duration-500"
                        >
                          Request Quote
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {activeTab && activeTab !== 'product' && (
                    <motion.div
                      key="other-tabs"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex flex-col items-center justify-center h-full gap-12 py-20"
                    >
                      <div className="flex flex-col items-center gap-4 opacity-20">
                        <p className="text-4xl font-black uppercase tracking-tighter">
                          {activeTab} directory
                        </p>
                        <p className="text-xl font-bold">Coming Soon</p>
                      </div>
                      
                      <button 
                        onClick={() => setIsQuoteFormOpen(true)}
                        className="px-24 py-8 border-2 border-black rounded-full text-5xl font-black tracking-tighter hover:bg-black hover:text-white transition-all duration-500"
                      >
                        Request Quote
                      </button>
                    </motion.div>
                  )}
                </>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface TabBlockProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
  image: string;
}

const TabBlock: React.FC<TabBlockProps> = ({ label, isActive, onClick, image }) => {
  return (
    <button
      onClick={onClick}
      className="relative aspect-[3/4] overflow-hidden group @container"
    >
      <motion.img
        src={image}
        alt={label}
        className="w-full h-full object-cover"
        initial={false}
        animate={{
          filter: isActive ? 'grayscale(0%)' : 'grayscale(100%)',
          scale: isActive ? 1.08 : 1
        }}
        whileHover={{
          filter: 'grayscale(0%)',
          scale: 1.08
        }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-transparent transition-colors duration-500 pointer-events-none">
        <motion.span
          className="text-[18cqw] font-black uppercase tracking-tighter transition-all duration-500"
          animate={{
            color: isActive ? 'black' : 'white',
          }}
        >
          <span className={`
            transition-all duration-500
            group-hover:text-black group-hover:text-outline
            ${isActive ? 'text-outline' : 'text-white'}
          `}>
            {label}
          </span>
        </motion.span>
      </div>
    </button>
  );
};

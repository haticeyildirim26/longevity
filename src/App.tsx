/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { useAppController } from './hooks/useAppController';
import { getStepsData } from './data/steps';
import { Header } from './components/Header';
import { ProgressBar } from './components/ProgressBar';
import { TabNav } from './components/TabNav';
import { Footer } from './components/Footer';

export default function App() {
  const { 
    activeTab, 
    copiedId, 
    handleTabChange, 
    copyToClipboard, 
    nextStep, 
    prevStep 
  } = useAppController();

  const tabs = [
    "1.Kayıt", "2.Tablo", "3.Bilgi Gir", "4.Analiz", 
    "5.IF Sorgu", "6.İlkeler", "7.Grafik", "8.Ay Geçişi"
  ];

  const steps = getStepsData(copiedId, copyToClipboard);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
      <Header />

      <ProgressBar current={activeTab} total={steps.length} />

      <TabNav 
        tabs={tabs} 
        activeTab={activeTab} 
        onTabChange={handleTabChange} 
      />

      <main className="min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-gold text-teal-dark flex items-center justify-center text-sm font-black">
                {activeTab + 1}
              </span>
              {steps[activeTab].title}
            </h2>
            {steps[activeTab].content}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-12 gap-4">
        <button 
          onClick={prevStep}
          disabled={activeTab === 0}
          className={`flex-1 py-4 rounded-xl font-bold transition-all ${activeTab === 0 ? 'bg-white/5 text-white/20 cursor-not-allowed' : 'bg-white/10 text-white hover:bg-white/20'}`}
        >
          Geri
        </button>
        <button 
          onClick={nextStep}
          disabled={activeTab === steps.length - 1}
          className={`flex-1 py-4 rounded-xl font-bold transition-all ${activeTab === steps.length - 1 ? 'bg-white/5 text-white/20 cursor-not-allowed' : 'bg-gold text-teal-dark hover:scale-[1.02]'}`}
        >
          {activeTab === steps.length - 1 ? 'Son Adım' : 'Sonraki Adım'}
        </button>
      </div>

      <Footer />
    </div>
  );
}

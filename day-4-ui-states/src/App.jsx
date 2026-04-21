import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Heart, Star, CheckCircle2 } from 'lucide-react';

function App() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleAction = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-peach/30 font-bubble flex flex-col items-center justify-center p-6 text-slate-800">
      <div className="max-w-xl w-full text-center space-y-12">
        <header>
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="w-24 h-24 bg-bubblegum rounded-full mx-auto flex items-center justify-center mb-6 shadow-xl shadow-pink-100"
          >
            <Heart size={48} className="text-pink-500 fill-pink-500" />
          </motion.div>
          <h1 className="text-4xl font-black tracking-tight">Playful UI States</h1>
          <p className="text-slate-500 mt-2 font-medium">Bubbly, bouncy, and interactive!</p>
        </header>

        <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl shadow-orange-100 space-y-10 border-4 border-white">
          {/* Button States */}
          <div className="space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">Interactive Buttons</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <button 
                onClick={handleAction}
                disabled={loading}
                className={`
                  relative px-8 py-4 rounded-full font-bold text-white transition-all
                  active:scale-90 disabled:opacity-50 disabled:grayscale
                  ${success ? 'bg-emerald-400' : 'bg-sky-500 hover:bg-sky-400 hover:shadow-xl hover:shadow-sky-100'}
                `}
              >
                <AnimatePresence mode='wait'>
                  {loading ? (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <Loader2 className="animate-spin" /> Thinking...
                    </motion.div>
                  ) : success ? (
                    <motion.div
                      key="success"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="flex items-center gap-2"
                    >
                      <CheckCircle2 /> Perfect!
                    </motion.div>
                  ) : (
                    <motion.span key="default">Try Me Out!</motion.span>
                  )}
                </AnimatePresence>
              </button>

              <button disabled className="px-8 py-4 rounded-full font-bold text-slate-400 bg-slate-100 cursor-not-allowed border-2 border-slate-200">
                Disabled State
              </button>
            </div>
          </div>

          <hr className="border-slate-50" />

          {/* Hover Cards */}
          <div className="space-y-6">
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">Hover Effects</h2>
            <div className="grid grid-cols-2 gap-4">
              <HoverCard icon={<Star />} color="bg-bubblegum" label="Sparkles" />
              <HoverCard icon={<Heart />} color="bg-mint" label="Lovely" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HoverCard({ icon, color, label }) {
  return (
    <motion.div 
      whileHover={{ y: -10, rotate: -2, scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${color} p-6 rounded-[2.5rem] cursor-pointer flex flex-col items-center gap-3 shadow-lg hover:shadow-2xl transition-all`}
    >
      <div className="bg-white/50 p-3 rounded-2xl">
        {icon}
      </div>
      <span className="font-black text-slate-700">{label}</span>
    </motion.div>
  );
}

export default App;

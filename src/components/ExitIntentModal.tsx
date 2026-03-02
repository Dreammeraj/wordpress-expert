import { motion, AnimatePresence } from 'framer-motion';
import { X, Gift, MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function ExitIntentModal() {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShown) {
        setIsVisible(true);
        setHasShown(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShown]);

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsVisible(false)}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg bg-dark-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
          >
            <button 
              onClick={() => setIsVisible(false)}
              className="absolute top-4 right-4 p-2 hover:bg-white/5 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="p-8 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gold-500/10 rounded-full mb-6">
                <Gift className="w-10 h-10 text-gold-500" />
              </div>
              <h2 className="text-3xl font-black mb-4">Wait! Don't Leave Yet</h2>
              <p className="text-white/60 text-lg mb-8">
                Get a <span className="text-white font-bold">Free 15-Minute Website Audit</span>. I'll show you exactly how to double your conversions.
              </p>

              <div className="space-y-4">
                <a
                  href="https://wa.me/917052377556?text=I'd%20like%20the%20Free%2015-Minute%20Audit"
                  className="flex items-center justify-center gap-2 w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all"
                >
                  <MessageCircle className="w-6 h-6" />
                  Claim My Free Audit Now
                </a>
                <button
                  onClick={() => setIsVisible(false)}
                  className="text-white/40 hover:text-white text-sm font-medium transition-colors"
                >
                  No thanks, I'm not interested in more sales
                </button>
              </div>
            </div>
            
            <div className="bg-white/5 p-4 text-center border-t border-white/10">
              <p className="text-xs text-white/40 uppercase tracking-widest font-bold">
                Limited to 5 audits per week
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

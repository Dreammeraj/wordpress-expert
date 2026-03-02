import { motion, useScroll, useTransform } from 'framer-motion';
import { MessageCircle, Mail, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const [text, setText] = useState('');
  const fullText = "Your site live in 7 days → Guaranteed";
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Parallax Elements */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0 z-0 opacity-20"
      >
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-600 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold-500 rounded-full blur-[150px]" />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-sm font-medium mb-6 tracking-wider uppercase">
            Available for New Projects
          </span>
          <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tight leading-tight">
            10-Year WordPress Expert <br />
            <span className="text-gradient">→ React Master</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/60 mb-8 max-w-3xl mx-auto font-light">
            Built <span className="text-white font-medium">pincrowdevents.com</span> (3x bookings) | Only <span className="text-gold-500 font-bold">$10/hr</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <motion.a
              href="https://wa.me/917052377556"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg shadow-blue-600/20"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Me Now
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute -inset-1 bg-blue-600 rounded-full opacity-20 blur-sm group-hover:opacity-40"
              />
            </motion.a>
            <motion.a
              href="mailto:dreammeraj@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-full font-bold text-lg transition-all"
            >
              <Mail className="w-5 h-5" />
              Email Inquiry
            </motion.a>
          </div>

          <div className="h-8">
            <p className="text-gold-500 font-mono text-lg font-bold">
              {text}<span className="animate-pulse">|</span>
            </p>
          </div>
        </motion.div>
      </div>

      {/* Floating Icons */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute top-1/4 left-[10%] opacity-20 hidden lg:block"
      >
        <img src="https://upload.wikimedia.org/wikipedia/commons/9/98/WordPress_blue_logo.svg" className="w-20 h-20" alt="WordPress" />
      </motion.div>
      <motion.div 
        animate={{ y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-[10%] opacity-20 hidden lg:block"
      >
        <img src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" className="w-24 h-24" alt="React" />
      </motion.div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowRight className="w-6 h-6 rotate-90 text-white/30" />
      </div>
    </section>
  );
}

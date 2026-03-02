import { motion } from 'framer-motion';

const stats = [
  "[10+ YRS EXPERIENCE]",
  "[50+ SITES DELIVERED]",
  "[$10/HR RATE]",
  "[7-DAY DELIVERY]",
  "[98% SATISFACTION]",
  "[10+ YRS EXPERIENCE]",
  "[50+ SITES DELIVERED]",
  "[$10/HR RATE]",
  "[7-DAY DELIVERY]",
  "[98% SATISFACTION]"
];

export default function TrustStack() {
  return (
    <div className="py-12 border-y border-white/10 bg-white/5 overflow-hidden whitespace-nowrap">
      <motion.div
        animate={{ x: [0, -1000] }}
        transition={{ 
          repeat: Infinity, 
          duration: 20, 
          ease: "linear" 
        }}
        className="flex gap-12 items-center"
      >
        {stats.map((stat, i) => (
          <span 
            key={i} 
            className="text-2xl md:text-4xl font-black text-white/20 hover:text-gold-500 transition-colors cursor-default"
          >
            {stat}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

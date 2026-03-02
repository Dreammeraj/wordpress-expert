import { motion } from 'framer-motion';
import { ExternalLink, TrendingUp, Search, ShoppingCart } from 'lucide-react';

const projects = [
  {
    title: "pincrowdevents.com",
    metrics: "+300% Events Booked",
    icon: <TrendingUp className="w-5 h-5 text-emerald-400" />,
    image: "https://picsum.photos/seed/events/800/600",
    link: "https://pincrowdevents.com",
    description: "Event Management Platform"
  },
  {
    title: "unstechnology.com",
    metrics: "#1 Google Rankings",
    icon: <Search className="w-5 h-5 text-blue-400" />,
    image: "https://picsum.photos/seed/tech/800/600",
    link: "https://unstechnology.com",
    description: "IT Solutions & SEO"
  },
  {
    title: "azayzeh.com",
    metrics: "E-comm Sales 4x",
    icon: <ShoppingCart className="w-5 h-5 text-gold-500" />,
    image: "https://picsum.photos/seed/shop/800/600",
    link: "https://azayzeh.com",
    description: "Premium E-commerce Store"
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-dark-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-6xl font-black mb-4">Proven Results</h2>
            <p className="text-white/60 text-xl max-w-xl">
              I don't just build websites. I build revenue-generating machines that dominate your niche.
            </p>
          </div>
          <div className="text-right">
            <span className="text-gold-500 font-bold text-5xl block">50+</span>
            <span className="text-white/40 uppercase tracking-widest text-sm">Sites Delivered</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-white/5 rounded-3xl overflow-hidden border border-white/10 hover:border-blue-600/50 transition-all"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-2 mb-2">
                  {project.icon}
                  <span className="text-sm font-bold uppercase tracking-widest text-white/40">{project.description}</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                <div className="bg-white/5 rounded-2xl p-4 mb-6">
                  <p className="text-white font-medium flex items-center gap-2">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                    {project.metrics}
                  </p>
                </div>
                <a 
                  href={`https://wa.me/917052377556?text=I%20saw%20${project.title}%20and%20I%20want%20something%20similar`}
                  className="flex items-center justify-between w-full bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-gold-500 hover:text-white transition-all"
                >
                  I Can Build This For You
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

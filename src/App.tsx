import { HelmetProvider } from 'react-helmet-async';
import SEO from './components/SEO';
import Hero from './components/Hero';
import TrustStack from './components/TrustStack';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import WhatsAppWidget from './components/WhatsAppWidget';
import ExitIntentModal from './components/ExitIntentModal';
import ProgressBar from './components/ProgressBar';

export default function App() {
  return (
    <HelmetProvider>
      <div className="min-h-screen bg-dark-900 text-white selection:bg-blue-600/30">
        <SEO />
        <ProgressBar />
        
        <main>
          <Hero />
          <TrustStack />
          <Portfolio />
          <TrustStack />
          <Pricing />
          
          <section className="py-24 bg-white/5 border-t border-white/10">
            <div className="container mx-auto px-6 text-center">
              <h2 className="text-4xl md:text-7xl font-black mb-8">Ready to Scale?</h2>
              <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">
                Stop losing customers to slow, outdated websites. Let's build your future today.
              </p>
              <a
                href="https://wa.me/917052377556"
                className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-12 py-6 rounded-full font-black text-2xl transition-all shadow-2xl shadow-blue-600/40"
              >
                Start Your Project
              </a>
            </div>
          </section>
        </main>

        <footer className="py-12 border-t border-white/10">
          <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-gold-500 rounded-lg" />
              <span className="font-black text-xl tracking-tighter">MERAJ.AHMAD</span>
            </div>
            <p className="text-white/40 text-sm">
              © {new Date().getFullYear()} Meraj Ahmad. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-white/40 hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="text-white/40 hover:text-white transition-colors">GitHub</a>
              <a href="#" className="text-white/40 hover:text-white transition-colors">Twitter</a>
            </div>
          </div>
        </footer>

        <WhatsAppWidget />
        <ExitIntentModal />
      </div>
    </HelmetProvider>
  );
}

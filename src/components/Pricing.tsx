import { motion } from 'framer-motion';
import { Check, Zap, Shield, Rocket } from 'lucide-react';

const plans = [
  {
    name: "Basic",
    price: "300",
    hours: "30",
    features: ["5 Pages", "Responsive Design", "Basic SEO", "7 Day Delivery"],
    icon: <Zap className="w-6 h-6 text-blue-400" />,
    popular: false
  },
  {
    name: "Pro",
    price: "600",
    hours: "60",
    features: ["10 Pages", "E-commerce Ready", "Advanced SEO", "Speed Optimization", "Priority Support"],
    icon: <Rocket className="w-6 h-6 text-gold-500" />,
    popular: true
  },
  {
    name: "Custom",
    price: "10",
    hours: "1",
    features: ["Hourly Consulting", "Bug Fixes", "Maintenance", "API Integration"],
    icon: <Shield className="w-6 h-6 text-emerald-400" />,
    popular: false,
    suffix: "/hr"
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-dark-900 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black mb-4">Transparent Pricing</h2>
          <p className="text-white/60 text-xl max-w-2xl mx-auto">
            World-class development doesn't have to break the bank. Choose a plan that fits your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className={`relative p-8 rounded-3xl border ${plan.popular ? 'border-gold-500 bg-white/10' : 'border-white/10 bg-white/5'} flex flex-col`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold-500 text-black px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  {plan.icon}
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black">${plan.price}</span>
                  <span className="text-white/40 font-medium">{plan.suffix || ''}</span>
                </div>
                <p className="text-white/40 mt-2">Approx. {plan.hours} hours of work</p>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/80">
                    <Check className="w-5 h-5 text-emerald-400" />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/917052377556?text=I'm%20interested%20in%20the%20${plan.name}%20Plan`}
                className={`w-full py-4 rounded-xl font-bold text-center transition-all ${
                  plan.popular 
                    ? 'bg-gold-500 text-black hover:bg-gold-600' 
                    : 'bg-white text-black hover:bg-blue-600 hover:text-white'
                }`}
              >
                Get Started Now
              </a>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 px-6 py-3 rounded-full text-red-400 font-bold animate-pulse">
            <span className="w-2 h-2 bg-red-500 rounded-full" />
            Only 3 Spots Left This Week
          </div>
        </div>
      </div>
    </section>
  );
}

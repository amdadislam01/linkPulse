"use client";

import { motion } from "framer-motion";
import { Check, Sparkles, Zap, Shield, BarChart3, Globe, Cpu } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useRouter } from "next/navigation";

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for personal use and small projects.",
    features: [
      "Up to 5 Short Links",
      "Basic Analytics",
      "Standard Support",
      "Link Pulse Branding",
    ],
    buttonText: "Current Plan",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$9.99",
    period: "/month",
    description: "For creators and professionals who need more.",
    features: [
      "Unlimited Short Links",
      "Advanced Analytics",
      "Custom Aliases",
      "Priority Support",
      "Custom Domains",
      "No Branding",
    ],
    buttonText: "Go Premium",
    highlight: true,
  },
];

export default function PricingPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#0d001a] text-white selection:bg-mauve-magic/30">
      <Navbar />

      <main className="relative pt-32 pb-20 overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-mauve-magic/10 blur-[120px] rounded-full -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-velvet/10 blur-[120px] rounded-full translate-y-1/2 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-mauve-magic font-bold text-sm mb-6"
            >
              <Sparkles size={16} />
              <span>Investment for Growth</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tighter"
            >
              Simple <span className="text-gradient">Pricing</span>, <br />
              Unlimited <span className="text-gradient">Possibilities</span>.
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-white/40 text-lg md:text-xl max-w-2xl mx-auto"
            >
              Start for free and upgrade as you grow. Our plans are designed to scale with your needs.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, x: index === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className={`relative group p-8 rounded-[2.5rem] border transition-all duration-500 ${
                  plan.highlight 
                    ? "bg-gradient-to-br from-white/10 to-white/5 border-mauve-magic/50 shadow-2xl shadow-mauve-magic/10" 
                    : "bg-white/5 border-white/10 hover:border-white/20"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-mauve-magic text-white text-xs font-black uppercase tracking-widest shadow-lg shadow-mauve-magic/20">
                    Most Popular
                  </div>
                )}

                <div className="mb-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-black">{plan.price}</span>
                    <span className="text-white/40 font-medium">{plan.period}</span>
                  </div>
                  <p className="mt-4 text-white/40">{plan.description}</p>
                </div>

                <div className="space-y-4 mb-10">
                  {plan.features.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        plan.highlight ? "bg-mauve-magic/20 text-mauve-magic" : "bg-white/10 text-white/40"
                      }`}>
                        <Check size={14} strokeWidth={3} />
                      </div>
                      <span className="text-white/70 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => plan.highlight && router.push("/checkout")}
                  className={`w-full py-4 rounded-2xl font-black text-lg transition-all active:scale-95 ${
                    plan.highlight 
                      ? "btn-primary" 
                      : "bg-white/5 border border-white/10 text-white/40 cursor-default"
                  }`}
                >
                  {plan.buttonText}
                </button>
              </motion.div>
            ))}
          </div>

          {/* Features Grid */}
          <div className="mt-32">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4">Why Go Premium?</h2>
              <p className="text-white/40">Unlock the full power of LinkPulse with our Pro features.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: Zap, title: "Instant Shortening", desc: "Shorten links in a heartbeat with our high-speed infrastructure." },
                { icon: BarChart3, title: "Deep Analytics", desc: "Know your audience better with advanced visitor tracking." },
                { icon: Shield, title: "Secure Links", desc: "All links are scanned and protected by our security pulse." },
                { icon: Globe, title: "Global Reach", desc: "Fast redirection times from anywhere in the world." },
                { icon: Cpu, title: "API Access", desc: "Integrate LinkPulse directly into your existing workflow." },
                { icon: Sparkles, title: "Custom Branding", desc: "Use your own domains and remove all LinkPulse branding." },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-mauve-magic/10 flex items-center justify-center text-mauve-magic mb-6 group-hover:scale-110 group-hover:bg-mauve-magic/20 transition-all">
                    <feature.icon size={24} />
                  </div>
                  <h4 className="text-xl font-bold mb-2">{feature.title}</h4>
                  <p className="text-white/40 leading-relaxed text-sm">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

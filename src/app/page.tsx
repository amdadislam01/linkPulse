"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Check, Activity } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <Hero />

        {/* plans and pricing */}
        <section id="pricing" className="py-24 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4 tracking-tight">Fair and Simple Pricing</h2>
              <p className="text-white/40">Choose a plan that fits your needs.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <PricingCard 
                title="Free"
                price="$0"
                features={["50 links every month", "Basic stats", "QR Codes", "Standard Support"]}
              />
              <PricingCard 
                title="Pro"
                price="$19"
                highlight={true}
                features={["Unlimited everything", "Full analytics", "Custom aliases", "Your own domain", "Priority Support"]}
              />
              <PricingCard 
                title="Team"
                price="Custom"
                features={["SSO & Security", "SLA Guarantee", "Team collaboration", "Dedicated API", "24/7 Support"]}
              />
            </div>
          </div>
        </section>

        {/* final call to action */}
        <section className="py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass-card p-12 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-mauve-magic/10 rounded-full blur-3xl -z-10" />
              <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6 tracking-tight">Stop sharing long, ugly links</h2>
              <p className="text-white/60 mb-10 max-w-xl mx-auto leading-relaxed">
                Join others who are already using LinkPulse to track their clicks and build their brand.
              </p>
              <Link href="/signup" className="btn-primary px-12 py-4 text-xl">
                Get Started for Free
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}



function PricingCard({ title, price, features, highlight = false }: any) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className={`glass-card p-8 flex flex-col ${highlight ? 'border-mauve-magic/50 ring-1 ring-mauve-magic/50' : 'border-white/5'}`}
    >
      {highlight && (
        <span className="bg-mauve-magic text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-full w-fit mb-4">
          Most Popular
        </span>
      )}
      <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
      <div className="flex items-baseline gap-1 mb-8">
        <span className="text-4xl font-extrabold text-white">{price}</span>
        {price !== "Custom" && <span className="text-white/40">/month</span>}
      </div>
      
      <ul className="space-y-4 mb-10 flex-1">
        {features.map((feature: string) => (
          <li key={feature} className="flex items-center gap-3 text-white/70 text-sm">
            <div className="p-1 rounded-full bg-mauve-magic/20 text-mauve-magic">
              <Check size={12} />
            </div>
            {feature}
          </li>
        ))}
      </ul>
      
      <Link 
        href="/signup" 
        className={`w-full py-3 rounded-xl font-bold text-center transition-all ${
          highlight ? 'btn-primary' : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
        }`}
      >
        Select Plan
      </Link>
    </motion.div>
  );
}

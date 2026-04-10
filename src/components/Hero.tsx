"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Zap, Shield, BarChart3, Globe } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* soft background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-royal-violet/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-mauve-magic/20 rounded-full blur-[128px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-mauve-magic text-sm font-medium mb-8"
        >
          <SparkleIcon />
          <span>The smartest way to share links</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight"
        >
          Shorten Your Links.<br />
          <span className="text-gradient">Track Your Success.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="max-w-2xl mx-auto text-lg lg:text-xl text-white/60 mb-10"
        >
          LinkPulse makes it easy to create, track, and manage your links. 
          Get deep insights into your traffic without the complexity of traditional tools.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/signup" className="btn-primary flex items-center gap-2 group text-lg px-10 w-full sm:w-auto">
            Get Started for Free
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </Link>
          <Link href="#features" className="px-10 py-3 rounded-xl border border-white/10 text-white font-semibold hover:bg-white/5 transition-all text-lg w-full sm:w-auto">
            See Features
          </Link>
        </motion.div>

        {/* key highlights */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard 
            icon={<Zap className="text-yellow-400" />}
            title="Lightning Fast"
            desc="Global edge network for instant redirections everywhere."
            delay={0.4}
          />
          <FeatureCard 
            icon={<BarChart3 className="text-mauve-magic" />}
            title="Smarter Stats"
            desc="Know exactly who clicks your links and from where."
            delay={0.5}
          />
          <FeatureCard 
            icon={<Shield className="text-green-400" />}
            title="Solid Security"
            desc="Keep your brand's links safe and reliable 24/7."
            delay={0.6}
          />
          <FeatureCard 
            icon={<Globe className="text-blue-400" />}
            title="Branded Domains"
            desc="Connect your own domain to build trust with your audience."
            delay={0.7}
          />
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon, title, desc, delay }: { icon: React.ReactNode, title: string, desc: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="glass-card p-6 text-left border border-white/5"
    >
      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
    </motion.div>
  );
}

function SparkleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" fill="currentColor" />
    </svg>
  );
}


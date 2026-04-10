"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Activity, Mail, Globe, ArrowUpRight } from "lucide-react";

const GithubIcon = ({ size = 18, className = "" }: { size?: number; className?: string }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7a3.37 3.37 0 0 0-.94 2.58V22"></path></svg>
);

const TwitterIcon = ({ size = 18, className = "" }: { size?: number; className?: string }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-1 2.17-2 3c0 0 .5 3.9-3 8s-7 6-12 6c0 0 4-1 4-6 0 0-1.5 1-4 1s-4-1-4-1c0 0 4-4 4-7s-1-4-1-4c0 0 3 0 5 3 0 0 1-5 5-5z"></path></svg>
);

const LinkedinIcon = ({ size = 18, className = "" }: { size?: number; className?: string }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

const footerLinks = [
  {
    title: "Product",
    links: [
      { name: "Features", href: "#" },
      { name: "Pricing", href: "#pricing" },
      { name: "Analytics", href: "#" },
      { name: "Custom Domains", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Documentation", href: "#" },
      { name: "API Reference", href: "#" },
      { name: "Support", href: "#" },
      { name: "Blog", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About", href: "#" },
      { name: "Careers", href: "#" },
      { name: "Privacy", href: "#" },
      { name: "Terms", href: "#" },
    ],
  },
];

const socials = [
  { icon: TwitterIcon, href: "#", name: "Twitter" },
  { icon: GithubIcon, href: "#", name: "GitHub" },
  { icon: LinkedinIcon, href: "#", name: "LinkedIn" },
];


export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-white/5 bg-[#0d001a]/40 backdrop-blur-xl">
      {/* top glow border */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-mauve-magic/50 to-transparent opacity-30" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-8">
            <Link href="/" className="flex items-center gap-3 group w-fit">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-velvet to-mauve-magic flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:scale-110 transition-transform duration-500">
                <Activity className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-black text-white tracking-tighter lowercase">
                Link<span className="text-mauve-magic capitalize">Pulse</span>
              </span>
            </Link>
            
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              The smartest way to shorten, track, and manage your links. Built to give you clear insights into every click.
            </p>
            
            <div className="flex items-center gap-4">
              {socials.map((social) => (
                <Link 
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all group"
                  title={social.name}
                >
                  <social.icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          {/* Site navigation */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {footerLinks.map((section) => (
              <div key={section.title} className="space-y-6">
                <h4 className="text-xs font-black uppercase tracking-widest text-white/20">
                  {section.title}
                </h4>
                <ul className="space-y-4">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link 
                        href={link.href}
                        className="text-sm font-medium text-white/40 hover:text-mauve-magic transition-colors flex items-center group/link w-fit"
                      >
                        {link.name}
                        <ArrowUpRight size={14} className="opacity-0 -translate-y-1 translate-x-1 group-hover/link:opacity-100 group-hover/link:translate-y-0 group-hover/link:translate-x-0 transition-all duration-300" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Legal and status */}
        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-6">
            <p className="text-white/20 text-xs font-medium">
              © 2026 LinkPulse. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-white/20 text-xs text-center">
              <Globe size={12} />
              <span>Dhaka, Bangladesh</span>
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            <Link href="#" className="text-xs font-bold text-white/20 hover:text-white transition-colors">
              System Status
            </Link>
            <Link href="#" className="text-xs font-bold text-white/20 hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="#" className="text-xs font-bold text-white/20 hover:text-white transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>

  );
}

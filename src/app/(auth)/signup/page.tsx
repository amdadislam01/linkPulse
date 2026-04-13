"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import { ArrowRight, Loader2, Activity, User, Mail, Lock, Sparkles } from "lucide-react";
import { siteContent } from "@/lib/siteContent";

export default function SignupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Account created successfully!");
        router.push("/login");
      } else {
        toast.error(data.message || "Something went wrong");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* glowy background accents */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-mauve-magic/10 blur-[120px] rounded-full animate-float" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-velvet/10 blur-[120px] rounded-full animate-float" style={{ animationDelay: "-5s" }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="glass-card w-full max-w-md relative z-10 !p-8 md:!p-12"
      >
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-velvet to-mauve-magic shadow-xl shadow-purple-500/20 mb-6 group hover:scale-110 transition-transform duration-500">
            <Activity className="text-white w-8 h-8" />
          </Link>
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3 tracking-tighter">
            {siteContent.auth.signup.title}
          </h1>
          <p className="text-white/40 font-medium">{siteContent.auth.signup.subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold tracking-widest text-white/40 ml-1">{siteContent.auth.signup.nameLabel}</label>
            <div className="relative group/input">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within/input:text-mauve-magic transition-colors" size={18} />
              <input
                type="text"
                required
                className="input-field w-full !pl-12"
                placeholder={siteContent.auth.signup.namePlaceholder}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold tracking-widest text-white/40 ml-1">{siteContent.auth.signup.emailLabel}</label>
            <div className="relative group/input">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within/input:text-mauve-magic transition-colors" size={18} />
              <input
                type="email"
                required
                className="input-field w-full !pl-12"
                placeholder={siteContent.auth.signup.emailPlaceholder}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold tracking-widest text-white/40 ml-1">{siteContent.auth.signup.passwordLabel}</label>
            <div className="relative group/input">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within/input:text-mauve-magic transition-colors" size={18} />
              <input
                type="password"
                required
                className="input-field w-full !pl-12"
                placeholder={siteContent.auth.signup.passwordPlaceholder}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full h-14 text-lg group overflow-hidden relative"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              {loading ? <Loader2 className="animate-spin" size={20} /> : (
                <>{siteContent.auth.signup.submitButton} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></>
              )}
            </span>
          </button>
        </form>

        <p className="text-center mt-10 text-white/40 font-medium text-sm">
          {siteContent.auth.signup.alternateMessage}{" "}
          <Link href="/login" className="text-white hover:text-mauve-magic transition-colors font-bold underline underline-offset-4">
            {siteContent.auth.signup.alternateAction}
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

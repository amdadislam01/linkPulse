"use client";

import { useState } from "react";
import { signIn, getSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import { LogIn, Loader2, Activity, Mail, Lock, Sparkles } from "lucide-react";
import { siteContent } from "@/lib/siteContent";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await signIn("credentials", {
        redirect: false,
        email: formData.email,
        password: formData.password,
      });

      if (res?.error) {
        toast.error(res.error);
      } else {
        toast.success("Logged in successfully!");
        
        // Fetch session to check role
        const session = await getSession();
        
        if (session?.user?.role === "admin") {
          router.push("/admin/dashboard");
        } else {
          router.push("/dashboard");
        }
        
        router.refresh();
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
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-mauve-magic/10 blur-[120px] rounded-full animate-float" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-velvet/10 blur-[120px] rounded-full animate-float" style={{ animationDelay: "-5s" }} />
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
            {siteContent.auth.login.title}
          </h1>
          <p className="text-white/40 font-medium">{siteContent.auth.login.subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold tracking-widest text-white/40 ml-1">{siteContent.auth.login.emailLabel}</label>
            <div className="relative group/input">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within/input:text-mauve-magic transition-colors" size={18} />
              <input
                type="email"
                required
                className="input-field w-full !pl-12"
                placeholder={siteContent.auth.login.emailPlaceholder}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-end">
              <label className="text-[10px] uppercase font-bold tracking-widest text-white/40 ml-1">{siteContent.auth.login.passwordLabel}</label>
              <Link href="#" className="text-[10px] uppercase font-bold tracking-widest text-mauve-magic hover:text-white transition-colors">{siteContent.auth.login.forgotLabel}</Link>
            </div>
            <div className="relative group/input">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within/input:text-mauve-magic transition-colors" size={18} />
              <input
                type="password"
                required
                className="input-field w-full !pl-12"
                placeholder={siteContent.auth.login.passwordPlaceholder}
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
                <>{siteContent.auth.login.submitButton} <Sparkles size={18} className="group-hover:rotate-12 transition-transform" /></>
              )}
            </span>
          </button>
        </form>

        <p className="text-center mt-10 text-white/40 font-medium text-sm">
          {siteContent.auth.login.alternateMessage}{" "}
          <Link href="/signup" className="text-white hover:text-mauve-magic transition-colors font-bold underline underline-offset-4">
            {siteContent.auth.login.alternateAction}
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

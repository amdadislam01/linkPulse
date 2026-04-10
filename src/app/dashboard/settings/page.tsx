"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import { User, Shield, Bell, HardDrive, Save, Loader2, Key, Mail, Calendar } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function SettingsPage() {
  const { data: session, update } = useSession();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");

  // form data for the profile
  const [name, setName] = useState(session?.user?.name || "");

  // data for changing password
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/user/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });

      if (res.ok) {
        await update({ name });
        toast.success("Profile updated successfully");
      } else {
        const data = await res.json();
        toast.error(data.message || "Failed to update profile");
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      return toast.error("New passwords do not match");
    }

    setLoading(true);
    try {
      const res = await fetch("/api/user/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      if (res.ok) {
        toast.success("Password changed successfully");
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        const data = await res.json();
        toast.error(data.message || "Failed to change password");
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "security", label: "Security", icon: Shield },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "billing", label: "Billing", icon: HardDrive },
  ];
  return (
    <div className="min-h-screen pb-20 relative overflow-hidden">
      {/* glowy background accents */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-mauve-magic/10 blur-[120px] rounded-full animate-float" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-velvet/10 blur-[120px] rounded-full animate-float" style={{ animationDelay: "-5s" }} />
      </div>

      <Navbar />

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32">

        <header className="mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-black text-white mb-2 tracking-tighter"
          >
            Account Settings
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/40 font-medium"
          >
            Keep your profile and security details up to date.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* settings navigation menu */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3 flex lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0 no-scrollbar"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-6 lg:px-4 py-3 rounded-2xl font-bold transition-all whitespace-nowrap lg:w-full ${
                  activeTab === tab.id 
                    ? "bg-mauve-magic text-white shadow-lg shadow-mauve-magic/20" 
                    : "text-white/40 hover:text-white hover:bg-white/5"
                }`}
              >
                <tab.icon size={20} />
                {tab.label}
              </button>
            ))}
          </motion.div>

          {/* main settings content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-9"
          >
            <div className="glass-card p-6 md:p-12">
              {activeTab === "profile" && (
                <div className="space-y-12">
                  <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start md:items-center">
                    <div className="relative group">
                      <div className="w-20 h-20 md:w-32 md:h-32 rounded-3xl bg-gradient-to-tr from-indigo-velvet to-mauve-magic flex items-center justify-center text-white font-black text-3xl md:text-4xl shadow-2xl">
                        {name[0]?.toUpperCase() || "U"}
                      </div>
                      <button className="absolute -bottom-1 -right-1 p-2 bg-white text-indigo-velvet rounded-xl shadow-xl hover:scale-110 transition-transform">
                        <User size={16} />
                      </button>
                    </div>
                    
                    <div className="space-y-3 flex-1">
                      <h3 className="text-xl md:text-2xl font-black text-white">Your Profile</h3>
                      <p className="text-white/40 text-sm leading-relaxed max-w-sm">
                        Change your display name and how others see you on the platform.
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleUpdateProfile} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-white/40 ml-1">Full Name</label>
                        <div className="relative group/input">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within/input:text-mauve-magic transition-colors" size={18} />
                          <input
                            type="text"
                            required
                            className="input-field w-full !pl-12"
                            placeholder="Your full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-white/40 ml-1">Email Address</label>
                        <div className="relative group/input opacity-50">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                          <input
                            type="email"
                            disabled
                            className="input-field w-full !pl-12 bg-white/5 cursor-not-allowed"
                            value={session?.user?.email || ""}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6">
                      <div className="flex items-center gap-2 text-white/20 text-xs italic">
                        <Calendar size={14} />
                        <span>Joined the pulse in 2026</span>
                      </div>
                      <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary px-8 h-12 w-full sm:w-auto"
                      >
                        {loading ? <Loader2 className="animate-spin" size={20} /> : <span className="flex items-center gap-2">Update Info <Save size={18} /></span>}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {activeTab === "security" && (
                <div className="space-y-12">
                  <div className="space-y-4">
                    <h3 className="text-xl md:text-2xl font-black text-white">Security</h3>
                    <p className="text-white/40 text-sm leading-relaxed max-w-sm">
                      Keep your account safe by using a strong password.
                    </p>
                  </div>

                  <form onSubmit={handleChangePassword} className="space-y-8">
                    <div className="space-y-6 max-w-md">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-white/40 ml-1">Current Password</label>
                        <div className="relative group/input">
                          <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within/input:text-mauve-magic transition-colors" size={18} />
                          <input
                            type="password"
                            required
                            className="input-field w-full !pl-12"
                            placeholder="Verify your identity"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-white/40 ml-1">New Password</label>
                        <div className="relative group/input">
                          <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within/input:text-mauve-magic transition-colors" size={18} />
                          <input
                            type="password"
                            required
                            className="input-field w-full !pl-12"
                            placeholder="Pick something strong"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-white/40 ml-1">Confirm New Password</label>
                        <div className="relative group/input">
                          <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within/input:text-mauve-magic transition-colors" size={18} />
                          <input
                            type="password"
                            required
                            className="input-field w-full !pl-12"
                            placeholder="Once more to be sure"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/5 flex justify-end">
                      <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary px-8 h-12 w-full sm:w-auto"
                      >
                        {loading ? <Loader2 className="animate-spin" size={20} /> : <span className="flex items-center gap-2">Change Password <Shield size={18} /></span>}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {(activeTab === "notifications" || activeTab === "billing") && (
                <div className="py-24 text-center space-y-6">
                  <div className="w-20 h-20 mx-auto rounded-3xl bg-white/5 flex items-center justify-center text-white/20">
                    <Loader2 size={40} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-black text-white/60 uppercase tracking-tighter">Setting it up</h3>
                    <p className="text-white/30 text-sm max-w-xs mx-auto">
                      We're working on these features. Check back soon for more updates!
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>

      </main>
    </div>
  );
}

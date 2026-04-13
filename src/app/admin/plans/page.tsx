"use client";

import { useEffect, useState } from "react";
import { 
  Plus, 
  Trash2, 
  Pencil, 
  CheckCircle2, 
  Loader2, 
  AlertCircle,
  DollarSign,
  Layers
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminPlansPage() {
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: "",
    price: 0,
    linkLimit: 100,
    features: "",
  });

  const fetchPlans = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/plans");
      const data = await res.json();
      setPlans(data.plans || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingPlan ? "PUT" : "POST";
    const body = editingPlan 
      ? { ...formData, id: editingPlan._id, features: formData.features.split(",").map(f => f.trim()) }
      : { ...formData, features: formData.features.split(",").map(f => f.trim()) };

    try {
      const res = await fetch("/api/admin/plans", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("Failed to save plan");
      setIsModalOpen(false);
      setEditingPlan(null);
      setFormData({ name: "", price: 0, linkLimit: 100, features: "" });
      fetchPlans();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleEdit = (plan: any) => {
    setEditingPlan(plan);
    setFormData({
      name: plan.name,
      price: plan.price,
      linkLimit: plan.linkLimit,
      features: plan.features.join(", "),
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete plan ${name}?`)) return;
    try {
      await fetch(`/api/admin/plans?id=${id}`, { method: "DELETE" });
      fetchPlans();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter lowercase">
            Pricing<span className="text-mauve-magic capitalize">Plans</span>
          </h1>
          <p className="text-white/40 text-sm font-bold tracking-tight">Configure subscription tiers and limits</p>
        </div>
        
        <button 
          onClick={() => {
            setEditingPlan(null);
            setFormData({ name: "", price: 0, linkLimit: 100, features: "" });
            setIsModalOpen(true);
          }}
          className="btn-primary flex items-center gap-2 h-12 px-6"
        >
          <Plus size={18} />
          <span>Create New Plan</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-20 text-center">
            <Loader2 className="text-mauve-magic animate-spin mx-auto" size={32} />
          </div>
        ) : plans.length === 0 ? (
          <div className="col-span-full glass-card p-12 text-center text-white/20 font-bold">
            No plans configured yet.
          </div>
        ) : (
          plans.map((plan) => (
            <motion.div 
              layout
              key={plan._id}
              className="glass-card p-8 group relative overflow-hidden flex flex-col"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-black text-white mb-1 uppercase tracking-tighter">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-mauve-magic">${plan.price}</span>
                    <span className="text-white/20 text-xs font-bold uppercase tracking-widest">/month</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleEdit(plan)} className="p-2 rounded-lg bg-white/5 text-white/40 hover:text-white transition-all">
                    <Pencil size={16} />
                  </button>
                  <button onClick={() => handleDelete(plan._id, plan.name)} className="p-2 rounded-lg bg-red-500/5 text-red-500/40 hover:text-red-500 transition-all">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <div className="space-y-4 mb-8 flex-1">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                  <Layers size={18} className="text-white/20" />
                  <span className="text-sm font-bold text-white/60">Limit: {plan.linkLimit} links</span>
                </div>
                {plan.features.map((feature: string, i: number) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-green-500" />
                    <span className="text-sm font-bold text-white/80">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Modal - Simplified for brevity in this response */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg glass-card p-8 border-white/10"
            >
              <h2 className="text-2xl font-black text-white mb-6 lowercase">
                {editingPlan ? "Edit" : "Create"}<span className="text-mauve-magic capitalize">Plan</span>
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="text-[10px] font-black text-white/40 uppercase tracking-widest block mb-2">Plan Name</label>
                  <input 
                    required
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-white/5 border border-white/5 rounded-2xl p-4 text-sm font-bold text-white focus:outline-none focus:border-mauve-magic/50 transition-all"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-widest block mb-2">Price ($)</label>
                    <input 
                      required
                      type="number" 
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: parseInt(e.target.value)})}
                      className="w-full bg-white/5 border border-white/5 rounded-2xl p-4 text-sm font-bold text-white focus:outline-none focus:border-mauve-magic/50 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-white/40 uppercase tracking-widest block mb-2">Link Limit</label>
                    <input 
                      required
                      type="number" 
                      value={formData.linkLimit}
                      onChange={(e) => setFormData({...formData, linkLimit: parseInt(e.target.value)})}
                      className="w-full bg-white/5 border border-white/5 rounded-2xl p-4 text-sm font-bold text-white focus:outline-none focus:border-mauve-magic/50 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-black text-white/40 uppercase tracking-widest block mb-2">Features (comma separated)</label>
                  <textarea 
                    value={formData.features}
                    onChange={(e) => setFormData({...formData, features: e.target.value})}
                    className="w-full bg-white/5 border border-white/5 rounded-2xl p-4 text-sm font-bold text-white focus:outline-none focus:border-mauve-magic/50 transition-all h-32"
                  />
                </div>
                <div className="flex gap-4 pt-4">
                  <button 
                    type="button" 
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 py-4 rounded-2xl bg-white/5 text-white/40 font-black uppercase text-xs tracking-widest hover:text-white transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 btn-primary py-4 rounded-2xl"
                  >
                    {editingPlan ? "Update Plan" : "Create Plan"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

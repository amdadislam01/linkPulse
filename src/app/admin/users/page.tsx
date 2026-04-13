"use client";

import { useEffect, useState } from "react";
import { 
  Search, 
  Trash2, 
  Shield,
  User as UserIcon,
  Loader2,
  AlertCircle,
  Pencil,
  Plus,
  Filter,
  Users as UsersIcon
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/users?page=${page}&search=${search}`);
      if (!res.ok) throw new Error("Failed to fetch users");
      const data = await res.json();
      setUsers(data.users);
      setTotalPages(data.pagination.pages);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page, search]);

  const handleDelete = async (id: string, email: string) => {
    if (!confirm(`Are you sure you want to delete user ${email} and all their links?`)) return;

    try {
      const res = await fetch(`/api/admin/users?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete user");
      fetchUsers();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-10">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="px-3 py-1 rounded-full bg-mauve-magic/10 border border-mauve-magic/20 flex items-center gap-2">
              <UsersIcon size={14} className="text-mauve-magic" />
              <span className="text-[10px] font-black text-mauve-magic uppercase tracking-widest">Access Control</span>
            </div>
          </div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-6xl font-black text-white tracking-tighter lowercase"
          >
            User<span className="text-mauve-magic capitalize">Management</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/40 font-bold tracking-tight text-lg"
          >
            Monitor and manage all pulse accounts.
          </motion.p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
          <div className="relative group w-full sm:w-80">
            <div className="absolute inset-0 bg-mauve-magic/5 blur-xl group-focus-within:bg-mauve-magic/10 transition-colors" />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-mauve-magic transition-colors z-10" size={18} />
            <input 
              type="text" 
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="relative z-10 w-full bg-white/5 border border-white/5 rounded-2xl py-4 pl-12 pr-6 text-sm font-bold text-white placeholder:text-white/20 focus:outline-none focus:border-mauve-magic/50 transition-all"
            />
          </div>
          <button className="btn-primary h-[54px] px-8 w-full sm:w-auto flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20">
            <Plus size={20} />
            Add User
          </button>
        </div>
      </header>

      <div className="relative">
        <div className="absolute inset-0 bg-mauve-magic/5 blur-3xl -z-10 rounded-full opacity-50" />
        <div className="glass-card !p-0 overflow-hidden border-white/5 bg-white/[0.02]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 bg-white/[0.03]">
                  <th className="px-8 py-5 text-[10px] font-black text-white/40 uppercase tracking-widest">Account</th>
                  <th className="px-8 py-5 text-[10px] font-black text-white/40 uppercase tracking-widest">Plan</th>
                  <th className="px-8 py-5 text-[10px] font-black text-white/40 uppercase tracking-widest">Access</th>
                  <th className="px-8 py-5 text-[10px] font-black text-white/40 uppercase tracking-widest">Joined</th>
                  <th className="px-8 py-5 text-[10px] font-black text-white/40 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <AnimatePresence mode="popLayout">
                  {loading ? (
                    <motion.tr 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <td colSpan={5} className="px-8 py-32 text-center text-mauve-magic">
                        <Loader2 className="animate-spin mx-auto" size={40} />
                      </td>
                    </motion.tr>
                  ) : users.length === 0 ? (
                    <motion.tr 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <td colSpan={5} className="px-8 py-32 text-center text-white/20 font-bold italic">No accounts found on this frequency</td>
                    </motion.tr>
                  ) : (
                    users.map((user) => (
                      <motion.tr 
                        layout
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        key={user._id} 
                        className="hover:bg-white/[0.03] transition-colors group"
                      >
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-4">
                            <div className="relative">
                              <div className="absolute inset-0 bg-mauve-magic blur-md opacity-20 group-hover:opacity-40 transition-opacity" />
                              <div className="relative w-12 h-12 rounded-2xl bg-mauve-magic/20 flex items-center justify-center text-mauve-magic font-black text-lg border border-mauve-magic/30">
                                {user.name[0].toUpperCase()}
                              </div>
                            </div>
                            <div>
                              <p className="text-base font-black text-white tracking-tight">{user.name}</p>
                              <p className="text-xs text-white/40 font-bold tracking-tight">{user.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-5">
                          <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-[0.15em] border ${
                            user.plan === 'pro' ? 'bg-mauve-magic/10 border-mauve-magic/30 text-mauve-magic shadow-lg shadow-purple-500/10' : 'bg-white/5 border-white/10 text-white/40'
                          }`}>
                            {user.plan}
                          </span>
                        </td>
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-2.5">
                            <div className={`p-1.5 rounded-lg ${user.role === 'admin' ? 'bg-blue-400/10 text-blue-400 border border-blue-400/20' : 'bg-white/5 text-white/20 border border-white/10'}`}>
                              {user.role === 'admin' ? <Shield size={14} /> : <UserIcon size={14} />}
                            </div>
                            <span className={`text-xs font-black uppercase tracking-widest ${user.role === 'admin' ? 'text-blue-400' : 'text-white/40'}`}>
                              {user.role}
                            </span>
                          </div>
                        </td>
                        <td className="px-8 py-5">
                          <p className="text-xs font-bold text-white/40 tabular-nums lowercase">
                            {new Date(user.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                          </p>
                        </td>
                        <td className="px-8 py-5 text-right">
                          <div className="flex items-center justify-end gap-3 translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                            <button className="p-2.5 rounded-xl bg-white/5 text-white/40 hover:text-white hover:bg-white/10 border border-white/5 transition-all">
                              <Pencil size={18} />
                            </button>
                            <button 
                              onClick={() => handleDelete(user._id, user.email)}
                              className="p-2.5 rounded-xl bg-red-500/5 text-red-500/40 hover:text-red-500 hover:bg-red-500/10 border border-red-500/10 transition-all"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="px-8 py-6 border-t border-white/5 flex items-center justify-between bg-white/[0.01]">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">Frequency</span>
                <span className="px-2 py-1 rounded bg-white/5 text-xs font-black text-white/40">{page} / {totalPages}</span>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  disabled={page === 1}
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  className="px-6 py-2.5 rounded-xl bg-white/5 border border-white/5 text-xs font-black text-white/40 hover:text-white hover:bg-white/10 disabled:opacity-20 disabled:cursor-not-allowed transition-all uppercase tracking-widest"
                >
                  Prev
                </button>
                <div className="w-px h-6 bg-white/5" />
                <button 
                  disabled={page === totalPages}
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  className="px-6 py-2.5 rounded-xl bg-white/5 border border-white/5 text-xs font-black text-white/40 hover:text-white hover:bg-white/10 disabled:opacity-20 disabled:cursor-not-allowed transition-all uppercase tracking-widest"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

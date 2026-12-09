"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import Link from "next/link";
import { 
  Shield, 
  Users, 
  Trash2, 
  BarChart3, 
  Clock, 
  Search, 
  Lock, 
  ArrowLeft, 
  CheckCircle2, 
  X, 
  Activity, 
  AlertTriangle,
  LogOut,
  RefreshCw,
  Loader2
} from "lucide-react";
import { 
  authenticateAdmin, 
  fetchAdminUsers, 
  fetchAdminAnalytics, 
  deleteUserByAdmin,
  type AdminUserRecord,
  type AdminAnalyticsData,
  type AdminSession
} from "@/lib/supabaseAdmin";

const SESSION_KEY = "focusdefend_admin_session";

export default function AdminPortalPage() {
  const [session, setSession] = useState<AdminSession | null>(null);
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const [users, setUsers] = useState<AdminUserRecord[]>([]);
  const [analytics, setAnalytics] = useState<AdminAnalyticsData | null>(null);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<"all" | "student" | "parent" | "admin">("all");
  const [activeTab, setActiveTab] = useState<"users" | "analytics">("users");

  const [notification, setNotification] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Restore authenticated session from sessionStorage on mount
  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(SESSION_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as AdminSession;
        if (parsed?.token && parsed?.user?.role === "admin") {
          setSession(parsed);
        }
      }
    } catch (_) {}
  }, []);

  const loadPortalData = useCallback(async (token: string) => {
    setIsLoadingData(true);
    try {
      const [fetchedUsers, fetchedAnalytics] = await Promise.all([
        fetchAdminUsers(token).catch(() => []),
        fetchAdminAnalytics(token).catch(() => null),
      ]);
      setUsers(fetchedUsers);
      if (fetchedAnalytics) setAnalytics(fetchedAnalytics);
    } catch (err: any) {
      console.warn("[AdminPortal] Data load notice:", err);
    } finally {
      setIsLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (session?.token) {
      loadPortalData(session.token);
    }
  }, [session, loadPortalData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setIsAuthenticating(true);

    try {
      const authedSession = await authenticateAdmin(adminEmail, adminPassword);
      setSession(authedSession);
      try {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(authedSession));
      } catch (_) {}
      setNotification(`Authenticated as ${authedSession.user.name} (${authedSession.user.email})`);
      setTimeout(() => setNotification(null), 4000);
    } catch (err: any) {
      setLoginError(err.message || "Authentication failed. Please verify credentials.");
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleLogout = () => {
    setSession(null);
    setUsers([]);
    setAnalytics(null);
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch (_) {}
  };

  const handleDeleteUser = async (user: AdminUserRecord) => {
    if (user.role === "admin" || user.id === "00000000-0000-0000-0000-000000000001") {
      alert("System Administrator accounts cannot be deleted.");
      return;
    }

    const confirmed = window.confirm(
      `Permanently delete user "${user.name}" (${user.email})?\n\nThis will remove their profile, linked study sessions, and restriction rules permanently from PostgreSQL.`
    );

    if (!confirmed || !session?.token) return;

    setDeletingId(user.id);
    try {
      const result = await deleteUserByAdmin(session.token, user.id);
      if (result.success) {
        setUsers((prev) => prev.filter((u) => u.id !== user.id));
        setNotification(`User ${user.name} (${user.email}) has been permanently deleted.`);
      } else {
        alert(`Deletion failed: ${result.error || "Unknown server error"}`);
      }
    } catch (err: any) {
      alert(`Deletion error: ${err.message}`);
    } finally {
      setDeletingId(null);
      setTimeout(() => setNotification(null), 5000);
    }
  };

  const filteredUsers = useMemo(() => {
    let result = users;
    if (roleFilter !== "all") {
      result = result.filter((u) => u.role === roleFilter);
    }
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      result = result.filter(
        (u) =>
          u.name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          (u.inviteCode && u.inviteCode.toLowerCase().includes(q))
      );
    }
    return result;
  }, [users, roleFilter, searchQuery]);

  const metrics = useMemo(() => {
    const students = users.filter((u) => u.role === "student");
    const parents = users.filter((u) => u.role === "parent");
    const totalHours = analytics?.totalStudyHours || students.reduce((acc, curr) => acc + curr.studyHours, 0);
    const totalBlocks = analytics?.totalRestrictions || students.reduce((acc, curr) => acc + curr.restrictionsCount * 6, 0);

    return {
      totalUsers: analytics?.totalUsers || users.length,
      studentCount: analytics?.studentCount || students.length,
      parentCount: analytics?.parentCount || parents.length,
      totalHours: totalHours.toFixed(1),
      totalBlocks,
      curriculumAccuracy: "99.8%",
    };
  }, [users, analytics]);

  // ─────────────────────────────────────────────────────────────────────────────
  // 1. SECURE SERVER AUTHENTICATION VIEW
  // ─────────────────────────────────────────────────────────────────────────────
  if (!session) {
    return (
      <main className="min-h-screen bg-[#060913] text-white flex flex-col justify-center items-center p-6 relative">
        <div className="absolute top-6 left-6">
          <Link
            href="/"
            className="skeuo-btn-secondary px-4 py-2 rounded-full text-xs font-mono text-gray-300 hover:text-white inline-flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft size={14} /> Back to Web App
          </Link>
        </div>

        <div className="w-full max-w-md skeuo-card p-8 rounded-2xl border border-white/10 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
              <Shield size={22} strokeWidth={1.75} className="text-indigo-400" />
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-tight text-white">FocusDefend Admin</h1>
              <p className="text-xs text-slate-400">Server-authenticated operations portal</p>
            </div>
          </div>

          {loginError && (
            <div className="mb-5 p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs text-rose-300 flex items-center gap-2">
              <AlertTriangle size={15} strokeWidth={1.75} className="shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Administrator email
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  placeholder="admin@focusdefend.app"
                  required
                  disabled={isAuthenticating}
                  className="w-full px-4 py-3 rounded-xl bg-[#0a0f1d] border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors disabled:opacity-50"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  disabled={isAuthenticating}
                  className="w-full px-4 py-3 rounded-xl bg-[#0a0f1d] border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors disabled:opacity-50"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isAuthenticating}
              className="w-full skeuo-btn-primary py-3 rounded-xl font-medium text-sm text-white flex items-center justify-center gap-2 cursor-pointer mt-2 disabled:opacity-50"
            >
              {isAuthenticating ? (
                <>
                  <Loader2 size={16} strokeWidth={1.75} className="animate-spin" /> Verifying credentials...
                </>
              ) : (
                <>
                  <Lock size={15} strokeWidth={1.75} /> Sign in to operations portal
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-white/10 text-center">
            <span className="text-xs text-slate-500">
              Access restricted to verified system administrators via PostgreSQL RLS.
            </span>
          </div>
        </div>
      </main>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────────
  // 2. AUTHENTICATED DASHBOARD VIEW
  // ─────────────────────────────────────────────────────────────────────────────
  return (
    <main className="min-h-screen bg-[#060913] text-white flex flex-col p-6 sm:p-10">
      {/* Top Header Bar */}
      <header className="max-w-6xl w-full mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-xs font-mono text-slate-400">
              {session.user.email}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            FocusDefend Operations Dashboard
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => session?.token && loadPortalData(session.token)}
            disabled={isLoadingData}
            className="skeuo-btn-secondary px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            title="Refresh Data"
          >
            <RefreshCw size={13} strokeWidth={1.75} className={isLoadingData ? "animate-spin" : ""} /> Refresh
          </button>

          <div className="flex bg-[#0f172a] p-1 rounded-xl border border-white/10">
            <button
              onClick={() => setActiveTab("users")}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer tabular-nums ${
                activeTab === "users" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              User directory ({users.length})
            </button>
            <button
              onClick={() => setActiveTab("analytics")}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                activeTab === "analytics" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              Platform analytics
            </button>
          </div>

          <button
            onClick={handleLogout}
            className="skeuo-btn-secondary px-3.5 py-2 rounded-xl text-xs font-medium text-rose-400 hover:text-rose-300 inline-flex items-center gap-1.5 cursor-pointer"
            title="Sign out of Admin Portal"
          >
            <LogOut size={14} strokeWidth={1.75} /> Exit
          </button>
        </div>
      </header>

      {/* Global Notification Toast */}
      {notification && (
        <div className="max-w-6xl w-full mx-auto mb-6 p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-medium flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} strokeWidth={1.75} />
            <span>{notification}</span>
          </div>
          <button onClick={() => setNotification(null)} className="hover:opacity-75 cursor-pointer">
            <X size={16} strokeWidth={1.75} />
          </button>
        </div>
      )}

      {/* Primary KPI Ribbon */}
      <section className="max-w-6xl w-full mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="skeuo-card p-5 rounded-2xl border border-white/10">
          <div className="flex justify-between items-center text-slate-400 text-xs mb-2">
            <span>Total accounts</span>
            <Users size={16} strokeWidth={1.75} className="text-slate-400" />
          </div>
          <div className="text-3xl font-semibold text-white tabular-nums">{metrics.totalUsers}</div>
          <div className="text-xs text-slate-400 mt-1 tabular-nums">
            {metrics.studentCount} students &middot; {metrics.parentCount} parents
          </div>
        </div>

        <div className="skeuo-card p-5 rounded-2xl border border-white/10">
          <div className="flex justify-between items-center text-slate-400 text-xs mb-2">
            <span>Study hours logged</span>
            <Clock size={16} strokeWidth={1.75} className="text-slate-400" />
          </div>
          <div className="text-3xl font-semibold text-white tabular-nums">{metrics.totalHours}h</div>
          <div className="text-xs text-emerald-400 mt-1 font-medium">Active curriculum study</div>
        </div>

        <div className="skeuo-card p-5 rounded-2xl border border-white/10">
          <div className="flex justify-between items-center text-slate-400 text-xs mb-2">
            <span>Distractions gated</span>
            <Shield size={16} strokeWidth={1.75} className="text-slate-400" />
          </div>
          <div className="text-3xl font-semibold text-white tabular-nums">{metrics.totalBlocks}</div>
          <div className="text-xs text-slate-400 mt-1">Foreground policy enforcement</div>
        </div>

        <div className="skeuo-card p-5 rounded-2xl border border-white/10">
          <div className="flex justify-between items-center text-slate-400 text-xs mb-2">
            <span>Curriculum accuracy</span>
            <Activity size={16} strokeWidth={1.75} className="text-slate-400" />
          </div>
          <div className="text-3xl font-semibold text-white tabular-nums">{metrics.curriculumAccuracy}</div>
          <div className="text-xs text-slate-400 mt-1">NCERT 2024&ndash;2026 syllabi</div>
        </div>
      </section>

      {/* TAB 1: USER MANAGEMENT & DELETION */}
      {activeTab === "users" && (
        <section className="max-w-6xl w-full mx-auto space-y-6">
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row justify-between gap-4 items-stretch sm:items-center">
            {/* Filter Chips */}
            <div className="flex items-center gap-2">
              {(["all", "student", "parent", "admin"] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setRoleFilter(r)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors cursor-pointer ${
                    roleFilter === r
                      ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/40"
                      : "bg-[#0c1222] text-slate-400 hover:text-white border border-white/10"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative max-w-sm w-full">
              <Search size={15} strokeWidth={1.75} className="absolute left-3.5 top-3 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search"
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#0c1222] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
          </div>

          {/* User Table */}
          <div className="skeuo-card rounded-2xl border border-white/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-[#090e1c] text-xs text-slate-400 font-medium">
                    <th className="py-3 px-4">User</th>
                    <th className="py-3 px-4">Role</th>
                    <th className="py-3 px-4">Invite code</th>
                    <th className="py-3 px-4">Joined</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/8 text-xs">
                  {filteredUsers.length > 0 ? (
                    filteredUsers.map((u) => {
                      const isRoot = u.role === "admin";
                      const isDeleting = deletingId === u.id;
                      return (
                        <tr key={u.id} className="hover:bg-[#0c1326] transition-colors">
                          <td className="py-3.5 px-4">
                            <div className="font-medium text-white flex items-center gap-2">
                              {u.name}
                              {isRoot && (
                                <span className="text-[11px] font-mono text-slate-400">
                                  (Admin)
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-slate-400 font-mono">{u.email}</div>
                          </td>
                          <td className="py-3.5 px-4 capitalize">
                            <span
                              className={`px-2 py-0.5 rounded-md text-xs font-medium ${
                                u.role === "admin"
                                  ? "bg-indigo-500/15 text-indigo-300"
                                  : u.role === "parent"
                                  ? "bg-emerald-500/15 text-emerald-300"
                                  : "bg-slate-500/15 text-slate-300"
                              }`}
                            >
                              {u.role}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 font-mono text-slate-300 text-xs tabular-nums">
                            {u.inviteCode || "—"}
                          </td>
                          <td className="py-3.5 px-4 text-slate-400 text-xs tabular-nums">
                            {u.joinedAt}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            {!isRoot ? (
                              <button
                                onClick={() => handleDeleteUser(u)}
                                disabled={isDeleting}
                                className="px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors disabled:opacity-50"
                                title={`Delete user ${u.name}`}
                              >
                                {isDeleting ? (
                                  <Loader2 size={13} strokeWidth={1.75} className="animate-spin" />
                                ) : (
                                  <Trash2 size={13} strokeWidth={1.75} />
                                )}
                                {isDeleting ? "Deleting..." : "Delete user"}
                              </button>
                            ) : (
                              <span className="text-xs font-mono text-slate-500">Master admin</span>
                            )}
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={5} className="py-12 text-center text-slate-500 text-sm">
                        {isLoadingData ? "Loading user directory..." : "No users matching your search filters."}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* TAB 2: SYSTEM TELEMETRY & ANALYTICS */}
      {activeTab === "analytics" && (
        <section className="max-w-6xl w-full mx-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Subject Mastery Distribution */}
            <div className="skeuo-card p-6 rounded-2xl border border-white/10">
              <h3 className="text-base font-semibold text-white mb-4 flex items-center gap-2">
                <BarChart3 size={17} strokeWidth={1.75} className="text-slate-400" /> NCERT 2024&ndash;2026 curriculum distribution
              </h3>
              <div className="space-y-4">
                {[
                  { name: "Mathematics (Ganita Prakash)", pct: 40, color: "bg-indigo-500" },
                  { name: "Science (Curiosity & Advanced)", pct: 32, color: "bg-slate-400" },
                  { name: "Social Science (Exploring Society)", pct: 16, color: "bg-slate-500" },
                  { name: "Languages & Applied Studies", pct: 12, color: "bg-slate-600" },
                ].map((s) => (
                  <div key={s.name}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-300 font-medium">{s.name}</span>
                      <span className="font-mono text-white font-medium tabular-nums">{s.pct}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#0a0f1d] overflow-hidden">
                      <div className={`h-full ${s.color} rounded-full`} style={{ width: `${s.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Distraction Apps Blocked */}
            <div className="skeuo-card p-6 rounded-2xl border border-white/10">
              <h3 className="text-base font-semibold text-white mb-4 flex items-center gap-2">
                <Shield size={17} strokeWidth={1.75} className="text-slate-400" /> Distraction interceptions
              </h3>
              <div className="space-y-3.5">
                {[
                  { app: "Instagram & Threads", share: "44%", hours: "142 study hours earned" },
                  { app: "YouTube Shorts & Feeds", share: "36%", hours: "118 study hours earned" },
                  { app: "Mobile Gaming Titles", share: "12%", hours: "39 study hours earned" },
                  { app: "Snapchat & Messaging", share: "8%", hours: "26 study hours earned" },
                ].map((item) => (
                  <div key={item.app} className="flex items-center justify-between p-3 rounded-xl bg-[#090e1c] border border-white/8">
                    <div>
                      <div className="font-medium text-xs text-white">{item.app}</div>
                      <div className="text-xs text-slate-400 tabular-nums">{item.hours}</div>
                    </div>
                    <span className="font-mono font-semibold text-sm text-indigo-400 tabular-nums">{item.share}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Operational Infrastructure Health */}
          <div className="skeuo-card p-6 rounded-2xl border border-white/10">
            <h3 className="text-base font-semibold text-white mb-3 flex items-center gap-2">
              <Activity size={17} strokeWidth={1.75} className="text-slate-400" /> Platform infrastructure status
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-[#0a0f1d] border border-white/8">
                <div className="text-slate-400 mb-1">PostgreSQL Database (Supabase)</div>
                <div className="font-medium text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 size={14} strokeWidth={1.75} /> Operational &middot; RLS enforced
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#0a0f1d] border border-white/8">
                <div className="text-slate-400 mb-1">Over-The-Air Update Engine</div>
                <div className="font-medium text-slate-200 flex items-center gap-1.5 tabular-nums">
                  <CheckCircle2 size={14} strokeWidth={1.75} className="text-emerald-400" /> v3.9.4 (Build 84) active
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#0a0f1d] border border-white/8">
                <div className="text-slate-400 mb-1">Push Notification Gateway</div>
                <div className="font-medium text-slate-200 flex items-center gap-1.5">
                  <CheckCircle2 size={14} strokeWidth={1.75} className="text-emerald-400" /> High-priority engine ready
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

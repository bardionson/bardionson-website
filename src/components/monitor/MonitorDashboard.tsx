"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  Clock,
  Copy,
  Database,
  ExternalLink,
  FolderGit2,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Wallet,
} from "lucide-react";
import type {
  MonitorChain,
  MonitorConfigStatus,
  MonitorEvent,
  MonitorEventType,
  MonitorProject,
  MonitorRun,
  MonitorSyncState,
  MonitorWallet,
} from "@/lib/monitor/types";

interface DashboardStats {
  walletsCount: number;
  projectsCount: number;
  tokensCount: number;
  eventsCount: number;
  salesCount: number;
  listingsCount: number;
  offersCount: number;
  bidsCount: number;
  unemailedCount: number;
  lastRunAt: string | null;
  lastRunStatus: string | null;
}

interface DashboardPayload {
  config: MonitorConfigStatus;
  stats: DashboardStats;
  events: MonitorEvent[];
  wallets: MonitorWallet[];
  projects: MonitorProject[];
  runs: MonitorRun[];
  syncStates: MonitorSyncState[];
}

type TabKey = "feed" | "projects" | "wallets" | "runs";

const EVENT_STYLES: Record<MonitorEventType, string> = {
  sale: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  offer: "bg-blue-500/15 text-blue-300 border-blue-500/30",
  bid: "bg-purple-500/15 text-purple-300 border-purple-500/30",
  listing: "bg-amber-500/15 text-amber-300 border-amber-500/30",
};

const EVENT_LABELS: Record<MonitorEventType, string> = {
  sale: "SALE",
  offer: "OFFER",
  bid: "BID",
  listing: "LISTED",
};

function shortAddr(addr?: string | null): string {
  if (!addr) return "—";
  if (addr.length <= 12) return addr;
  return `${addr.slice(0, 6)}…${addr.slice(-4)}`;
}

function formatPrice(amount: number | null, currency: string | null): string {
  if (amount === null || amount === undefined || !Number.isFinite(amount)) {
    return "—";
  }
  const formatted =
    amount === 0
      ? "0"
      : amount < 0.0001
      ? amount.toExponential(2)
      : amount < 1
      ? amount.toFixed(4).replace(/0+$/, "").replace(/\.$/, "")
      : amount.toLocaleString("en-US", { maximumFractionDigits: 4 });
  return `${formatted} ${currency || ""}`.trim();
}

function formatTimeAgo(iso?: string | null): string {
  if (!iso) return "Never";
  const diffMs = Date.now() - new Date(iso).getTime();
  if (!Number.isFinite(diffMs) || diffMs < 0) return "Just now";
  const mins = Math.floor(diffMs / 60_000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function explorerUrl(chain: string, type: "tx" | "address", value: string): string | null {
  if (chain === "tezos") {
    return type === "tx"
      ? `https://tzkt.io/${value}`
      : `https://tzkt.io/${value}`;
  }
  const bases: Record<string, string> = {
    ethereum: "https://etherscan.io",
    optimism: "https://optimistic.etherscan.io",
    polygon: "https://polygonscan.com",
    shape: "https://shapescan.xyz",
    base: "https://basescan.org",
  };
  const base = bases[chain] || bases.ethereum;
  return `${base}/${type}/${value}`;
}

export default function MonitorDashboard({
  initialAuthenticated,
  initialConfig,
}: {
  initialAuthenticated: boolean;
  initialConfig: MonitorConfigStatus;
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [config, setConfig] = useState<MonitorConfigStatus>(initialConfig);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [data, setData] = useState<DashboardPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [banner, setBanner] = useState<{
    kind: "success" | "error" | "info";
    text: string;
  } | null>(null);

  const [tab, setTab] = useState<TabKey>("feed");
  const [eventType, setEventType] = useState<string>("all");
  const [chainFilter, setChainFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [projectSearch, setProjectSearch] = useState("");
  const [showAddProject, setShowAddProject] = useState(false);

  // Add wallet form
  const [newWalletAddr, setNewWalletAddr] = useState("");
  const [newWalletLabel, setNewWalletLabel] = useState("");

  // Add project form
  const [projName, setProjName] = useState("");
  const [projChain, setProjChain] = useState<MonitorChain>("ethereum");
  const [projSlug, setProjSlug] = useState("");
  const [projContract, setProjContract] = useState("");
  const [projTokenIds, setProjTokenIds] = useState("");
  const [projShared, setProjShared] = useState(false);

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (eventType !== "all") params.set("type", eventType);
      if (chainFilter !== "all") params.set("chain", chainFilter);
      if (search.trim()) params.set("q", search.trim());
      params.set("limit", "150");

      const res = await fetch(`/api/monitor/dashboard?${params.toString()}`, {
        cache: "no-store",
      });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        setBanner({
          kind: "error",
          text: err.error || `Failed to load dashboard (HTTP ${res.status}).`,
        });
        return;
      }
      const payload = (await res.json()) as DashboardPayload;
      setData(payload);
      setConfig(payload.config);
    } catch {
      setBanner({ kind: "error", text: "Network error loading dashboard." });
    } finally {
      setLoading(false);
    }
  }, [eventType, chainFilter, search]);

  useEffect(() => {
    if (authenticated) {
      fetchDashboard();
    }
  }, [authenticated, fetchDashboard]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/monitor/auth", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        error?: string;
        authenticated?: boolean;
        config?: MonitorConfigStatus;
      };
      if (!res.ok || !json.authenticated) {
        setAuthError(json.error || "Incorrect password.");
        return;
      }
      if (json.config) setConfig(json.config);
      setPassword("");
      setAuthenticated(true);
    } catch {
      setAuthError("Network error. Please try again.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/monitor/auth", { method: "DELETE" });
    setAuthenticated(false);
    setData(null);
    setBanner(null);
  };

  const handleRunCheck = async () => {
    setBusyAction("sync");
    setBanner({ kind: "info", text: "Checking OpenSea, SuperRare, and Tezos..." });
    try {
      const res = await fetch("/api/monitor/cron", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ sendEmail: true }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        status?: string;
        eventsInserted?: number;
        emailSent?: boolean;
        emailError?: string;
        error?: string;
      };
      if (!res.ok) {
        setBanner({ kind: "error", text: json.error || "Sync check failed." });
        return;
      }
      const parts = [
        `Sync ${json.status}: ${json.eventsInserted ?? 0} new event(s) saved`,
        json.emailSent ? "digest email sent" : null,
        json.emailError ? `email issue: ${json.emailError}` : null,
      ].filter(Boolean);
      setBanner({
        kind: json.status === "error" ? "error" : "success",
        text: parts.join(" · "),
      });
      await fetchDashboard();
    } catch {
      setBanner({ kind: "error", text: "Network error running sync check." });
    } finally {
      setBusyAction(null);
    }
  };

  const handleSeedGallery = async () => {
    setBusyAction("seed");
    setBanner(null);
    try {
      const res = await fetch("/api/monitor/seed", { method: "POST" });
      const json = (await res.json().catch(() => ({}))) as {
        walletsAdded?: number;
        walletsTotal?: number;
        projectsUpserted?: number;
        tokensTracked?: number;
        error?: string;
      };
      if (!res.ok) {
        setBanner({ kind: "error", text: json.error || "Catalog sync failed." });
        return;
      }
      setBanner({
        kind: "success",
        text: `Gallery synced: ${json.projectsUpserted} projects (${json.tokensTracked} tokens) and ${json.walletsTotal} default wallets ensured.`,
      });
      await fetchDashboard();
    } catch {
      setBanner({ kind: "error", text: "Network error syncing gallery catalog." });
    } finally {
      setBusyAction(null);
    }
  };

  const handleTestEmail = async () => {
    setBusyAction("email");
    setBanner(null);
    try {
      const res = await fetch("/api/monitor/test-email", { method: "POST" });
      const json = (await res.json().catch(() => ({}))) as {
        sent?: boolean;
        to?: string[];
        error?: string;
      };
      if (!res.ok || !json.sent) {
        setBanner({
          kind: "error",
          text: json.error || "Test email could not be sent.",
        });
        return;
      }
      setBanner({
        kind: "success",
        text: `Test email sent to ${(json.to || []).join(", ")}.`,
      });
    } catch {
      setBanner({ kind: "error", text: "Network error sending test email." });
    } finally {
      setBusyAction(null);
    }
  };

  const handleAddWallet = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyAction("add-wallet");
    setBanner(null);
    try {
      const res = await fetch("/api/monitor/wallets", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          address: newWalletAddr,
          label: newWalletLabel,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setBanner({ kind: "error", text: json.error || "Could not add wallet." });
        return;
      }
      setNewWalletAddr("");
      setNewWalletLabel("");
      setBanner({ kind: "success", text: "Wallet added to monitor." });
      await fetchDashboard();
    } finally {
      setBusyAction(null);
    }
  };

  const handleToggleWallet = async (w: MonitorWallet) => {
    await fetch("/api/monitor/wallets", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: w.id, enabled: !w.enabled }),
    });
    await fetchDashboard();
  };

  const handleDeleteWallet = async (id: number) => {
    await fetch(`/api/monitor/wallets?id=${id}`, { method: "DELETE" });
    await fetchDashboard();
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyAction("add-project");
    setBanner(null);
    try {
      const res = await fetch("/api/monitor/projects", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: projName,
          chain: projChain,
          slug: projSlug || undefined,
          contract_address: projContract || undefined,
          token_ids: projTokenIds || undefined,
          is_shared_contract: projShared,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setBanner({ kind: "error", text: json.error || "Could not add project." });
        return;
      }
      setProjName("");
      setProjSlug("");
      setProjContract("");
      setProjTokenIds("");
      setProjShared(false);
      setShowAddProject(false);
      setBanner({ kind: "success", text: "Project added to monitor." });
      await fetchDashboard();
    } finally {
      setBusyAction(null);
    }
  };

  const handleToggleProject = async (p: MonitorProject) => {
    await fetch("/api/monitor/projects", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: p.id, enabled: !p.enabled }),
    });
    await fetchDashboard();
  };

  const handleDeleteProject = async (id: number) => {
    await fetch(`/api/monitor/projects?id=${id}`, { method: "DELETE" });
    await fetchDashboard();
  };

  const filteredProjects = useMemo(() => {
    const list = data?.projects || [];
    const q = projectSearch.trim().toLowerCase();
    if (!q) return list;
    return list.filter((p) =>
      [p.name, p.slug, p.contract_address, p.chain, p.source]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [data?.projects, projectSearch]);

  if (!authenticated) {
    return (
      <div className="container mx-auto px-4 py-20 min-h-[80vh] flex items-center justify-center">
        <div className="max-w-md w-full glassmorphism rounded-3xl p-8 text-center">
          <div className="w-14 h-14 mx-auto bg-primary/10 border border-primary/30 rounded-full flex items-center justify-center mb-5">
            <Lock className="w-6 h-6 text-primary" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">
            Art &amp; Wallet Monitor
          </h1>
          <p className="text-white/60 text-sm mb-6">
            Private studio dashboard for tracking listings, sales, offers, and
            bids across your wallets and collections.
          </p>

          {!config.adminPassword ? (
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-left text-xs text-amber-200 space-y-2">
              <p className="font-semibold">Setup required</p>
              <p>
                Set <code className="text-white">MONITOR_ADMIN_PASSWORD</code> in
                your environment variables to unlock this dashboard.
              </p>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-3">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Admin Password"
                className="w-full bg-black/40 border border-white/15 rounded-xl px-4 py-3 text-white text-center tracking-widest focus:outline-none focus:border-primary"
              />
              <button
                type="submit"
                disabled={authLoading}
                className="w-full bg-primary hover:bg-primary-dark disabled:opacity-60 text-white rounded-xl px-6 py-3 font-medium transition-colors flex items-center justify-center gap-2"
              >
                {authLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                Sign In
              </button>
              {authError && (
                <p className="text-sm text-red-400">{authError}</p>
              )}
            </form>
          )}
        </div>
      </div>
    );
  }

  const stats = data?.stats;

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl space-y-6">
      {/* Header */}
      <header className="glassmorphism rounded-3xl p-6 md:p-8 flex flex-col gap-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-1">
              Studio Admin
            </p>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
              Art &amp; Wallet Monitor
            </h1>
            <p className="text-sm text-white/60 mt-1">
              Alerts sent via Resend to{" "}
              <span className="text-white/90 font-medium">{config.alertEmail}</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleRunCheck}
              disabled={busyAction !== null || !config.database}
              className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-dark disabled:opacity-50 text-white px-4 py-2 text-sm font-medium transition-colors"
            >
              {busyAction === "sync" ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4" />
              )}
              Run Check Now
            </button>
            <button
              type="button"
              onClick={handleSeedGallery}
              disabled={busyAction !== null || !config.database}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 disabled:opacity-50 px-4 py-2 text-sm font-medium transition-colors"
            >
              {busyAction === "seed" ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Database className="w-4 h-4" />
              )}
              Sync Gallery Catalog
            </button>
            <button
              type="button"
              onClick={handleTestEmail}
              disabled={busyAction !== null || !config.resend}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 disabled:opacity-50 px-4 py-2 text-sm font-medium transition-colors"
            >
              {busyAction === "email" ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Mail className="w-4 h-4" />
              )}
              Test Email
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 hover:bg-white/10 px-4 py-2 text-sm text-white/70 hover:text-white transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Config readiness strip */}
        <div className="flex flex-wrap gap-2 text-xs">
          {[
            { label: "Neon DB", ok: config.database },
            { label: "OpenSea API", ok: config.opensea },
            { label: "Alchemy / SuperRare", ok: config.alchemy },
            { label: "Tezos Objkt", ok: true },
            { label: "Resend Email", ok: config.resend },
            { label: "Cron Secret", ok: config.cronSecret },
          ].map((item) => (
            <span
              key={item.label}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 border ${
                item.ok
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                  : "border-amber-500/30 bg-amber-500/10 text-amber-200"
              }`}
            >
              {item.ok ? (
                <CheckCircle2 className="w-3.5 h-3.5" />
              ) : (
                <AlertCircle className="w-3.5 h-3.5" />
              )}
              {item.label}
            </span>
          ))}
        </div>
      </header>

      {banner && (
        <div
          className={`rounded-2xl border px-4 py-3 text-sm flex items-center gap-2 ${
            banner.kind === "success"
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
              : banner.kind === "error"
              ? "border-red-500/30 bg-red-500/10 text-red-200"
              : "border-primary/30 bg-primary/10 text-indigo-200"
          }`}
        >
          {banner.kind === "error" ? (
            <AlertCircle className="w-4 h-4 shrink-0" />
          ) : banner.kind === "success" ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <Loader2 className="w-4 h-4 animate-spin shrink-0" />
          )}
          <span>{banner.text}</span>
        </div>
      )}

      {!config.database && (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 text-sm text-amber-100">
          <p className="font-semibold mb-1">Neon Postgres is not connected yet.</p>
          <p className="text-amber-200/80">
            Add <code className="text-white">DATABASE_URL</code> (your Neon
            connection string) in Vercel environment variables and redeploy.
            Tables and your gallery catalog will initialize automatically on the
            first sync. See <code>docs/art-monitor-setup.md</code> for the full
            checklist.
          </p>
        </div>
      )}

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glassmorphism rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-white/50 mb-2">
            <span>Wallets</span>
            <Wallet className="w-4 h-4 text-primary" />
          </div>
          <div className="text-2xl font-bold">{stats?.walletsCount ?? 0}</div>
          <div className="text-xs text-white/50 mt-1">
            {(data?.wallets || []).filter((w) => w.chain_family === "evm").length} EVM ·{" "}
            {(data?.wallets || []).filter((w) => w.chain_family === "tezos").length} Tezos
          </div>
        </div>
        <div className="glassmorphism rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-white/50 mb-2">
            <span>Projects</span>
            <FolderGit2 className="w-4 h-4 text-primary" />
          </div>
          <div className="text-2xl font-bold">{stats?.projectsCount ?? 0}</div>
          <div className="text-xs text-white/50 mt-1">
            {(stats?.tokensCount ?? 0).toLocaleString()} tracked tokens
          </div>
        </div>
        <div className="glassmorphism rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-white/50 mb-2">
            <span>Events Detected</span>
            <Activity className="w-4 h-4 text-primary" />
          </div>
          <div className="text-2xl font-bold">{stats?.eventsCount ?? 0}</div>
          <div className="text-xs text-white/50 mt-1">
            {stats?.salesCount ?? 0} sales · {stats?.listingsCount ?? 0} listings ·{" "}
            {(stats?.offersCount ?? 0) + (stats?.bidsCount ?? 0)} offers/bids
          </div>
        </div>
        <div className="glassmorphism rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-white/50 mb-2">
            <span>Last Sync</span>
            <Clock className="w-4 h-4 text-primary" />
          </div>
          <div className="text-2xl font-bold">{formatTimeAgo(stats?.lastRunAt)}</div>
          <div className="text-xs text-white/50 mt-1">
            Status: {stats?.lastRunStatus || "Not run yet"}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-white/10 pb-3">
        {(
          [
            { key: "feed", label: "Activity Feed", count: stats?.eventsCount },
            { key: "projects", label: "Projects & Contracts", count: stats?.projectsCount },
            { key: "wallets", label: "Wallets", count: stats?.walletsCount },
            { key: "runs", label: "Sync Runs & Health", count: data?.runs.length },
          ] as Array<{ key: TabKey; label: string; count?: number }>
        ).map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              tab === t.key
                ? "bg-primary text-white"
                : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            {t.label}
            {typeof t.count === "number" && (
              <span className="ml-2 text-xs opacity-75">{t.count}</span>
            )}
          </button>
        ))}
      </div>

      {/* TAB: FEED */}
      {tab === "feed" && (
        <section className="space-y-4">
          <div className="glassmorphism rounded-2xl p-4 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {["all", "sale", "listing", "offer", "bid"].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setEventType(t)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize border transition-colors ${
                    eventType === t
                      ? "bg-primary/20 border-primary/50 text-white"
                      : "bg-white/5 border-white/10 text-white/60 hover:text-white"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              <select
                value={chainFilter}
                onChange={(e) => setChainFilter(e.target.value)}
                className="bg-black/40 border border-white/15 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-primary"
              >
                <option value="all">All chains</option>
                <option value="ethereum">Ethereum</option>
                <option value="optimism">Optimism</option>
                <option value="polygon">Polygon</option>
                <option value="shape">Shape</option>
                <option value="base">Base</option>
                <option value="tezos">Tezos</option>
              </select>

              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search art, project, wallet..."
                  className="bg-black/40 border border-white/15 rounded-xl pl-8 pr-3 py-1.5 text-xs text-white focus:outline-none focus:border-primary w-56"
                />
              </div>
            </div>
          </div>

          <div className="glassmorphism rounded-2xl overflow-hidden">
            {loading && !data ? (
              <div className="p-12 text-center text-white/60 flex items-center justify-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" /> Loading events...
              </div>
            ) : (data?.events || []).length === 0 ? (
              <div className="p-12 text-center text-white/50 text-sm">
                No events matching your filters yet. Click{" "}
                <strong className="text-white/80">Run Check Now</strong> to poll
                OpenSea, SuperRare, and Tezos.
              </div>
            ) : (
              <div className="divide-y divide-white/10">
                {(data?.events || []).map((ev) => {
                  const txUrl = ev.tx_hash
                    ? explorerUrl(ev.chain, "tx", ev.tx_hash)
                    : null;
                  return (
                    <div
                      key={ev.id}
                      className="p-4 flex flex-col sm:flex-row sm:items-center gap-4 hover:bg-white/[0.03] transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        {ev.image_url ? (
                          <img
                            src={ev.image_url}
                            alt={ev.token_name || "Artwork"}
                            className="w-14 h-14 rounded-xl object-cover border border-white/10 shrink-0 bg-black/40"
                          />
                        ) : (
                          <div className="w-14 h-14 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-[10px] text-white/40 shrink-0">
                            ART
                          </div>
                        )}

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span
                              className={`text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full border ${EVENT_STYLES[ev.event_type]}`}
                            >
                              {EVENT_LABELS[ev.event_type]}
                            </span>
                            <span className="text-xs text-white/50">
                              {ev.marketplace} · {ev.chain}
                            </span>
                            {ev.emailed_at && (
                              <span className="text-[10px] text-emerald-300/80 border border-emerald-500/20 bg-emerald-500/10 rounded-full px-2 py-0.5">
                                Emailed
                              </span>
                            )}
                          </div>
                          <div className="font-semibold text-sm truncate">
                            {ev.token_name || ev.project_name || `Token #${ev.token_id}`}
                          </div>
                          <div className="text-xs text-white/50 truncate">
                            {ev.project_name || "—"}
                            {ev.maker_address ? ` · From ${shortAddr(ev.maker_address)}` : ""}
                            {ev.taker_address ? ` → ${shortAddr(ev.taker_address)}` : ""}
                          </div>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1 shrink-0">
                        <div className="font-bold text-sm">
                          {formatPrice(ev.price_amount, ev.price_currency)}
                        </div>
                        <div className="text-xs text-white/45">
                          {formatTimeAgo(ev.occurred_at)} ·{" "}
                          {new Date(ev.occurred_at).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-3 text-xs">
                          {ev.marketplace_url && (
                            <a
                              href={ev.marketplace_url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-primary hover:underline inline-flex items-center gap-1"
                            >
                              {ev.marketplace}
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                          {txUrl && (
                            <a
                              href={txUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-white/50 hover:text-white inline-flex items-center gap-1"
                            >
                              Tx <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* TAB: PROJECTS */}
      {tab === "projects" && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                value={projectSearch}
                onChange={(e) => setProjectSearch(e.target.value)}
                placeholder="Filter projects or contracts..."
                className="w-full bg-black/40 border border-white/15 rounded-xl pl-8 pr-3 py-2 text-sm text-white focus:outline-none focus:border-primary"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowAddProject((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-dark px-4 py-2 text-sm font-medium text-white"
            >
              <Plus className="w-4 h-4" />
              Add Project / Contract
            </button>
          </div>

          {showAddProject && (
            <form
              onSubmit={handleAddProject}
              className="glassmorphism rounded-2xl p-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-3"
            >
              <input
                required
                value={projName}
                onChange={(e) => setProjName(e.target.value)}
                placeholder="Project name (e.g. Tezos Editions)"
                className="bg-black/40 border border-white/15 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-primary"
              />
              <select
                value={projChain}
                onChange={(e) => setProjChain(e.target.value as MonitorChain)}
                className="bg-black/40 border border-white/15 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-primary"
              >
                <option value="ethereum">Ethereum</option>
                <option value="optimism">Optimism</option>
                <option value="polygon">Polygon</option>
                <option value="shape">Shape</option>
                <option value="base">Base</option>
                <option value="tezos">Tezos</option>
              </select>
              <input
                value={projSlug}
                onChange={(e) => setProjSlug(e.target.value)}
                placeholder="OpenSea slug (optional)"
                className="bg-black/40 border border-white/15 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-primary"
              />
              <input
                value={projContract}
                onChange={(e) => setProjContract(e.target.value)}
                placeholder={
                  projChain === "tezos"
                    ? "Contract (KT1...)"
                    : "Contract address (0x...)"
                }
                className="bg-black/40 border border-white/15 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-primary"
              />
              <input
                value={projTokenIds}
                onChange={(e) => setProjTokenIds(e.target.value)}
                placeholder="Token IDs (comma-separated, optional)"
                className="bg-black/40 border border-white/15 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-primary"
              />
              <label className="flex items-center gap-2 text-xs text-white/75 px-2">
                <input
                  type="checkbox"
                  checked={projShared}
                  onChange={(e) => setProjShared(e.target.checked)}
                />
                Shared contract (only alert listed token IDs)
              </label>
              <div className="sm:col-span-2 lg:col-span-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddProject(false)}
                  className="px-4 py-2 rounded-xl text-xs text-white/60 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={busyAction === "add-project"}
                  className="px-5 py-2 rounded-xl bg-primary hover:bg-primary-dark text-sm font-medium text-white disabled:opacity-50"
                >
                  Save Project
                </button>
              </div>
            </form>
          )}

          <div className="glassmorphism rounded-2xl overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-wider text-white/45 border-b border-white/10">
                <tr>
                  <th className="py-3 px-4">Project</th>
                  <th className="py-3 px-4">Chain</th>
                  <th className="py-3 px-4">OpenSea Slug</th>
                  <th className="py-3 px-4">Contract</th>
                  <th className="py-3 px-4">Tokens</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredProjects.map((p) => (
                  <tr key={p.id} className={p.enabled ? "" : "opacity-50"}>
                    <td className="py-3 px-4">
                      <div className="font-medium">{p.name}</div>
                      <div className="flex gap-2 mt-0.5 text-[11px] text-white/45">
                        <span>{p.source}</span>
                        {p.is_shared_contract && (
                          <span className="text-amber-300 border border-amber-500/30 bg-amber-500/10 px-1.5 rounded">
                            shared
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-xs text-white/70">{p.chain}</td>
                    <td className="py-3 px-4 text-xs font-mono text-white/60">
                      {p.slug || "—"}
                    </td>
                    <td className="py-3 px-4 text-xs font-mono text-white/60">
                      {shortAddr(p.contract_address)}
                    </td>
                    <td className="py-3 px-4 text-xs text-white/70">
                      {Array.isArray(p.token_ids) ? p.token_ids.length : "all"}
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleToggleProject(p)}
                        className={`text-xs px-2.5 py-1 rounded-full border mr-2 ${
                          p.enabled
                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                            : "border-white/15 bg-white/5 text-white/50"
                        }`}
                      >
                        {p.enabled ? "On" : "Paused"}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteProject(p.id)}
                        aria-label={`Delete ${p.name}`}
                        className="text-white/40 hover:text-red-400 align-middle"
                      >
                        <Trash2 className="w-4 h-4 inline" />
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredProjects.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-white/50 text-sm">
                      No projects yet. Click <strong>Sync Gallery Catalog</strong> to
                      import all collections from your site.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB: WALLETS */}
      {tab === "wallets" && (
        <section className="space-y-4">
          <form
            onSubmit={handleAddWallet}
            className="glassmorphism rounded-2xl p-5 flex flex-col md:flex-row gap-3"
          >
            <input
              required
              value={newWalletAddr}
              onChange={(e) => setNewWalletAddr(e.target.value)}
              placeholder="0x... (EVM) or tz1... / tz2... / KT1... (Tezos)"
              className="flex-1 bg-black/40 border border-white/15 rounded-xl px-4 py-2.5 text-sm font-mono text-white focus:outline-none focus:border-primary"
            />
            <input
              value={newWalletLabel}
              onChange={(e) => setNewWalletLabel(e.target.value)}
              placeholder="Label (e.g. Objkt / Vault)"
              className="md:w-56 bg-black/40 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary"
            />
            <button
              type="submit"
              disabled={busyAction === "add-wallet"}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-dark disabled:opacity-50 px-5 py-2.5 text-sm font-medium text-white"
            >
              <Plus className="w-4 h-4" />
              Add Wallet
            </button>
          </form>

          <div className="glassmorphism rounded-2xl divide-y divide-white/10">
            {(data?.wallets || []).map((w) => {
              const exp = explorerUrl(
                w.chain_family === "tezos" ? "tezos" : "ethereum",
                "address",
                w.address
              );
              return (
                <div
                  key={w.id}
                  className={`p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    w.enabled ? "" : "opacity-50"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border border-primary/30 bg-primary/10 text-primary">
                        {w.chain_family}
                      </span>
                      <span className="font-semibold text-sm">
                        {w.label || "Wallet"}
                      </span>
                    </div>
                    <div className="text-xs font-mono text-white/70 break-all flex items-center gap-2">
                      {w.address}
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(w.address);
                          setBanner({ kind: "info", text: "Wallet address copied." });
                        }}
                        className="text-white/40 hover:text-white"
                        aria-label="Copy wallet address"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      {exp && (
                        <a
                          href={exp}
                          target="_blank"
                          rel="noreferrer"
                          className="text-white/40 hover:text-primary"
                          aria-label="Open in explorer"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleToggleWallet(w)}
                      className={`text-xs px-3 py-1 rounded-full border ${
                        w.enabled
                          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                          : "border-white/15 bg-white/5 text-white/50"
                      }`}
                    >
                      {w.enabled ? "Enabled" : "Paused"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteWallet(w.id)}
                      className="text-white/40 hover:text-red-400 p-1"
                      aria-label="Delete wallet"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
            {(data?.wallets || []).length === 0 && (
              <div className="p-10 text-center text-white/50 text-sm">
                No wallets configured yet. Add an EVM or Tezos wallet above, or
                click <strong>Sync Gallery Catalog</strong>.
              </div>
            )}
          </div>
        </section>
      )}

      {/* TAB: RUNS & HEALTH */}
      {tab === "runs" && (
        <section className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            {(data?.syncStates || []).map((s) => (
              <div key={s.source_key} className="glassmorphism rounded-2xl p-4 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-semibold uppercase text-xs tracking-wider">
                    {s.source_key}
                  </span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full border ${
                      s.last_status === "ok"
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                        : "border-red-500/30 bg-red-500/10 text-red-300"
                    }`}
                  >
                    {s.last_status}
                  </span>
                </div>
                <div className="text-xs text-white/60">
                  Last run: {formatTimeAgo(s.last_run_at)}
                </div>
                <div className="text-xs text-white/60">
                  Events found last run: {s.events_found}
                </div>
                {s.cursor_block && (
                  <div className="text-xs font-mono text-white/45">
                    Block: {s.cursor_block}
                  </div>
                )}
                {s.last_error && (
                  <div className="text-xs text-red-300 pt-1">{s.last_error}</div>
                )}
              </div>
            ))}
          </div>

          <div className="glassmorphism rounded-2xl overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-wider text-white/45 border-b border-white/10">
                <tr>
                  <th className="py-3 px-4">Started</th>
                  <th className="py-3 px-4">Trigger</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Inserted</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {(data?.runs || []).map((r) => (
                  <tr key={r.id}>
                    <td className="py-3 px-4 text-xs whitespace-nowrap">
                      {new Date(r.started_at).toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-xs text-white/70">{r.trigger}</td>
                    <td className="py-3 px-4 text-xs">{r.status}</td>
                    <td className="py-3 px-4 text-xs">{r.events_inserted}</td>
                    <td className="py-3 px-4 text-xs">
                      {r.email_sent ? "Sent" : "—"}
                    </td>
                    <td className="py-3 px-4 text-xs text-red-300 max-w-md truncate">
                      {r.error_message || "OK"}
                    </td>
                  </tr>
                ))}
                {(data?.runs || []).length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-white/50 text-sm">
                      No sync runs recorded yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}

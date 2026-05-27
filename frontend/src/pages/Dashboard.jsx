import React, { useEffect, useMemo, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  TrendingUp,
  Search,
  LogOut,
  Trash2,
  StickyNote,
  X,
  Send,
  Loader2,
  Mail,
  Phone,
  Building2,
  CircleDot,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import api, { formatApiErrorDetail } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";

const STATUSES = ["all", "new", "contacted", "converted"];

const statusStyles = {
  new: "bg-sky-500/15 text-sky-300 border-sky-500/30",
  contacted: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  converted: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
};

function StatusPill({ status }) {
  return (
    <span
      data-testid={`status-pill-${status}`}
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium uppercase tracking-wider ${statusStyles[status] || ""}`}
    >
      <CircleDot className="h-3 w-3" />
      {status}
    </span>
  );
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState({ total: 0, new: 0, contacted: 0, converted: 0, this_week: 0, conversion_rate: 0 });
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (statusFilter !== "all") params.status = statusFilter;
      if (search) params.q = search;
      const [{ data: list }, { data: s }] = await Promise.all([
        api.get("/leads", { params }),
        api.get("/leads/stats"),
      ]);
      setLeads(list);
      setStats(s);
    } catch (e) {
      toast.error(formatApiErrorDetail(e.response?.data?.detail) || "Failed to load leads");
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  // Refresh selected from latest list
  useEffect(() => {
    if (!selected) return;
    const updated = leads.find((l) => l.id === selected.id);
    if (updated) setSelected(updated);
  }, [leads, selected]);

  const updateStatus = async (id, status) => {
    try {
      const { data } = await api.patch(`/leads/${id}/status`, { status });
      setLeads((prev) => prev.map((l) => (l.id === id ? data : l)));
      toast.success(`Marked as ${status}`);
      fetchLeads();
    } catch (e) {
      toast.error(formatApiErrorDetail(e.response?.data?.detail) || "Update failed");
    }
  };

  const deleteLead = async (id) => {
    if (!window.confirm("Delete this lead permanently?")) return;
    try {
      await api.delete(`/leads/${id}`);
      setLeads((prev) => prev.filter((l) => l.id !== id));
      if (selected?.id === id) setSelected(null);
      toast.success("Lead deleted");
      fetchLeads();
    } catch (e) {
      toast.error(formatApiErrorDetail(e.response?.data?.detail) || "Delete failed");
    }
  };

  const onLogout = async () => {
    await logout();
    navigate("/admin/login", { replace: true });
  };

  const statCards = useMemo(
    () => [
      { label: "Total leads", value: stats.total, accent: "text-foreground", icon: Users },
      { label: "New this week", value: stats.this_week, accent: "text-sky-300", icon: Sparkles },
      { label: "In contact", value: stats.contacted, accent: "text-amber-300", icon: Mail },
      { label: "Conversion rate", value: `${stats.conversion_rate}%`, accent: "text-emerald-300", icon: TrendingUp },
    ],
    [stats]
  );

  return (
    <div data-testid="dashboard-page" className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        {/* SIDEBAR */}
        <aside className="hidden w-64 shrink-0 border-r border-border bg-card lg:flex lg:flex-col">
          <div className="border-b border-border p-6">
            <p className="font-display text-xl font-black tracking-tighter">
              luma<span className="text-muted-foreground">.</span>cmd
            </p>
            <p className="mt-1 text-xs text-muted-foreground">Studio command room</p>
          </div>

          <nav className="flex-1 space-y-1 p-4">
            <SidebarItem icon={LayoutDashboard} label="Overview" active />
            <SidebarItem icon={Users} label="All leads" badge={stats.total} />
            <SidebarItem icon={TrendingUp} label="Analytics" />
            <SidebarItem icon={StickyNote} label="Notes archive" />
          </nav>

          <div className="border-t border-border p-4">
            <div className="rounded-xl border border-border bg-secondary/50 p-4">
              <p className="text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                Signed in
              </p>
              <p className="mt-2 truncate text-sm font-semibold">{user?.email}</p>
              <button
                data-testid="dashboard-logout-button"
                onClick={onLogout}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium hover:bg-accent"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign out
              </button>
            </div>
          </div>
        </aside>

        {/* MAIN */}
        <main className="min-w-0 flex-1">
          {/* HEADER */}
          <header className="sticky top-0 z-20 flex items-center justify-between border-b border-border bg-background/85 px-6 py-4 backdrop-blur-xl lg:px-10">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                [ Mini CRM ]
              </p>
              <h1 className="mt-1 font-display text-2xl font-black tracking-tighter lg:text-3xl">
                Lead pipeline
              </h1>
            </div>
            <div className="hidden items-center gap-3 sm:flex">
              <button
                data-testid="dashboard-refresh-button"
                onClick={fetchLeads}
                className="rounded-full border border-border px-4 py-2 text-xs font-medium hover:bg-accent"
              >
                Refresh
              </button>
              <button
                data-testid="dashboard-logout-top"
                onClick={onLogout}
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-background lg:hidden"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign out
              </button>
            </div>
          </header>

          <div className="px-6 py-8 lg:px-10">
            {/* STATS */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {statCards.map((s, i) => (
                <motion.div
                  key={s.label}
                  data-testid={`dashboard-stat-${i}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="rounded-xl border border-border bg-card p-5"
                >
                  <div className="flex items-start justify-between">
                    <p className="text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                      {s.label}
                    </p>
                    <s.icon className={`h-4 w-4 ${s.accent}`} />
                  </div>
                  <p className={`mt-4 font-display text-4xl font-black tracking-tighter ${s.accent}`}>
                    {s.value}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* FILTERS */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2">
                {STATUSES.map((s) => (
                  <button
                    key={s}
                    data-testid={`filter-${s}`}
                    onClick={() => setStatusFilter(s)}
                    className={`rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-wider transition-all ${
                      statusFilter === s
                        ? "border-foreground bg-foreground text-background"
                        : "border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  data-testid="dashboard-search-input"
                  placeholder="Search name, email, message…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-full border border-input bg-card py-2 pl-10 pr-4 text-sm outline-none transition-colors focus:border-foreground sm:w-80"
                />
              </div>
            </div>

            {/* TABLE */}
            <div className="mt-6 overflow-hidden rounded-xl border border-border bg-card">
              <div className="hidden grid-cols-12 gap-4 border-b border-border bg-secondary/50 px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground md:grid">
                <div className="col-span-3">Lead</div>
                <div className="col-span-3">Contact</div>
                <div className="col-span-2">Service</div>
                <div className="col-span-2">Status</div>
                <div className="col-span-2 text-right">Actions</div>
              </div>
              {loading ? (
                <div className="flex items-center justify-center py-20 text-muted-foreground">
                  <Loader2 className="h-5 w-5 animate-spin" />
                </div>
              ) : leads.length === 0 ? (
                <div data-testid="dashboard-empty" className="px-6 py-20 text-center">
                  <p className="font-display text-2xl font-bold tracking-tight">No leads yet.</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Submissions from the contact form will show up here.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {leads.map((lead) => (
                    <div
                      key={lead.id}
                      data-testid={`lead-row-${lead.id}`}
                      className="grid grid-cols-1 gap-3 px-6 py-4 transition-colors hover:bg-secondary/30 md:grid-cols-12 md:gap-4 md:items-center"
                    >
                      <div className="md:col-span-3">
                        <p className="font-semibold">{lead.name}</p>
                        <p className="text-xs text-muted-foreground">{lead.company || "—"}</p>
                      </div>
                      <div className="text-sm text-muted-foreground md:col-span-3">
                        <p className="truncate">{lead.email}</p>
                        <p className="truncate">{lead.phone || "—"}</p>
                      </div>
                      <div className="text-sm md:col-span-2">{lead.service || "—"}</div>
                      <div className="md:col-span-2">
                        <select
                          value={lead.status}
                          onChange={(e) => updateStatus(lead.id, e.target.value)}
                          data-testid={`lead-status-select-${lead.id}`}
                          className="rounded-md border border-input bg-background px-2 py-1.5 text-xs font-medium uppercase tracking-wider outline-none focus:border-foreground"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="converted">Converted</option>
                        </select>
                      </div>
                      <div className="flex items-center justify-end gap-2 md:col-span-2">
                        <button
                          onClick={() => setSelected(lead)}
                          data-testid={`lead-open-${lead.id}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium hover:bg-accent"
                        >
                          Open <ArrowUpRight className="h-3 w-3" />
                        </button>
                        <button
                          onClick={() => deleteLead(lead.id)}
                          data-testid={`lead-delete-${lead.id}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-destructive hover:text-destructive"
                          aria-label="Delete lead"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* DETAIL DRAWER */}
      {selected && (
        <LeadDrawer
          lead={selected}
          onClose={() => setSelected(null)}
          onUpdated={(updated) => {
            setLeads((prev) => prev.map((l) => (l.id === updated.id ? updated : l)));
            setSelected(updated);
            fetchLeads();
          }}
          onStatusChange={(status) => updateStatus(selected.id, status)}
          onDelete={() => deleteLead(selected.id)}
        />
      )}
    </div>
  );
}

function SidebarItem({ icon: Icon, label, active, badge }) {
  return (
    <button
      data-testid={`sidebar-${label.toLowerCase().replace(/\s+/g, "-")}`}
      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
        active
          ? "bg-secondary text-foreground"
          : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
      }`}
    >
      <Icon className="h-4 w-4" />
      <span className="flex-1 text-left">{label}</span>
      {badge != null && (
        <span className="rounded-full border border-border px-2 py-0.5 text-[10px] font-semibold">
          {badge}
        </span>
      )}
    </button>
  );
}

function LeadDrawer({ lead, onClose, onUpdated, onStatusChange, onDelete }) {
  const [note, setNote] = useState("");
  const [posting, setPosting] = useState(false);

  const addNote = async (e) => {
    e.preventDefault();
    if (!note.trim()) return;
    setPosting(true);
    try {
      const { data } = await api.post(`/leads/${lead.id}/notes`, { body: note.trim() });
      onUpdated(data);
      setNote("");
      toast.success("Note added");
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail) || "Failed to add note");
    } finally {
      setPosting(false);
    }
  };

  const removeNote = async (noteId) => {
    try {
      const { data } = await api.delete(`/leads/${lead.id}/notes/${noteId}`);
      onUpdated(data);
      toast.success("Note removed");
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail) || "Failed");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex" data-testid="lead-drawer">
      <button
        aria-label="Close"
        onClick={onClose}
        className="flex-1 bg-black/60 backdrop-blur-sm"
        data-testid="lead-drawer-backdrop"
      />
      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 280 }}
        className="flex h-full w-full max-w-xl flex-col border-l border-border bg-background"
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Lead detail
            </p>
            <h2 className="mt-1 font-display text-2xl font-black tracking-tighter">{lead.name}</h2>
          </div>
          <button
            data-testid="lead-drawer-close"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border hover:bg-accent"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-thin px-6 py-6">
          {/* Meta */}
          <div className="grid gap-3 sm:grid-cols-2">
            <Meta icon={Mail} label="Email" value={lead.email} />
            <Meta icon={Phone} label="Phone" value={lead.phone || "—"} />
            <Meta icon={Building2} label="Company" value={lead.company || "—"} />
            <Meta icon={Sparkles} label="Budget" value={lead.budget || "—"} />
          </div>

          <div className="mt-6 flex items-center gap-3">
            <StatusPill status={lead.status} />
            <select
              value={lead.status}
              onChange={(e) => onStatusChange(e.target.value)}
              data-testid="lead-drawer-status-select"
              className="rounded-md border border-input bg-background px-3 py-1.5 text-xs font-medium uppercase tracking-wider"
            >
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="converted">Converted</option>
            </select>
          </div>

          {/* Message */}
          <div className="mt-6">
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
              Project brief
            </p>
            <p className="mt-3 whitespace-pre-wrap rounded-lg border border-border bg-card p-4 text-sm leading-relaxed">
              {lead.message}
            </p>
            {lead.service && (
              <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs">
                <span className="text-muted-foreground">Service:</span>
                <span className="font-medium">{lead.service}</span>
              </div>
            )}
          </div>

          {/* Notes */}
          <div className="mt-8">
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
              Internal notes ({lead.notes?.length || 0})
            </p>
            <div className="mt-3 space-y-3">
              {(lead.notes || []).map((n) => (
                <div
                  key={n.id}
                  data-testid={`note-${n.id}`}
                  className="group rounded-lg border border-border bg-card p-4"
                >
                  <p className="text-sm leading-relaxed">{n.body}</p>
                  <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                    <span>
                      {n.author} · {new Date(n.created_at).toLocaleString()}
                    </span>
                    <button
                      data-testid={`note-delete-${n.id}`}
                      onClick={() => removeNote(n.id)}
                      className="opacity-0 transition-opacity hover:text-destructive group-hover:opacity-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
              {(!lead.notes || lead.notes.length === 0) && (
                <p className="rounded-lg border border-dashed border-border p-4 text-center text-sm text-muted-foreground">
                  No notes yet.
                </p>
              )}
            </div>

            <form onSubmit={addNote} className="mt-4" data-testid="note-form">
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                placeholder="Add a follow-up note…"
                data-testid="note-input"
                className="w-full resize-none rounded-lg border border-input bg-card px-4 py-3 text-sm outline-none focus:border-foreground"
              />
              <button
                type="submit"
                disabled={posting || !note.trim()}
                data-testid="note-submit-button"
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2 text-xs font-semibold text-background disabled:opacity-50"
              >
                {posting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                Add note
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-border px-6 py-4">
          <button
            data-testid="lead-drawer-delete"
            onClick={onDelete}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-destructive/40 px-5 py-2.5 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
          >
            <Trash2 className="h-4 w-4" />
            Delete lead
          </button>
        </div>
      </motion.aside>
    </div>
  );
}

function Meta({ icon: Icon, label, value }) {
  return (
    <div className="rounded-lg border border-border bg-card p-3">
      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </div>
      <p className="mt-1.5 break-words text-sm font-medium">{value}</p>
    </div>
  );
}

"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  LogOut,
  Mail,
  RefreshCw,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { siteConfig } from "@/data/site";

type EnquiryStatus = "new" | "reviewed" | "contacted" | "closed";
type EmailStatus = "pending" | "sent" | "failed" | "skipped";

type AdminUser = {
  id: string;
  email: string;
  name: string;
  role: "admin";
};

type EmailOutcomeRecord = {
  status: EmailStatus;
  sentAt?: string;
  error?: string;
};

type EnquiryRecord = {
  _id: string;
  referenceId: string;
  name: string;
  phone: string;
  email: string;
  practiceArea: string;
  preferredDate: string;
  message: string;
  consent: boolean;
  status: EnquiryStatus;
  internalNotes: string;
  emailNotifications?: {
    firm?: EmailOutcomeRecord;
    client?: EmailOutcomeRecord;
  };
  createdAt: string;
  updatedAt: string;
};

type EnquiryCounts = {
  all: number;
  new: number;
  reviewed: number;
  contacted: number;
  closed: number;
};

const statusLabels: Record<EnquiryStatus, string> = {
  new: "New",
  reviewed: "Reviewed",
  contacted: "Contacted",
  closed: "Closed",
};

const statusBadgeClasses: Record<EnquiryStatus, string> = {
  new: "border-[#B8963E]/50 bg-[#B8963E]/10 text-[#0B1F3A]",
  reviewed: "border-[#1B3A6B]/30 bg-[#1B3A6B]/10 text-[#1B3A6B]",
  contacted: "border-[#2E7D6B]/40 bg-[#2E7D6B]/10 text-[#2E7D6B]",
  closed: "border-[#D5DCE7] bg-[#EEF1F6] text-[#5B6B7F]",
};

const emailBadgeClasses: Record<EmailStatus, string> = {
  sent: "text-[#2E7D6B] bg-[#2E7D6B]/10 border-[#2E7D6B]/30",
  failed: "text-[#8C2F39] bg-[#8C2F39]/10 border-[#8C2F39]/30",
  skipped: "text-[#5B6B7F] bg-[#EEF1F6] border-[#D5DCE7]",
  pending: "text-[#B8963E] bg-[#B8963E]/10 border-[#B8963E]/30",
};

function formatDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AdminDashboard() {
  const [authChecking, setAuthChecking] = useState(true);
  const [user, setUser] = useState<AdminUser | null>(null);

  // Login form state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginSubmitting, setLoginSubmitting] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // List & filter state
  const [items, setItems] = useState<EnquiryRecord[]>([]);
  const [counts, setCounts] = useState<EnquiryCounts>({
    all: 0,
    new: 0,
    reviewed: 0,
    contacted: 0,
    closed: 0,
  });
  const [searchInput, setSearchInput] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | EnquiryStatus>("all");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState<string | null>(null);

  // Detail modal state
  const [selected, setSelected] = useState<EnquiryRecord | null>(null);
  const [editStatus, setEditStatus] = useState<EnquiryStatus>("new");
  const [editNotes, setEditNotes] = useState("");
  const [savingDetail, setSavingDetail] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);
  const [detailSuccess, setDetailSuccess] = useState<string | null>(null);

  const apiBase = siteConfig.apiBaseUrl;

  const fetchEnquiries = useCallback(
    async (opts: {
      search: string;
      status: "all" | EnquiryStatus;
      page: number;
    }) => {
      setLoadingList(true);
      setListError(null);

      try {
        const params = new URLSearchParams({
          status: opts.status,
          page: String(opts.page),
          limit: "20",
        });
        if (opts.search.trim()) {
          params.set("search", opts.search.trim());
        }

        const res = await fetch(`${apiBase}/api/enquiries?${params.toString()}`, {
          credentials: "include",
          cache: "no-store",
        });

        if (res.status === 401) {
          setUser(null);
          setSelected(null);
          setLoginError("Your session expired. Please sign in again.");
          return;
        }

        const payload = await res.json().catch(() => null);
        if (!res.ok || !payload?.success) {
          setListError(payload?.message || "Failed to load enquiries.");
          return;
        }

        setItems(payload.data.items ?? []);
        setTotal(payload.data.total ?? 0);
        setTotalPages(payload.data.totalPages ?? 1);
        if (payload.data.counts) {
          setCounts(payload.data.counts);
        }
      } catch {
        setListError(
          "Unable to reach the backend server. Please verify it is running."
        );
      } finally {
        setLoadingList(false);
      }
    },
    [apiBase]
  );

  useEffect(() => {
    let cancelled = false;

    async function checkSession() {
      try {
        const res = await fetch(`${apiBase}/api/auth/me`, {
          credentials: "include",
          cache: "no-store",
        });

        if (!cancelled && res.ok) {
          const payload = await res.json().catch(() => null);
          if (payload?.success && payload?.data?.user) {
            setUser(payload.data.user);
          }
        }
      } catch {
        if (!cancelled) {
          setLoginError(
            "Unable to reach the backend server. Please ensure it is running."
          );
        }
      } finally {
        if (!cancelled) {
          setAuthChecking(false);
        }
      }
    }

    checkSession();
    return () => {
      cancelled = true;
    };
  }, [apiBase]);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;

    async function load() {
      setLoadingList(true);
      setListError(null);

      try {
        const params = new URLSearchParams({
          status: statusFilter,
          page: String(page),
          limit: "20",
        });
        if (appliedSearch.trim()) {
          params.set("search", appliedSearch.trim());
        }

        const res = await fetch(`${apiBase}/api/enquiries?${params.toString()}`, {
          credentials: "include",
          cache: "no-store",
        });

        if (cancelled) return;

        if (res.status === 401) {
          setUser(null);
          setSelected(null);
          setLoginError("Your session expired. Please sign in again.");
          return;
        }

        const payload = await res.json().catch(() => null);
        if (cancelled) return;

        if (!res.ok || !payload?.success) {
          setListError(payload?.message || "Failed to load enquiries.");
          return;
        }

        setItems(payload.data.items ?? []);
        setTotal(payload.data.total ?? 0);
        setTotalPages(payload.data.totalPages ?? 1);
        if (payload.data.counts) {
          setCounts(payload.data.counts);
        }
      } catch {
        if (!cancelled) {
          setListError(
            "Unable to reach the backend server. Please verify it is running."
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingList(false);
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [apiBase, user, statusFilter, appliedSearch, page]);

  useEffect(() => {
    if (!selected) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelected(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoginError(null);
    setLoginSubmitting(true);

    try {
      const res = await fetch(`${apiBase}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          email: loginEmail.trim(),
          password: loginPassword,
        }),
      });

      const payload = await res.json().catch(() => null);
      if (!res.ok || !payload?.success) {
        setLoginError(
          payload?.message || "Invalid email or password. Please try again."
        );
        return;
      }

      setUser(payload.data.user);
      setLoginPassword("");
      setPage(1);
    } catch {
      setLoginError(
        "Unable to reach the backend server. Please verify it is running."
      );
    } finally {
      setLoginSubmitting(false);
    }
  }

  async function handleLogout() {
    try {
      await fetch(`${apiBase}/api/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
    } finally {
      setUser(null);
      setSelected(null);
      setItems([]);
      setLoginError(null);
    }
  }

  function handleSearchSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPage(1);
    setAppliedSearch(searchInput.trim());
  }

  function handleClearFilters() {
    setSearchInput("");
    setAppliedSearch("");
    setStatusFilter("all");
    setPage(1);
  }

  function openDetail(record: EnquiryRecord) {
    setSelected(record);
    setEditStatus(record.status);
    setEditNotes(record.internalNotes || "");
    setDetailError(null);
    setDetailSuccess(null);
  }

  async function handleSaveUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!selected) return;

    setSavingDetail(true);
    setDetailError(null);
    setDetailSuccess(null);

    try {
      const res = await fetch(`${apiBase}/api/enquiries/${selected._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          status: editStatus,
          internalNotes: editNotes,
        }),
      });

      if (res.status === 401) {
        setUser(null);
        setSelected(null);
        setLoginError("Your session expired. Please sign in again.");
        return;
      }

      const payload = await res.json().catch(() => null);
      if (!res.ok || !payload?.success) {
        setDetailError(payload?.message || "Failed to save enquiry updates.");
        return;
      }

      const updated: EnquiryRecord = payload.data;
      setSelected(updated);
      setDetailSuccess("Enquiry updated successfully.");
      await fetchEnquiries({
        search: appliedSearch,
        status: statusFilter,
        page,
      });
    } catch {
      setDetailError(
        "Unable to reach the backend server. Please try again."
      );
    } finally {
      setSavingDetail(false);
    }
  }

  if (authChecking) {
    return (
      <div className="mx-auto flex max-w-[1320px] items-center justify-center px-6 py-28">
        <div className="flex items-center gap-3 text-sm font-medium text-[#0B1F3A]">
          <Loader2 size={20} className="animate-spin text-[#B8963E]" />
          Checking admin session...
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <section className="px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-md border border-[#E2E7F0] bg-white shadow-[0_18px_45px_rgba(11,31,58,0.08)]">
          <div className="border-b border-[#B8963E]/60 bg-[#0B1F3A] px-7 py-6 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center border border-[#B8963E]/50 bg-[#1B3A6B] text-[#B8963E]">
                <Lock size={19} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B8963E]">
                  Protected Area
                </p>
                <h1 className="font-serif text-2xl font-semibold text-white">
                  Admin Sign In
                </h1>
              </div>
            </div>
          </div>

          <form onSubmit={handleLogin} className="p-7">
            <p className="mb-6 text-sm leading-6 text-[#5B6B7F]">
              Sign in with your administrator account to view and manage
              consultation enquiries.
            </p>

            {loginError && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-2.5 border border-[#8C2F39]/30 bg-[#8C2F39]/5 px-4 py-3 text-sm text-[#8C2F39]"
              >
                <AlertCircle size={17} className="mt-0.5 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-2 block text-xs font-semibold text-[#0B1F3A]"
                >
                  Email Address
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="admin@example.com"
                  className="h-12 w-full border border-[#E2E7F0] bg-[#FAFBFD] px-4 text-sm text-[#0B1F3A] outline-none transition focus:border-[#B8963E] focus:ring-1 focus:ring-[#B8963E]"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-2 block text-xs font-semibold text-[#0B1F3A]"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter password"
                    className="h-12 w-full border border-[#E2E7F0] bg-[#FAFBFD] pl-4 pr-11 text-sm text-[#0B1F3A] outline-none transition focus:border-[#B8963E] focus:ring-1 focus:ring-[#B8963E]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-0 top-0 flex h-12 w-11 items-center justify-center text-[#5B6B7F] hover:text-[#0B1F3A]"
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loginSubmitting}
              className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 bg-[#0B1F3A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1B3A6B] disabled:opacity-70"
            >
              {loginSubmitting ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Signing In...
                </>
              ) : (
                "Sign In"
              )}
            </button>

            <div className="mt-6 flex items-start gap-2 border-t border-[#E2E7F0] pt-4 text-xs leading-5 text-[#5B6B7F]">
              <ShieldCheck size={16} className="mt-0.5 shrink-0 text-[#B8963E]" />
              <span>
                Enquiry data is never public. Admin accounts are provisioned via
                the server CLI script.
              </span>
            </div>
          </form>
        </div>
      </section>
    );
  }

  const statTabs: Array<{ key: "all" | EnquiryStatus; label: string; count: number }> = [
    { key: "all", label: "All Enquiries", count: counts.all },
    { key: "new", label: "New", count: counts.new },
    { key: "reviewed", label: "Reviewed", count: counts.reviewed },
    { key: "contacted", label: "Contacted", count: counts.contacted },
    { key: "closed", label: "Closed", count: counts.closed },
  ];

  return (
    <section className="px-4 py-8 sm:px-6 md:py-12">
      <div className="mx-auto max-w-[1320px] space-y-6">
        {/* Top Bar */}
        <div className="flex flex-col gap-4 border border-[#E2E7F0] bg-[#0B1F3A] p-6 text-white sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B8963E]">
              PROVITY Law Chamber · Admin
            </p>
            <h1 className="mt-1.5 font-serif text-2xl font-semibold text-white sm:text-3xl">
              Consultation Enquiries
            </h1>
            <p className="mt-1 text-xs text-[#B6C2D2]">
              Signed in as {user.name} ({user.email})
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                fetchEnquiries({ search: appliedSearch, status: statusFilter, page })
              }
              disabled={loadingList}
              className="inline-flex min-h-10 items-center gap-2 border border-white/25 px-4 py-2 text-xs font-semibold text-white transition hover:border-[#B8963E] hover:text-[#B8963E] disabled:opacity-60"
            >
              <RefreshCw size={15} className={loadingList ? "animate-spin" : ""} />
              Refresh
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-10 items-center gap-2 border border-[#B8963E] bg-[#B8963E] px-4 py-2 text-xs font-semibold text-[#0B1F3A] transition hover:border-white hover:bg-white"
            >
              <LogOut size={15} />
              Sign Out
            </button>
          </div>
        </div>

        {/* Status Summary Tabs */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {statTabs.map((tab) => {
            const active = statusFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setStatusFilter(tab.key);
                  setPage(1);
                }}
                className={`border px-4 py-4 text-left transition ${
                  active
                    ? "border-[#0B1F3A] bg-[#0B1F3A] text-white"
                    : "border-[#E2E7F0] bg-white text-[#0B1F3A] hover:border-[#B8963E]"
                }`}
              >
                <p
                  className={`text-[11px] font-bold uppercase tracking-[0.14em] ${
                    active ? "text-[#B8963E]" : "text-[#5B6B7F]"
                  }`}
                >
                  {tab.label}
                </p>
                <p className="mt-2 font-serif text-3xl font-semibold">
                  {tab.count}
                </p>
              </button>
            );
          })}
        </div>

        {/* Search & Filter Bar */}
        <div className="border border-[#E2E7F0] bg-white p-4 sm:p-5">
          <form
            onSubmit={handleSearchSubmit}
            className="flex flex-col gap-3 md:flex-row md:items-center"
          >
            <div className="relative flex-1">
              <Search
                size={17}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5B6B7F]"
              />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search by reference ID, name, email, phone, practice area, or message..."
                aria-label="Search enquiries"
                className="h-11 w-full border border-[#E2E7F0] bg-[#FAFBFD] pl-10 pr-4 text-sm text-[#0B1F3A] outline-none transition focus:border-[#B8963E] focus:ring-1 focus:ring-[#B8963E]"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as "all" | EnquiryStatus);
                setPage(1);
              }}
              aria-label="Filter by status"
              className="h-11 border border-[#E2E7F0] bg-[#FAFBFD] px-3 text-sm text-[#0B1F3A] outline-none focus:border-[#B8963E]"
            >
              <option value="all">All Statuses</option>
              <option value="new">New</option>
              <option value="reviewed">Reviewed</option>
              <option value="contacted">Contacted</option>
              <option value="closed">Closed</option>
            </select>

            <div className="flex gap-2">
              <button
                type="submit"
                className="h-11 flex-1 bg-[#0B1F3A] px-5 text-sm font-semibold text-white transition hover:bg-[#1B3A6B] md:flex-none"
              >
                Search
              </button>
              {(appliedSearch || statusFilter !== "all") && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="h-11 border border-[#E2E7F0] px-4 text-sm font-medium text-[#5B6B7F] transition hover:border-[#B8963E] hover:text-[#0B1F3A]"
                >
                  Clear
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Error */}
        {listError && (
          <div
            role="alert"
            className="flex items-start gap-3 border border-[#8C2F39]/30 bg-white px-5 py-4 text-sm text-[#8C2F39]"
          >
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <span>{listError}</span>
          </div>
        )}

        {/* List / Table */}
        <div className="border border-[#E2E7F0] bg-white">
          {loadingList ? (
            <div className="flex items-center justify-center gap-3 px-6 py-16 text-sm text-[#5B6B7F]">
              <Loader2 size={19} className="animate-spin text-[#B8963E]" />
              Loading enquiries...
            </div>
          ) : items.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <p className="font-serif text-xl text-[#0B1F3A]">
                No enquiries found
              </p>
              <p className="mt-2 text-sm text-[#5B6B7F]">
                {appliedSearch || statusFilter !== "all"
                  ? "Try clearing your search or status filter."
                  : "Submitted consultation requests will appear here."}
              </p>
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden overflow-x-auto lg:block">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E2E7F0] bg-[#FAFBFD] text-[11px] font-bold uppercase tracking-[0.14em] text-[#5B6B7F]">
                      <th className="px-5 py-3.5">Reference</th>
                      <th className="px-5 py-3.5">Client</th>
                      <th className="px-5 py-3.5">Practice Area</th>
                      <th className="px-5 py-3.5">Preferred Date</th>
                      <th className="px-5 py-3.5">Emails</th>
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5">Submitted</th>
                      <th className="px-5 py-3.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E7F0]">
                    {items.map((record) => {
                      const firmStatus =
                        record.emailNotifications?.firm?.status ?? "pending";
                      const clientStatus =
                        record.emailNotifications?.client?.status ?? "pending";
                      return (
                        <tr
                          key={record._id}
                          className="transition hover:bg-[#FAFBFD]"
                        >
                          <td className="px-5 py-4 font-mono text-xs font-semibold text-[#0B1F3A]">
                            {record.referenceId}
                          </td>
                          <td className="px-5 py-4">
                            <p className="font-semibold text-[#0B1F3A]">
                              {record.name}
                            </p>
                            <p className="text-xs text-[#5B6B7F]">
                              {record.email} · {record.phone}
                            </p>
                          </td>
                          <td className="px-5 py-4 text-[#0B1F3A]">
                            {record.practiceArea}
                          </td>
                          <td className="px-5 py-4 text-[#5B6B7F]">
                            {record.preferredDate}
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex flex-col gap-1 text-[11px]">
                              <span
                                className={`inline-flex w-fit items-center border px-2 py-0.5 font-semibold ${emailBadgeClasses[firmStatus]}`}
                              >
                                Firm: {firmStatus}
                              </span>
                              <span
                                className={`inline-flex w-fit items-center border px-2 py-0.5 font-semibold ${emailBadgeClasses[clientStatus]}`}
                              >
                                Client: {clientStatus}
                              </span>
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <span
                              className={`inline-flex border px-2.5 py-1 text-xs font-semibold ${statusBadgeClasses[record.status]}`}
                            >
                              {statusLabels[record.status]}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-xs text-[#5B6B7F]">
                            {formatDateTime(record.createdAt)}
                          </td>
                          <td className="px-5 py-4 text-right">
                            <button
                              type="button"
                              onClick={() => openDetail(record)}
                              className="border border-[#0B1F3A] px-3.5 py-1.5 text-xs font-semibold text-[#0B1F3A] transition hover:bg-[#0B1F3A] hover:text-white"
                            >
                              Manage
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile / Tablet Card Stack */}
              <div className="divide-y divide-[#E2E7F0] lg:hidden">
                {items.map((record) => {
                  const firmStatus =
                    record.emailNotifications?.firm?.status ?? "pending";
                  const clientStatus =
                    record.emailNotifications?.client?.status ?? "pending";
                  return (
                    <div key={record._id} className="space-y-3 p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="font-mono text-xs font-semibold text-[#B8963E]">
                            {record.referenceId}
                          </p>
                          <h2 className="mt-1 font-serif text-lg font-semibold text-[#0B1F3A]">
                            {record.name}
                          </h2>
                          <p className="break-words text-xs text-[#5B6B7F]">
                            {record.email} · {record.phone}
                          </p>
                        </div>

                        <span
                          className={`shrink-0 border px-2.5 py-1 text-[11px] font-semibold ${statusBadgeClasses[record.status]}`}
                        >
                          {statusLabels[record.status]}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#5B6B7F]">
                        <span>
                          <strong className="text-[#0B1F3A]">Practice:</strong>{" "}
                          {record.practiceArea}
                        </span>
                        <span>
                          <strong className="text-[#0B1F3A]">Date:</strong>{" "}
                          {record.preferredDate}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2 text-[11px]">
                        <span
                          className={`border px-2 py-0.5 font-semibold ${emailBadgeClasses[firmStatus]}`}
                        >
                          Firm email: {firmStatus}
                        </span>
                        <span
                          className={`border px-2 py-0.5 font-semibold ${emailBadgeClasses[clientStatus]}`}
                        >
                          Client email: {clientStatus}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-3 pt-1">
                        <span className="text-[11px] text-[#8FA0B5]">
                          {formatDateTime(record.createdAt)}
                        </span>
                        <button
                          type="button"
                          onClick={() => openDetail(record)}
                          className="border border-[#0B1F3A] bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1B3A6B]"
                        >
                          View / Update
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Pagination */}
              <div className="flex flex-col items-center justify-between gap-3 border-t border-[#E2E7F0] px-5 py-4 text-xs text-[#5B6B7F] sm:flex-row">
                <span>
                  Showing {items.length} of {total} enquiries (Page {page} of{" "}
                  {totalPages})
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 border border-[#E2E7F0] px-3 py-1.5 font-semibold text-[#0B1F3A] transition hover:border-[#B8963E] disabled:opacity-40"
                  >
                    <ChevronLeft size={14} />
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="inline-flex items-center gap-1 border border-[#E2E7F0] px-3 py-1.5 font-semibold text-[#0B1F3A] transition hover:border-[#B8963E] disabled:opacity-40"
                  >
                    Next
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Detail / Update Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B1F3A]/75 p-4 backdrop-blur-[2px]"
          onClick={() => setSelected(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-detail-title"
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto border border-[#B8963E]/40 bg-white shadow-[0_24px_70px_rgba(11,31,58,0.35)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#B8963E]/50 bg-[#0B1F3A] px-6 py-5 text-white">
              <div>
                <p className="font-mono text-xs font-semibold text-[#B8963E]">
                  {selected.referenceId}
                </p>
                <h2
                  id="enquiry-detail-title"
                  className="mt-1 font-serif text-2xl font-semibold text-white"
                >
                  {selected.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close enquiry details"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/20 text-white hover:border-[#B8963E] hover:text-[#B8963E]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <div className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B6B7F]">
                    Phone
                  </p>
                  <p className="mt-1 font-medium text-[#0B1F3A]">
                    <a href={`tel:${selected.phone}`} className="hover:underline">
                      {selected.phone}
                    </a>
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B6B7F]">
                    Email
                  </p>
                  <p className="mt-1 break-words font-medium text-[#0B1F3A]">
                    <a
                      href={`mailto:${selected.email}`}
                      className="hover:underline"
                    >
                      {selected.email}
                    </a>
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B6B7F]">
                    Practice Area
                  </p>
                  <p className="mt-1 font-medium text-[#0B1F3A]">
                    {selected.practiceArea}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B6B7F]">
                    Preferred Date
                  </p>
                  <p className="mt-1 font-medium text-[#0B1F3A]">
                    {selected.preferredDate}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B6B7F]">
                    Submitted At
                  </p>
                  <p className="mt-1 text-[#5B6B7F]">
                    {formatDateTime(selected.createdAt)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B6B7F]">
                    Consent
                  </p>
                  <p className="mt-1 text-[#2E7D6B]">
                    {selected.consent ? "Confirmed" : "Not confirmed"}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B6B7F]">
                  Message
                </p>
                <div className="mt-2 whitespace-pre-wrap border-l-2 border-[#B8963E] bg-[#EEF1F6] px-4 py-3 text-sm leading-6 text-[#0B1F3A]">
                  {selected.message}
                </div>
              </div>

              {/* Email Delivery Status */}
              <div className="border border-[#E2E7F0] bg-[#FAFBFD] p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                  <Mail size={15} className="text-[#B8963E]" />
                  Email Delivery Log
                </div>
                <div className="mt-3 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
                  <div>
                    <span className="font-semibold text-[#0B1F3A]">
                      Firm Notification:{" "}
                    </span>
                    <span className="uppercase">
                      {selected.emailNotifications?.firm?.status ?? "pending"}
                    </span>
                    {selected.emailNotifications?.firm?.error && (
                      <p className="mt-1 text-[#8C2F39]">
                        {selected.emailNotifications.firm.error}
                      </p>
                    )}
                  </div>
                  <div>
                    <span className="font-semibold text-[#0B1F3A]">
                      Client Confirmation:{" "}
                    </span>
                    <span className="uppercase">
                      {selected.emailNotifications?.client?.status ?? "pending"}
                    </span>
                    {selected.emailNotifications?.client?.error && (
                      <p className="mt-1 text-[#8C2F39]">
                        {selected.emailNotifications.client.error}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Update Form */}
              <form
                onSubmit={handleSaveUpdate}
                className="space-y-4 border-t border-[#E2E7F0] pt-5"
              >
                {detailError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 border border-[#8C2F39]/30 bg-[#8C2F39]/5 px-4 py-3 text-sm text-[#8C2F39]"
                  >
                    <AlertCircle size={16} className="mt-0.5 shrink-0" />
                    <span>{detailError}</span>
                  </div>
                )}

                {detailSuccess && (
                  <div
                    role="status"
                    className="flex items-start gap-2 border border-[#2E7D6B]/30 bg-[#2E7D6B]/5 px-4 py-3 text-sm text-[#2E7D6B]"
                  >
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                    <span>{detailSuccess}</span>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="detail-status"
                    className="mb-2 block text-xs font-semibold text-[#0B1F3A]"
                  >
                    Enquiry Status
                  </label>
                  <select
                    id="detail-status"
                    value={editStatus}
                    onChange={(e) =>
                      setEditStatus(e.target.value as EnquiryStatus)
                    }
                    className="h-11 w-full border border-[#E2E7F0] bg-[#FAFBFD] px-3 text-sm text-[#0B1F3A] outline-none focus:border-[#B8963E]"
                  >
                    <option value="new">New</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="contacted">Contacted</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="detail-notes"
                    className="mb-2 block text-xs font-semibold text-[#0B1F3A]"
                  >
                    Internal Notes (Admin Only)
                  </label>
                  <textarea
                    id="detail-notes"
                    rows={4}
                    maxLength={2000}
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    placeholder="Add follow-up notes, call summary, or scheduling status..."
                    className="w-full resize-y border border-[#E2E7F0] bg-[#FAFBFD] px-4 py-3 text-sm text-[#0B1F3A] outline-none focus:border-[#B8963E]"
                  />
                </div>

                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="min-h-11 border border-[#E2E7F0] px-5 py-2.5 text-sm font-semibold text-[#5B6B7F] transition hover:border-[#0B1F3A] hover:text-[#0B1F3A]"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    disabled={savingDetail}
                    className="inline-flex min-h-11 items-center justify-center gap-2 bg-[#0B1F3A] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1B3A6B] disabled:opacity-70"
                  >
                    {savingDetail ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Saving...
                      </>
                    ) : (
                      "Save Changes"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

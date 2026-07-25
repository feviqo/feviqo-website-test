import React, { useState, useEffect, useMemo } from "react";
import { motion } from "motion/react";
import { 
  ShieldCheck, 
  Lock, 
  Trash2, 
  Search, 
  Filter, 
  Calendar, 
  X, 
  RefreshCw, 
  CheckCircle, 
  CheckCircle2,
  XCircle,
  Clock, 
  Archive, 
  FileText, 
  ExternalLink, 
  DollarSign, 
  AlertCircle,
  Download,
  Eye,
  MessageSquare,
  HelpCircle,
  User,
  Building,
  Globe,
  Settings,
  Sparkles,
  Phone,
  Send,
  Mail,
  Check,
  AlertTriangle,
  Film
} from "lucide-react";
import VideoUpload from "./VideoUpload";

interface QueryItem {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company: string;
  website?: string;
  country?: string;
  state?: string;
  budget?: string;
  channel?: string;
  message?: string;
  plan?: string;
  status?: string; // New, Contacted, In Progress, Archived
  notes?: string;
  timestamp: string;
}

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [password, setPassword] = useState<string>("");
  const [loginError, setLoginError] = useState<string>("");
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<"bookings" | "smtp" | "portfolio">("bookings");

  // Queries state
  const [queries, setQueries] = useState<QueryItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [fetchError, setFetchError] = useState<string>("");

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [dateFilter, setDateFilter] = useState<string>("All"); // All, Today, 7days, 30days

  // Active detail view or editing note state
  const [selectedQuery, setSelectedQuery] = useState<QueryItem | null>(null);
  const [internalNotes, setInternalNotes] = useState<string>("");
  const [isSavingNotes, setIsSavingNotes] = useState<boolean>(false);

  // Check saved session on mount
  useEffect(() => {
    const savedPassword = localStorage.getItem("feviqo_admin_password");
    if (savedPassword) {
      verifyPassword(savedPassword);
    }
  }, []);

  const verifyPassword = async (passToVerify: string) => {
    setIsLoggingIn(true);
    setLoginError("");
    try {
      const response = await fetch("/api/admin/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: passToVerify })
      });

      if (response.ok) {
        setIsAuthenticated(true);
        localStorage.setItem("feviqo_admin_password", passToVerify);
        fetchQueries(passToVerify);
      } else {
        setLoginError("Invalid admin security key.");
        localStorage.removeItem("feviqo_admin_password");
      }
    } catch (err) {
      setLoginError("Could not connect to the authentication server.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setLoginError("Please enter your admin password.");
      return;
    }
    verifyPassword(password.trim());
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPassword("");
    setQueries([]);
    localStorage.removeItem("feviqo_admin_password");
  };

  const fetchQueries = async (authToken?: string) => {
    const token = authToken || localStorage.getItem("feviqo_admin_password") || "";
    setIsLoading(true);
    setFetchError("");
    try {
      const response = await fetch("/api/queries", {
        method: "GET",
        headers: {
          "Authorization": token
        }
      });

      if (response.ok) {
        const data = await response.json();
        // Sort by timestamp desc by default
        const sorted = data.sort((a: QueryItem, b: QueryItem) => 
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        );
        setQueries(sorted);
      } else {
        setFetchError("Failed to fetch booking list. Please authorize again.");
        if (response.status === 401) {
          handleLogout();
        }
      }
    } catch (err) {
      setFetchError("Server connection failed.");
    } finally {
      setIsLoading(false);
    }
  };

  // Update Status
  const handleUpdateStatus = async (queryId: string, newStatus: string) => {
    const token = localStorage.getItem("feviqo_admin_password") || "";
    try {
      const response = await fetch(`/api/queries/${queryId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": token
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (response.ok) {
        // Update in-place
        setQueries(prev => prev.map(q => q.id === queryId ? { ...q, status: newStatus } : q));
        if (selectedQuery && selectedQuery.id === queryId) {
          setSelectedQuery(prev => prev ? { ...prev, status: newStatus } : null);
        }
      } else {
        alert("Failed to update status.");
      }
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  // Save Notes
  const handleSaveNotes = async () => {
    if (!selectedQuery) return;
    const token = localStorage.getItem("feviqo_admin_password") || "";
    setIsSavingNotes(true);
    try {
      const response = await fetch(`/api/queries/${selectedQuery.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": token
        },
        body: JSON.stringify({ notes: internalNotes })
      });

      if (response.ok) {
        setQueries(prev => prev.map(q => q.id === selectedQuery.id ? { ...q, notes: internalNotes } : q));
        setSelectedQuery(prev => prev ? { ...prev, notes: internalNotes } : null);
        // Show native notice
        const notification = document.getElementById("notes-saved-toast");
        if (notification) {
          notification.classList.remove("opacity-0");
          setTimeout(() => notification.classList.add("opacity-0"), 2000);
        }
      } else {
        alert("Failed to save internal notes.");
      }
    } catch (err) {
      console.error("Error saving notes:", err);
    } finally {
      setIsSavingNotes(false);
    }
  };

  // Delete Query
  const handleDeleteQuery = async (queryId: string) => {
    if (!window.confirm("Are you sure you want to permanently delete this booking request? This action is irreversible.")) {
      return;
    }

    const token = localStorage.getItem("feviqo_admin_password") || "";
    try {
      const response = await fetch(`/api/queries/${queryId}`, {
        method: "DELETE",
        headers: {
          "Authorization": token
        }
      });

      if (response.ok) {
        setQueries(prev => prev.filter(q => q.id !== queryId));
        if (selectedQuery && selectedQuery.id === queryId) {
          setSelectedQuery(null);
        }
      } else {
        alert("Failed to delete booking.");
      }
    } catch (err) {
      console.error("Error deleting query:", err);
    }
  };

  // Filter & Search computation
  const filteredQueries = useMemo(() => {
    return queries.filter(q => {
      // 1. Search filter (Name, Company, Email, Message, ID)
      const matchesSearch = 
        q.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (q.id && q.id.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (q.message && q.message.toLowerCase().includes(searchQuery.toLowerCase()));

      // 2. Status filter
      const matchesStatus = statusFilter === "All" || (q.status || "New") === statusFilter;

      // 3. Date filter
      let matchesDate = true;
      if (dateFilter !== "All") {
        const queryDate = new Date(q.timestamp);
        const now = new Date();
        const diffTime = Math.abs(now.getTime() - queryDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (dateFilter === "Today") {
          matchesDate = queryDate.toDateString() === now.toDateString();
        } else if (dateFilter === "7days") {
          matchesDate = diffDays <= 7;
        } else if (dateFilter === "30days") {
          matchesDate = diffDays <= 30;
        }
      }

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [queries, searchQuery, statusFilter, dateFilter]);

  // Budget parser and pipeline stats calculation
  const stats = useMemo(() => {
    let totalPipelineBudget = 0;
    let totalCount = queries.length;
    let newCount = queries.filter(q => !q.status || q.status === "New").length;
    let activeCount = queries.filter(q => q.status === "In Progress" || q.status === "Contacted").length;

    queries.forEach(q => {
      const budgetStr = q.budget || "";
      if (budgetStr.includes("$25k+")) {
        totalPipelineBudget += 35000; // conservative estimate for $25k+
      } else if (budgetStr.includes("$10k - $25k")) {
        totalPipelineBudget += 17500; // mid point of 10-25k
      } else if (budgetStr.includes("$5k - $10k")) {
        totalPipelineBudget += 7500; // mid point of 5-10k
      } else if (budgetStr.includes("Under $5k")) {
        totalPipelineBudget += 3000;
      }
    });

    return {
      totalCount,
      newCount,
      activeCount,
      totalPipelineBudget
    };
  }, [queries]);

  // Export to CSV helper
  const handleExportCSV = () => {
    if (filteredQueries.length === 0) return;
    
    const headers = ["ID", "Name", "Email", "Phone", "Company", "Website", "Country", "State", "Plan", "Budget", "Channel", "Status", "Notes", "Timestamp"];
    const rows = filteredQueries.map(q => [
      q.id,
      `"${q.name.replace(/"/g, '""')}"`,
      q.email,
      `"${(q.phone || "").replace(/"/g, '""')}"`,
      `"${q.company.replace(/"/g, '""')}"`,
      q.website || "",
      `"${(q.country || "").replace(/"/g, '""')}"`,
      `"${(q.state || "").replace(/"/g, '""')}"`,
      q.plan || "",
      q.budget || "",
      q.channel || "",
      q.status || "New",
      `"${(q.notes || "").replace(/"/g, '""')}"`,
      q.timestamp
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `FEVIQO_Bookings_Export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Pre-load template queries if it's empty to make the dashboard look stunning initially
  const handleSeedMockData = async () => {
    if (!window.confirm("Seed 4 sample premium queries to test your search, status flow, and filtering tools?")) {
      return;
    }
    
    const mockBookings = [
      {
        name: "Marcus Vance",
        email: "marcus@vanguardmedia.co",
        phone: "+1 (555) 304-9811",
        company: "Vanguard Editorial Ltd",
        website: "vanguardmedia.co",
        budget: "$10k - $25k / mo",
        channel: "Twitter / X",
        message: "We need high quality short-form video ads for our retail clients. Looking for standard 48hr delivery SLAs.",
        plan: "Growth Tier"
      },
      {
        name: "Chloe Chen",
        email: "chloe@aurafit.co",
        phone: "+1 (555) 723-4512",
        company: "AuraFit Activewear",
        website: "aurafit.co",
        budget: "$25k+ / mo",
        channel: "Instagram Ads",
        message: "Scaling our budget on TikTok and Instagram. Need 15 high-converting ad hooks every single week.",
        plan: "Scale Tier"
      },
      {
        name: "Arthur Pendelton",
        email: "arthur@apexagency.co",
        phone: "+1 (555) 918-0283",
        company: "Apex Acquisitions",
        website: "apexagency.co",
        budget: "$5k - $10k / mo",
        channel: "Organic Search",
        message: "We're a B2B lead generation company trying to build our founders' personal brand with authentic editing.",
        plan: "Growth Tier"
      },
      {
        name: "Sarah Jenkins",
        email: "sarah@lumosbeauty.com",
        phone: "+1 (555) 123-8844",
        company: "Lumos Skincare",
        website: "lumosbeauty.com",
        budget: "Under $5k / mo",
        channel: "YouTube",
        message: "Starting out in influencer marketing. Want to turn our existing long form reviews into high energy shorts.",
        plan: "Growth Tier"
      }
    ];

    for (const b of mockBookings) {
      await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(b)
      });
    }

    fetchQueries();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center bg-black/85 backdrop-blur-md transition-all duration-300">
      <div className="relative w-full h-full max-w-7xl md:h-[90vh] md:max-h-[850px] bg-[#0A0A0C] border border-white/5 md:rounded-2xl shadow-2xl flex flex-col overflow-hidden text-left font-sans">
        
        {/* Header bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.04] bg-[#0D0D11]/80">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-brand-accent/10 border border-brand-accent/20">
              <ShieldCheck className="h-5 w-5 text-brand-accent animate-pulse" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
                FEVIQO Secure Lead Center
                <span className="text-[10px] font-bold px-2 py-0.5 bg-brand-success/10 text-brand-success border border-brand-success/20 rounded-full">
                  Admin Active
                </span>
              </h2>
              <p className="text-xs text-white/40">Secure workspace for incoming client consult queries.</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <button
                onClick={handleLogout}
                className="text-xs text-white/40 hover:text-white border border-white/5 hover:border-white/20 bg-white/[0.02] px-3 py-1.5 rounded-lg transition-all"
              >
                Log Out
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-white/5 text-white/40 hover:text-white transition-all cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Saved Toast notice */}
        <div 
          id="notes-saved-toast" 
          className="absolute top-16 left-1/2 -translate-x-1/2 z-50 bg-brand-success text-white px-4 py-2 rounded-full text-xs font-semibold shadow-lg shadow-brand-success/20 border border-white/10 transition-all duration-300 opacity-0 pointer-events-none flex items-center gap-1.5"
        >
          <CheckCircle className="h-4 w-4" /> Internal notes saved successfully!
        </div>

        {/* Dynamic content rendering depending on AUTH status */}
        {!isAuthenticated ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center max-w-md mx-auto space-y-6">
            <div className="h-12 w-12 rounded-full bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center text-brand-accent">
              <Lock className="h-5 w-5" />
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white tracking-tight">Admin Key Required</h3>
              <p className="text-xs text-white/50 leading-relaxed">
                Provide your secure admin key to inspect submitted queries, change progress status, and record private lead notes.
              </p>
            </div>

            <form onSubmit={handleLoginSubmit} className="w-full space-y-3">
              <div className="relative">
                <input
                  type="password"
                  placeholder="Enter security password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#111115] border border-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-brand-accent/50 transition-all"
                  autoFocus
                />
              </div>

              {loginError && (
                <p className="text-xs text-red-400 flex items-center justify-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5" /> {loginError}
                </p>
              )}

              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full bg-brand-accent hover:bg-brand-accent/90 disabled:bg-brand-accent/50 text-white font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-wider transition-all"
              >
                {isLoggingIn ? "Authorizing..." : "Decrypt System Log"}
              </button>
            </form>
          </div>
        ) : (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Sub-navigation tabs */}
            <div className="flex border-b border-white/[0.04] bg-[#09090C] px-6 gap-2">
              <button
                onClick={() => setActiveTab("bookings")}
                className={`py-3.5 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
                  activeTab === "bookings"
                    ? "border-brand-accent text-white font-black bg-white/[0.01]"
                    : "border-transparent text-white/40 hover:text-white/60"
                }`}
              >
                Booking Pipelines ({queries.length})
              </button>
              <button
                onClick={() => setActiveTab("portfolio")}
                className={`py-3.5 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
                  activeTab === "portfolio"
                    ? "border-brand-accent text-white font-black bg-white/[0.01]"
                    : "border-transparent text-white/40 hover:text-white/60"
                }`}
              >
                <Film className="h-3.5 w-3.5" />
                Manage Showcase Videos
              </button>
              <button
                onClick={() => setActiveTab("smtp")}
                className={`py-3.5 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
                  activeTab === "smtp"
                    ? "border-brand-accent text-white font-black bg-white/[0.01]"
                    : "border-transparent text-white/40 hover:text-white/60"
                }`}
              >
                <Mail className="h-3.5 w-3.5" />
                Email Alerts Diagnostic
              </button>
            </div>

            {activeTab === "bookings" ? (
              <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            
            {/* LEFT BAR: List, Search, Stats */}
            <div className="flex-1 flex flex-col border-r border-white/[0.04] overflow-hidden">
              
              {/* Stats Bar */}
              <div className="grid grid-cols-4 gap-2.5 p-4 border-b border-white/[0.03] bg-[#0E0E12]">
                <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl">
                  <div className="text-[10px] font-bold text-white/40 uppercase tracking-wider">Total Leads</div>
                  <div className="text-xl font-extrabold text-white mt-1">{stats.totalCount}</div>
                </div>
                <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl">
                  <div className="text-[10px] font-bold text-brand-accent uppercase tracking-wider">New Incoming</div>
                  <div className="text-xl font-extrabold text-brand-accent mt-1">{stats.newCount}</div>
                </div>
                <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl">
                  <div className="text-[10px] font-bold text-brand-success uppercase tracking-wider">Active Pipeline</div>
                  <div className="text-xl font-extrabold text-brand-success mt-1">{stats.activeCount}</div>
                </div>
                <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl">
                  <div className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">Pipeline Est</div>
                  <div className="text-xl font-extrabold text-amber-400 mt-1">
                    ${(stats.totalPipelineBudget / 1000).toFixed(0)}k
                  </div>
                </div>
              </div>

              {/* Filters header */}
              <div className="p-4 border-b border-white/[0.03] space-y-3 bg-[#09090C]">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
                  <input
                    type="text"
                    placeholder="Search leads by name, email, brand, message..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#111116] border border-white/5 rounded-lg pl-9 pr-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-brand-accent/40"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {/* Filters selection */}
                <div className="flex flex-wrap items-center gap-3">
                  {/* Status selection */}
                  <div className="flex items-center gap-1.5">
                    <Filter className="h-3.5 w-3.5 text-white/35" />
                    <span className="text-[11px] text-white/40">Status:</span>
                    <div className="flex bg-[#121217] p-0.5 rounded-lg border border-white/5">
                      {["All", "New", "Contacted", "In Progress", "Archived"].map((st) => (
                        <button
                          key={st}
                          onClick={() => setStatusFilter(st)}
                          className={`px-2 py-1 text-[10px] font-medium rounded-md transition-all ${
                            statusFilter === st 
                              ? "bg-brand-accent text-white" 
                              : "text-white/55 hover:text-white"
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Date selection */}
                  <div className="flex items-center gap-1.5 ml-auto">
                    <Calendar className="h-3.5 w-3.5 text-white/35" />
                    <span className="text-[11px] text-white/40">Date:</span>
                    <select
                      value={dateFilter}
                      onChange={(e) => setDateFilter(e.target.value)}
                      className="bg-[#121217] border border-white/5 text-[10px] text-white rounded-md px-2 py-1 focus:outline-none cursor-pointer"
                    >
                      <option value="All">All Time</option>
                      <option value="Today">Today Only</option>
                      <option value="7days">Last 7 Days</option>
                      <option value="30days">Last 30 Days</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Grid or List of Bookings */}
              <div className="flex-1 overflow-y-auto custom-scrollbar">
                {isLoading ? (
                  <div className="h-full flex flex-col items-center justify-center space-y-2 py-20 text-white/40">
                    <RefreshCw className="h-6 w-6 animate-spin text-brand-accent" />
                    <span className="text-xs">Fetching logs securely...</span>
                  </div>
                ) : fetchError ? (
                  <div className="h-full flex flex-col items-center justify-center p-6 text-center space-y-3 py-20">
                    <AlertCircle className="h-8 w-8 text-red-400" />
                    <p className="text-xs text-red-400 font-medium">{fetchError}</p>
                    <button
                      onClick={() => fetchQueries()}
                      className="text-xs bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg border border-white/10 transition-all text-white"
                    >
                      Try Again
                    </button>
                  </div>
                ) : filteredQueries.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-4 py-20 text-white/30">
                    <FileText className="h-10 w-10 text-white/15" />
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-white/50">No booking requests found</p>
                      <p className="text-[11px] leading-relaxed max-w-xs">
                        {queries.length === 0 
                          ? "There are no consultation logs saved on the server yet." 
                          : "No leads match your current search terms or filter selection."}
                      </p>
                    </div>

                    {queries.length === 0 && (
                      <button
                        onClick={handleSeedMockData}
                        className="text-[10px] uppercase font-bold tracking-wider bg-brand-accent/15 hover:bg-brand-accent/25 border border-brand-accent/35 text-brand-accent px-4 py-2 rounded-lg transition-all"
                      >
                        Seed Premium Sample Leads
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="divide-y divide-white/[0.03]">
                    {filteredQueries.map((q) => {
                      const isActive = selectedQuery && selectedQuery.id === q.id;
                      const qStatus = q.status || "New";

                      return (
                        <div
                          key={q.id}
                          onClick={() => {
                            setSelectedQuery(q);
                            setInternalNotes(q.notes || "");
                          }}
                          className={`p-4 transition-all hover:bg-white/[0.02] cursor-pointer ${
                            isActive ? "bg-white/[0.03] border-l-2 border-brand-accent" : ""
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-white tracking-tight">{q.name}</span>
                                <span className="text-[9px] font-mono text-white/30">{q.id}</span>
                              </div>
                              <div className="text-[11px] text-white/50 mt-0.5">{q.company}</div>
                            </div>

                            <div className="flex flex-col items-end gap-1.5">
                              {/* Status badge */}
                              <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                                qStatus === "New" 
                                  ? "bg-brand-accent/10 text-brand-accent border border-brand-accent/20"
                                  : qStatus === "Contacted"
                                  ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                                  : qStatus === "In Progress"
                                  ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                                  : "bg-white/5 text-white/50 border border-white/10"
                              }`}>
                                {qStatus}
                              </span>
                              <span className="text-[10px] font-mono text-white/35">
                                {new Date(q.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                          </div>

                          <div className="mt-2.5 flex items-center gap-3 text-[10px] text-white/40">
                            {q.budget && (
                              <span className="flex items-center gap-1">
                                <DollarSign className="h-3 w-3 text-brand-success" />
                                {q.budget}
                              </span>
                            )}
                            {q.plan && (
                              <span className="flex items-center gap-1 px-1.5 py-0.5 bg-white/5 rounded border border-white/5 text-white/60">
                                {q.plan}
                              </span>
                            )}
                            {q.notes && (
                              <span className="flex items-center gap-1 text-brand-success">
                                <MessageSquare className="h-3 w-3" /> Note Written
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Bottom bulk actions bar */}
              {filteredQueries.length > 0 && (
                <div className="p-3 bg-[#0D0D11] border-t border-white/[0.04] flex items-center justify-between text-xs text-white/50">
                  <span>Showing <b>{filteredQueries.length}</b> leads</span>
                  <button
                    onClick={handleExportCSV}
                    className="flex items-center gap-1.5 text-[11px] font-bold text-white hover:text-brand-accent bg-white/[0.03] border border-white/5 hover:border-brand-accent/20 px-3 py-1.5 rounded-lg transition-all"
                  >
                    <Download className="h-3.5 w-3.5" /> Export Selected CSV
                  </button>
                </div>
              )}

            </div>

            {/* RIGHT BAR: Booking detail & notes panel */}
            <div className="w-full md:w-[420px] bg-[#0C0C10] flex flex-col overflow-y-auto">
              {selectedQuery ? (
                <div className="p-6 space-y-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-6">
                    {/* Title */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <h3 className="text-base font-extrabold text-white leading-tight">{selectedQuery.name}</h3>
                        <p className="text-xs text-white/50">{selectedQuery.email}</p>
                        {selectedQuery.phone && (
                          <p className="text-xs text-brand-accent flex items-center gap-1 font-medium mt-1">
                            <Phone className="h-3 w-3" />
                            {selectedQuery.phone}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => handleDeleteQuery(selectedQuery.id)}
                        className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-all cursor-pointer"
                        title="Delete query permanently"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="h-px bg-white/[0.05]" />

                    {/* Meta info fields */}
                    <div className="space-y-4">
                      {/* Company & Website */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1 bg-white/[0.01] border border-white/5 p-3 rounded-xl">
                          <span className="text-[9px] font-bold text-white/30 uppercase tracking-wider block">Company</span>
                          <span className="text-xs font-semibold text-white truncate block flex items-center gap-1">
                            <Building className="h-3 w-3 text-white/40" />
                            {selectedQuery.company}
                          </span>
                        </div>
                        <div className="space-y-1 bg-white/[0.01] border border-white/5 p-3 rounded-xl">
                          <span className="text-[9px] font-bold text-white/30 uppercase tracking-wider block">Website</span>
                          {selectedQuery.website ? (
                            <a 
                              href={selectedQuery.website.startsWith('http') ? selectedQuery.website : `https://${selectedQuery.website}`}
                              target="_blank" 
                              rel="noreferrer"
                              className="text-xs font-semibold text-brand-accent hover:underline truncate block flex items-center gap-1"
                            >
                              <Globe className="h-3 w-3" />
                              {selectedQuery.website}
                              <ExternalLink className="h-2 w-2" />
                            </a>
                          ) : (
                            <span className="text-xs text-white/30 font-light block">None provided</span>
                          )}
                        </div>
                      </div>

                      {/* Budget & Plan */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1 bg-white/[0.01] border border-white/5 p-3 rounded-xl">
                          <span className="text-[9px] font-bold text-white/30 uppercase tracking-wider block">Monthly Budget</span>
                          <span className="text-xs font-semibold text-brand-success block flex items-center gap-1">
                            <DollarSign className="h-3.5 w-3.5" />
                            {selectedQuery.budget || "Unspecified"}
                          </span>
                        </div>
                        <div className="space-y-1 bg-white/[0.01] border border-white/5 p-3 rounded-xl">
                          <span className="text-[9px] font-bold text-white/30 uppercase tracking-wider block">Selected Plan</span>
                          <span className="text-xs font-semibold text-white block flex items-center gap-1">
                            <Sparkles className="h-3 w-3 text-brand-accent" />
                            {selectedQuery.plan || "Growth Tier"}
                          </span>
                        </div>
                      </div>

                      {/* Country & State for Invoicing */}
                      {(selectedQuery.country || selectedQuery.state) && (
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1 bg-white/[0.01] border border-white/5 p-3 rounded-xl">
                            <span className="text-[9px] font-bold text-white/30 uppercase tracking-wider block">Country (Invoice)</span>
                            <span className="text-xs font-semibold text-white truncate block">
                              {selectedQuery.country || "Not specified"}
                            </span>
                          </div>
                          <div className="space-y-1 bg-white/[0.01] border border-white/5 p-3 rounded-xl">
                            <span className="text-[9px] font-bold text-white/30 uppercase tracking-wider block">State/Prov (Invoice)</span>
                            <span className="text-xs font-semibold text-white truncate block">
                              {selectedQuery.state || "Not specified"}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Lead Source */}
                      <div className="space-y-1 bg-white/[0.01] border border-white/5 p-3 rounded-xl">
                        <span className="text-[9px] font-bold text-white/30 uppercase tracking-wider block">How they found FEVIQO</span>
                        <span className="text-xs font-medium text-white/80 block">{selectedQuery.channel || "Not specified"}</span>
                      </div>

                      {/* User message */}
                      <div className="space-y-1.5 bg-white/[0.01] border border-white/5 p-3.5 rounded-xl">
                        <span className="text-[9px] font-bold text-white/30 uppercase tracking-wider block">Client Brief</span>
                        <p className="text-xs text-white/70 leading-relaxed font-light whitespace-pre-wrap">
                          "{selectedQuery.message || "No custom brief message supplied."}"
                        </p>
                      </div>
                    </div>

                    <div className="h-px bg-white/[0.05]" />

                    {/* Manage query status */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-white/40 uppercase tracking-wider block">Update Progress Status</span>
                      <div className="grid grid-cols-4 gap-1.5">
                        {["New", "Contacted", "In Progress", "Archived"].map((st) => {
                          const currentStatus = selectedQuery.status || "New";
                          const isCurrent = currentStatus === st;

                          return (
                            <button
                              key={st}
                              onClick={() => handleUpdateStatus(selectedQuery.id, st)}
                              className={`py-2 text-[10px] font-bold uppercase tracking-wider rounded-lg border transition-all ${
                                isCurrent
                                  ? st === "New"
                                    ? "bg-brand-accent/20 border-brand-accent/50 text-brand-accent font-black"
                                    : st === "Contacted"
                                    ? "bg-amber-500/20 border-amber-500/50 text-amber-400 font-black"
                                    : st === "In Progress"
                                    ? "bg-blue-500/20 border-blue-500/50 text-blue-400 font-black"
                                    : "bg-white/10 border-white/30 text-white/60 font-black"
                                  : "bg-white/[0.01] border-white/5 hover:border-white/20 text-white/40"
                              }`}
                            >
                              {st}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Internal Notes area */}
                    <div className="space-y-2 pt-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-white/40 uppercase tracking-wider block">Internal Admin Notes</span>
                        <span className="text-[9px] text-white/30 font-light">Visible to admins only</span>
                      </div>
                      <textarea
                        value={internalNotes}
                        onChange={(e) => setInternalNotes(e.target.value)}
                        placeholder="Add internal notes (e.g. 'Emailed 07/18, scheduled intro call for next Tuesday...')"
                        rows={4}
                        className="w-full bg-[#111116] border border-white/5 rounded-xl p-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-brand-accent/40 leading-relaxed resize-none"
                      />
                      <button
                        onClick={handleSaveNotes}
                        disabled={isSavingNotes}
                        className="w-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/5 hover:border-brand-accent/30 text-white hover:text-brand-accent text-xs font-bold py-2.5 px-4 rounded-xl transition-all flex items-center justify-center gap-1.5"
                      >
                        {isSavingNotes ? "Saving Changes..." : "Save Internal Note"}
                      </button>
                    </div>

                  </div>

                  <div className="pt-6 border-t border-white/[0.03] text-[10px] text-white/30 text-center">
                    Submitted {new Date(selectedQuery.timestamp).toLocaleString()}
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-white/20 space-y-3">
                  <Eye className="h-8 w-8 text-white/10" />
                  <p className="text-xs font-bold">Select a booking</p>
                  <p className="text-[11px] leading-relaxed max-w-xs">
                    Choose any record on the left to inspect, manage lead status, and take notes.
                  </p>
                </div>
              )}
            </div>

          </div>
        ) : activeTab === "portfolio" ? (
          <div className="flex-1 overflow-y-auto p-6 bg-[#08080A] custom-scrollbar">
            <PortfolioManagementPanel />
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-6 bg-[#08080A]">
            <SmtpDiagnosticPanel />
          </div>
        )}

          </div>
        )}

      </div>
    </div>
  );
}

// SMTP Setup & Diagnostic Panel Helper Component
function SmtpDiagnosticPanel() {
  const [testResult, setTestResult] = useState<{
    success: boolean;
    message?: string;
    error?: string;
    suggestions?: string;
    config?: { host?: string, port?: number, user?: string, recipient?: string }
  } | null>(null);
  const [isTesting, setIsTesting] = useState(false);

  const runDiagnostic = async () => {
    setIsTesting(true);
    setTestResult(null);
    const token = localStorage.getItem("feviqo_admin_password") || "";

    try {
      const response = await fetch("/api/admin/smtp-test", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": token
        }
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setTestResult({
          success: true,
          message: data.message,
          config: data.config
        });
      } else {
        setTestResult({
          success: false,
          error: data.error || "Failed to complete Resend API connection.",
          suggestions: data.suggestions || "Verify your RESEND_API_KEY secret value.",
          config: data.config
        });
      }
    } catch (err: any) {
      setTestResult({
        success: false,
        error: "Network error occurred while trying to run diagnostics.",
        suggestions: "Check your internet connection and make sure the server is reachable."
      });
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#0D0D11] border border-white/5 p-5 md:p-6 rounded-2xl shadow-2xl relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />

        <div className="flex items-start gap-4">
          <div className="p-3 rounded-lg bg-brand-accent/10 border border-brand-accent/20 text-brand-accent">
            <Mail className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-white">Automated Lead Alerts (Resend API)</h3>
            <p className="text-xs text-white/50 leading-relaxed">
              When prospective clients submit a booking form, FEVIQO automatically sends you (and your team) a fully styled brief email instantly. This panel tests your server's connection to the Resend transactional email API.
            </p>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap gap-3">
          <button
            onClick={runDiagnostic}
            disabled={isTesting}
            className="px-4 py-2.5 bg-brand-accent hover:bg-brand-accent/90 disabled:bg-brand-accent/50 text-white font-bold rounded-lg text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
          >
            {isTesting ? (
              <>
                <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                Testing Resend API Handshake...
              </>
            ) : (
              <>
                <Send className="h-3.5 w-3.5" />
                Run Live Resend Diagnostic Check
              </>
            )}
          </button>
        </div>
      </div>

      {testResult && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {testResult.success ? (
            <div className="bg-[#2ED573]/10 border border-[#2ED573]/20 p-5 rounded-2xl">
              <div className="flex gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#2ED573] shrink-0" />
                <div>
                  <h4 className="text-[#2ED573] font-bold text-sm">Diagnostic Passed Successfully!</h4>
                  <p className="text-[#2ED573]/80 text-xs mt-1">{testResult.message}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-red-500/10 border border-red-500/20 p-5 rounded-2xl space-y-4">
              <div className="flex gap-3">
                <XCircle className="h-5 w-5 text-red-400 shrink-0" />
                <div>
                  <h4 className="text-red-400 font-bold text-sm">Diagnostic Test Failed</h4>
                  <p className="text-red-400/80 text-xs mt-1 leading-relaxed break-all">
                    {testResult.error}
                  </p>
                </div>
              </div>

              {testResult.suggestions && (
                <div className="pl-8">
                  <span className="text-[10px] font-bold text-red-400/60 uppercase tracking-wider block mb-1">Recommended Resolution:</span>
                  <p className="text-xs text-red-400/80 leading-relaxed">{testResult.suggestions}</p>
                </div>
              )}

              {testResult.config && (
                <div className="p-3.5 rounded-lg bg-white/[0.02] border border-white/5">
                  <span className="text-[10px] font-bold text-white/30 uppercase tracking-wider block mb-2">API Context Checked:</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <div className="flex justify-between border-b border-white/[0.03] py-1 pr-2">
                      <span className="text-white/40">API Endpoint:</span>
                      <span className="font-mono text-white/95">{testResult.config.host}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/[0.03] py-1 pr-2">
                      <span className="text-white/40">Port:</span>
                      <span className="font-mono text-white/95">{testResult.config.port || 443}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/[0.03] py-1 pr-2">
                      <span className="text-white/40">Auth Payload:</span>
                      <span className="font-mono text-white/95">{testResult.config.user || 'Missing'}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/[0.03] py-1 pr-2">
                      <span className="text-white/40">Recipient Address:</span>
                      <span className="font-mono font-bold text-brand-accent truncate max-w-[150px]">{testResult.config.recipient}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </motion.div>
      )}
      
      <div className="bg-[#0D0D11]/50 border border-brand-accent/20 p-5 md:p-6 rounded-2xl relative overflow-hidden mt-6">
        <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-3">
          <Lock className="h-4 w-4 text-brand-accent" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-white">How to Set Up Resend</h4>
        </div>

        <p className="text-xs text-white/70 leading-relaxed">
          FEVIQO relies on Resend's robust transactional email API. You must configure your API keys in the AI Studio settings to enable deliveries.
        </p>

        <div className="space-y-4 mt-4">
          <div className="flex gap-3">
            <div className="h-5 w-5 rounded-full bg-white/5 text-[10px] font-bold flex items-center justify-center text-white/50 shrink-0 mt-0.5">1</div>
            <div className="space-y-1">
              <span className="text-xs font-bold text-white block">Create a Resend API Key</span>
              <p className="text-[11px] text-white/50 leading-relaxed">
                Log into Resend (resend.com) and navigate to the <strong>API Keys</strong> section to generate a new key with sending permissions.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="h-5 w-5 rounded-full bg-white/5 text-[10px] font-bold flex items-center justify-center text-white/50 shrink-0 mt-0.5">2</div>
            <div className="space-y-1">
              <span className="text-xs font-bold text-white block">Verify your domain (Optional)</span>
              <p className="text-[11px] text-white/50 leading-relaxed">
                By default, you can send emails from onboarding@resend.dev, but they will only be sent to the email address associated with your Resend account. To send to any address, add and verify your custom domain in Resend.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="h-5 w-5 rounded-full bg-white/5 text-[10px] font-bold flex items-center justify-center text-white/50 shrink-0 mt-0.5">3</div>
            <div className="space-y-1 w-full overflow-hidden">
              <span className="text-xs font-bold text-white block">Update your AI Studio Secrets</span>
              <p className="text-[11px] text-white/50 leading-relaxed">
                Open the **Secrets panel** in the AI Studio Settings menu, and assign or update your values:
              </p>
              <div className="bg-[#070709] border border-white/5 rounded-lg p-3.5 space-y-2.5 font-mono text-[10px] mt-2">
                <div className="flex justify-between gap-2"><span className="text-white/40 shrink-0">RESEND_API_KEY</span><span className="text-brand-accent font-bold truncate">re_...</span></div>
                <div className="flex justify-between gap-2"><span className="text-white/40 shrink-0">RESEND_FROM_EMAIL</span><span className="text-white/95 truncate">onboarding@resend.dev</span></div>
                <div className="flex justify-between gap-2"><span className="text-white/40 shrink-0">NOTIFICATION_EMAIL</span><span className="text-brand-accent font-bold truncate">partner@feviqo.com</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Portfolio Management & Video Deletion Helper Component
function PortfolioManagementPanel() {
  const [portfolio, setPortfolio] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const fetchPortfolio = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/portfolio");
      if (res.ok) {
        const data = await res.json();
        setPortfolio(data);
      } else {
        setError("Failed to fetch current video showcase.");
      }
    } catch (e) {
      setError("Server connection failed.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPortfolio();
    
    const handleUpdate = () => {
      fetchPortfolio();
    };
    window.addEventListener("portfolio-updated", handleUpdate);
    return () => {
      window.removeEventListener("portfolio-updated", handleUpdate);
    };
  }, []);

  const handleDelete = async (id: string) => {
    const token = localStorage.getItem("feviqo_admin_password") || "";
    setDeleteError(null);
    try {
      const res = await fetch(`/api/portfolio/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": token
        }
      });

      if (res.ok) {
        setPortfolio(prev => prev.filter(item => item.id !== id));
        window.dispatchEvent(new CustomEvent("portfolio-updated"));
        setDeletingId(null);
      } else {
        const errObj = await res.json().catch(() => ({}));
        setDeleteError(`Failed to delete showcase video: ${errObj.error || res.statusText || "Unauthorized or invalid credentials."}`);
      }
    } catch (e) {
      console.error(e);
      setDeleteError("Connection error. Please try again.");
    }
  };

  // Helper to dynamically get poster thumbnails for both direct streams and YouTube/Vimeo embeds
  const getPortfolioThumbnail = (item: any) => {
    if (item.posterUrl && !item.posterUrl.includes("photo-1611162617213-7d7a39e9b1d7")) {
      return item.posterUrl;
    }

    // YouTube Match
    const ytMatch = item.videoUrl?.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i);
    if (ytMatch && ytMatch[1]) {
      return `https://img.youtube.com/vi/${ytMatch[1]}/hqdefault.jpg`;
    }

    return item.posterUrl || "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=600&q=80";
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* 1. Video Upload Form */}
      <VideoUpload onUploadSuccess={fetchPortfolio} />

      {/* 2. Current Portfolio Videos List */}
      <div className="bg-[#0A0A0C] border border-white/5 rounded-2xl p-6 text-left space-y-6">
        <div>
          <h3 className="text-sm font-bold text-white tracking-tight uppercase flex items-center gap-2">
            <Film className="h-4 w-4 text-[#22C55E]" />
            Current Active Showcase ({portfolio.length})
          </h3>
          <p className="text-xs text-white/40 mt-1">Review and remove showcase videos from the public landing grid.</p>
        </div>

        {isLoading ? (
          <div className="py-12 text-center text-white/40 flex flex-col items-center justify-center gap-2">
            <RefreshCw className="h-6 w-6 animate-spin text-[#22C55E]" />
            <span className="text-xs">Fetching portfolio items...</span>
          </div>
        ) : error ? (
          <div className="py-12 text-center text-red-400 text-xs">
            {error}
          </div>
        ) : portfolio.length === 0 ? (
          <div className="py-12 text-center text-white/30 border border-dashed border-white/5 rounded-xl text-xs">
            No showcase videos configured yet. Upload a video above to populate your portfolio!
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {portfolio.map((item) => (
              <div 
                key={item.id}
                className="bg-[#101014] border border-white/5 rounded-xl p-4 flex flex-col justify-between space-y-4 hover:border-white/10 transition-all"
              >
                <div className="flex gap-3">
                  <div className="relative h-20 w-12 bg-black rounded-lg overflow-hidden flex-shrink-0 border border-white/10">
                    <img 
                      src={getPortfolioThumbnail(item)} 
                      alt=""
                      className="h-full w-full object-cover opacity-80" 
                    />
                  </div>

                  <div className="space-y-1 overflow-hidden">
                    <span className="text-[10px] uppercase font-bold text-white/30 tracking-widest block truncate">
                      {item.client}
                    </span>
                    <h4 className="text-xs font-bold text-white tracking-tight truncate">
                      {item.title}
                    </h4>
                    <p className="text-[10px] text-white/50 truncate">
                      {item.category}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[9px] font-bold px-1.5 py-0.5 bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/15 rounded">
                        {item.stat}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 pt-2 border-t border-white/[0.03]">
                  {deleteError && deletingId === item.id && (
                    <p className="text-[10px] text-red-400 font-medium">{deleteError}</p>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono text-white/30 truncate max-w-[55%]" title={item.id}>
                      {item.id}
                    </span>
                    
                    {deletingId === item.id ? (
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <button
                          onClick={() => {
                            setDeletingId(null);
                            setDeleteError(null);
                          }}
                          className="px-2.5 py-1 bg-white/5 hover:bg-white/10 text-white/70 font-bold text-[9px] uppercase tracking-wider rounded-md transition-all cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="px-2.5 py-1 bg-red-500 hover:bg-red-600 text-white font-bold text-[9px] uppercase tracking-wider rounded-md transition-all cursor-pointer shadow-lg shadow-red-500/20"
                        >
                          Confirm
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          setDeletingId(item.id);
                          setDeleteError(null);
                        }}
                        className="px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 font-bold text-[10px] uppercase tracking-wider rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

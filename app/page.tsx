"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, History as HistoryIcon } from "lucide-react";
import SearchBar from "./components/SearchBar";
import ProposalCard from "./components/ProposalCard";
import HistoryCard from "./components/HistoryCard";
import LoadingAnimation from "./components/LoadingAnimation";
import { VenueProposal, SearchRecord } from "@/lib/firestore";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [proposal, setProposal] = useState<VenueProposal | null>(null);
  const [history, setHistory] = useState<SearchRecord[]>([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await fetch("/api/history");
      const data = await res.json();
      if (Array.isArray(data)) {
        setHistory(data);
      }
    } catch (error) {
      console.error("Failed to fetch history:", error);
    }
  };

  const handleSearch = async (prompt: string) => {
    setLoading(true);
    setProposal(null);
    try {
      const res = await fetch("/api/suggest", {
        method: "POST",
        body: JSON.stringify({ prompt }),
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setProposal(data);
      fetchHistory(); // Refresh history
    } catch (error) {
      console.error("Search failed:", error);
      alert("Something went wrong. Please check your API keys.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 selection:bg-blue-500/30">
      {/* Background patterns */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/20 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        {/* Header */}
        <header className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-widest mb-6 border border-blue-100 dark:border-blue-900/50"
          >
            <Sparkles size={14} />
            AI-Powered Planning
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
          >
            Your Personal <br />
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Event Concierge
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto"
          >
            Describe your corporate offsite or retreat in natural language. 
            Our AI finds the perfect venue and drafts a proposal in seconds.
          </motion.p>
        </header>

        {/* Search Section */}
        <section className="mb-20">
          <SearchBar onSearch={handleSearch} isLoading={loading} />
        </section>

        {/* Results / Loading Section */}
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LoadingAnimation />
            </motion.div>
          ) : proposal ? (
            <motion.div
              key="proposal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold">Your Venue Proposal</h2>
              </div>
              <ProposalCard proposal={proposal} />
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* History Section */}
        {!loading && !proposal && history.length > 0 && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-20 max-w-3xl mx-auto"
          >
            <div className="flex items-center gap-3 mb-8 border-b border-zinc-100 dark:border-zinc-800 pb-4">
              <HistoryIcon className="text-zinc-400" size={20} />
              <h2 className="text-xl font-bold">Recent Inquiries</h2>
            </div>
            <div className="space-y-4">
              {history.map((record) => (
                <HistoryCard
                  key={record.id}
                  record={record}
                  onClick={() => setProposal(record.result)}
                />
              ))}
            </div>
          </motion.section>
        )}
      </div>

      <footer className="relative z-10 py-12 border-t border-zinc-100 dark:border-zinc-900 text-center text-zinc-500 text-sm">
        <p>© 2026 AI Event Concierge • Built for Corporate Excellence</p>
      </footer>
    </main>
  );
}

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, History as HistoryIcon, Layout } from "lucide-react";
import SearchBar from "./components/SearchBar";
import GradientText from "./components/GradientText";
import ShinyText from "./components/ShinyText";
import ProposalCard from "./components/ProposalCard";
import HistoryCard from "./components/HistoryCard";
import LoadingAnimation from "./components/LoadingAnimation";
import { VenueProposal, SearchRecord } from "@/lib/firestore";
import { Badge } from "@/components/ui/badge";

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

  useEffect(() => {
    if (loading) {
      setTimeout(() => {
        const section = document.getElementById("loading-section");
        if (section) {
          section.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  }, [loading]);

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
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen relative overflow-hidden bg-zinc-950 text-white selection:bg-blue-500/30 font-sans">
      {/* Mesh Gradient Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-indigo-600/15 rounded-full blur-[100px]" />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 z-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
      <div className="absolute inset-0 z-0 bg-white/[0.01] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-8 md:py-16">
        {/* Navigation / Top Bar */}
        <nav className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-2 font-black text-2xl tracking-tighter">
            <div className="w-8 h-8 bg-white text-black flex items-center justify-center rounded-lg rotate-12">
              <Sparkles size={18} fill="currentColor" />
            </div>
            EVENT CONCIERGE.
          </div>
          <a 
            href="https://github.com/ashmitrana24" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:opacity-80 transition-opacity"
          >
            <Badge variant="outline" className="border-white/10 px-4 py-1 rounded-full text-zinc-400 font-medium cursor-pointer">
              <ShinyText text="ENGINEERED BY ASHMIT RANA" speed={2} color="#a1a1aa" shineColor="#ffffff" />
            </Badge>
          </a>
        </nav>

        {/* Hero Section */}
        <header className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-6 leading-[0.85]"
          >
            <ShinyText text="PLAN THE" speed={2} color="#b5b5b5" shineColor="#ffffff" /> <br />
            <GradientText
              colors={["#5227FF", "#FF9FFC", "#B19EEF"]}
              animationSpeed={8}
              showBorder={false}
              className="inline-block"
            >
              IMPOSSIBLE.
            </GradientText>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto font-medium"
          >
            Your AI-first concierge for corporate offsites, luxury retreats, 
            and global events. Just speak your vision.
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
              id="loading-section"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-12 scroll-mt-20"
            >
              <LoadingAnimation />
            </motion.div>
          ) : proposal ? (
            <motion.div
              key="proposal"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              className="scroll-mt-20"
              id="result"
            >
              <div className="flex flex-col items-center mb-12">
                <div className="w-px h-16 bg-gradient-to-b from-blue-500/50 to-transparent mb-6" />
                <h2 className="text-3xl font-black tracking-tight uppercase">The Unveiling</h2>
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
            className="mt-40"
          >
            <div className="flex items-center justify-between mb-12 border-b border-white/5 pb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-white/5">
                  <Layout className="text-blue-400" size={20} />
                </div>
                <h2 className="text-2xl font-bold tracking-tight">Recent Archives</h2>
              </div>
              <span className="text-xs text-zinc-500 font-bold uppercase tracking-widest">{history.length} Saved Plans</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {history.map((record) => (
                <HistoryCard
                  key={record.id}
                  record={record}
                  onClick={() => {
                    setProposal(record.result);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              ))}
            </div>
          </motion.section>
        )}
      </div>

      <footer className="relative z-10 py-20 border-t border-white/5 text-center">
        <div className="flex items-center justify-center gap-2 font-black text-sm tracking-tighter opacity-50 mb-4">
          <Layout size={14} />
          EVENT CONCIERGE.
        </div>
        <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">
          © 2026 PREMIER CORPORATE PLANNING • SYSTEM 01
        </p>
      </footer>
    </main>
  );
}

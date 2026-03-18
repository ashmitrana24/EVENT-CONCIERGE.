"use client";

import { motion } from "framer-motion";
import { MapPin, DollarSign, IndianRupee, CheckCircle2, Star, Globe } from "lucide-react";
import { VenueProposal } from "@/lib/firestore";
import SpotlightCard from "./reactbits/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ProposalCardProps {
  proposal: VenueProposal;
}

export default function ProposalCard({ proposal }: ProposalCardProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0 }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-16">
      <SpotlightCard spotlightColor="rgba(99, 102, 241, 0.2)">
        <div className="flex flex-col gap-10">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-4">
                <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 font-bold tracking-tighter hover:bg-blue-500/20">
                  <Star size={12} className="mr-1 fill-blue-400" /> RECOMMENDED
                </Badge>
                <Badge variant="outline" className="border-white/10 text-zinc-500">
                  <Globe size={12} className="mr-1" /> INTERNATIONAL
                </Badge>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-glow">
                {proposal.venueName}
              </h2>
              <div className="flex flex-wrap items-center gap-6 text-zinc-400">
                <span className="flex items-center gap-2">
                  <MapPin size={18} className="text-blue-500" />
                  {proposal.location}
                </span>
                <div className="flex items-center gap-4">
                  {(proposal.estimatedCostUSD || proposal.estimatedCost) && (
                    <span className="flex items-center gap-2 font-semibold text-white">
                      <DollarSign size={18} className="text-blue-500" />
                      {proposal.estimatedCostUSD || proposal.estimatedCost}
                    </span>
                  )}
                  {proposal.estimatedCostINR && (
                    <div className="flex items-center gap-4">
                      <div className="w-px h-4 bg-white/10 hidden md:block" />
                      <span className="flex items-center gap-2 font-semibold text-white">
                        <IndianRupee size={18} className="text-blue-500" />
                        {proposal.estimatedCostINR}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 border-t border-white/5 pt-10">
            <div className="lg:col-span-3">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                User Justification
                <div className="h-px flex-1 bg-white/5" />
              </h3>
              <p className="text-lg text-zinc-400 leading-relaxed italic border-l-2 border-blue-500/50 pl-6 py-2">
                "{proposal.whyItFits}"
              </p>
            </div>
            
            <div className="lg:col-span-2">
              <h3 className="text-xl font-bold mb-4">Venue Highlights</h3>
              <motion.ul 
                variants={container}
                initial="hidden"
                animate="show"
                className="space-y-4"
              >
                {proposal.highlights.map((highlight, i) => (
                  <motion.li 
                    key={i} 
                    variants={item}
                    className="flex items-start gap-3 p-3 rounded-2xl bg-white/5 border border-white/5 group hover:border-blue-500/30 transition-colors"
                  >
                    <CheckCircle2 size={18} className="text-blue-500 mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
                    <span className="text-sm text-zinc-300 leading-snug">{highlight}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </div>

        </div>
      </SpotlightCard>
    </div>
  );
}

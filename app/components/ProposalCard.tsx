"use client";

import { motion } from "framer-motion";
import { MapPin, DollarSign, CheckCircle2, Star } from "lucide-react";
import { VenueProposal } from "@/lib/firestore";

interface ProposalCardProps {
  proposal: VenueProposal;
}

export default function ProposalCard({ proposal }: ProposalCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-3xl mx-auto mt-12 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-xl"
    >
      <div className="h-2 bg-gradient-to-r from-blue-600 to-indigo-600" />
      <div className="p-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold uppercase tracking-widest text-xs mb-2">
              <Star size={14} fill="currentColor" />
              AI Recommendation
            </div>
            <h2 className="text-3xl font-bold mb-2">{proposal.venueName}</h2>
            <div className="flex items-center gap-4 text-zinc-500 dark:text-zinc-400 text-sm">
              <span className="flex items-center gap-1">
                <MapPin size={16} />
                {proposal.location}
              </span>
              <span className="flex items-center gap-1 font-semibold text-zinc-900 dark:text-zinc-100">
                <DollarSign size={16} />
                {proposal.estimatedCost}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold mb-3">Why it fits your request</h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {proposal.whyItFits}
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3">Key Highlights</h3>
            <ul className="space-y-3">
              {proposal.highlights.map((highlight, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                  <CheckCircle2 size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-zinc-100 dark:border-zinc-800 flex justify-end">
          <button className="px-6 py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors">
            Inquire Now
          </button>
        </div>
      </div>
    </motion.div>
  );
}

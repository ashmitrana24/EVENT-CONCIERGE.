"use client";

import { motion } from "framer-motion";
import { History, Calendar, ChevronRight, MapPin } from "lucide-react";
import { SearchRecord } from "@/lib/firestore";
import { cn } from "@/lib/utils";

interface HistoryCardProps {
  record: SearchRecord;
  onClick: () => void;
}

export default function HistoryCard({ record, onClick }: HistoryCardProps) {
  const date = record.createdAt?.toDate ? record.createdAt.toDate() : new Date();
  
  return (
    <motion.button
      whileHover={{ scale: 1.02, x: 5 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "w-full text-left p-6 rounded-3xl transition-all duration-300",
        "bg-white/5 border border-white/5 hover:border-blue-500/30 hover:bg-white/10 group",
        "flex items-center gap-6"
      )}
    >
      <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0 group-hover:bg-blue-500/20 transition-colors">
        <History size={22} />
      </div>
      
      <div className="flex-1 min-w-0">
        <h4 className="font-bold text-white truncate text-lg group-hover:text-blue-400 transition-colors">
          {record.result.venueName}
        </h4>
        <div className="flex items-center gap-4 mt-1 text-sm text-zinc-500">
          <span className="flex items-center gap-1">
            <MapPin size={14} className="text-blue-500/70" />
            {record.result.location}
          </span>
          <span className="flex items-center gap-1">
            <Calendar size={14} />
            {date.toLocaleDateString()}
          </span>
        </div>
      </div>

      <div className="shrink-0 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <ChevronRight size={18} className="text-blue-400" />
      </div>
    </motion.button>
  );
}

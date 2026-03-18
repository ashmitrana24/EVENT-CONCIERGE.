"use client";

import { motion } from "framer-motion";
import { History, Calendar, ChevronRight } from "lucide-react";
import { SearchRecord } from "@/lib/firestore";

interface HistoryCardProps {
  record: SearchRecord;
  onClick: () => void;
}

export default function HistoryCard({ record, onClick }: HistoryCardProps) {
  const date = record.createdAt?.toDate ? record.createdAt.toDate() : new Date();
  
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="w-full text-left p-4 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-800/50 rounded-2xl flex items-center justify-between group transition-all hover:bg-white dark:hover:bg-zinc-800 hover:shadow-md hover:border-blue-200 dark:hover:border-blue-900/50"
    >
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center flex-shrink-0">
          <History size={20} />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium truncate pr-4 text-zinc-900 dark:text-zinc-100">
            {record.prompt}
          </p>
          <div className="flex items-center gap-3 mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="font-semibold text-blue-600 dark:text-blue-400">
              {record.result.venueName}
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={12} />
              {date.toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
      <ChevronRight size={18} className="text-zinc-300 dark:text-zinc-600 group-hover:text-blue-500 transition-colors" />
    </motion.button>
  );
}

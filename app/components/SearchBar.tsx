"use client";

import { useState } from "react";
import { Search, Loader2 } from "lucide-react";

interface SearchBarProps {
  onSearch: (prompt: string) => void;
  isLoading: boolean;
}

export default function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading) {
      onSearch(prompt);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto">
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative flex items-center bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
          <div className="pl-4 text-zinc-400">
            <Search size={20} />
          </div>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
            placeholder="Describe your event (e.g., '10-person leadership retreat in the mountains for 3 days...')"
            className="w-full p-4 bg-transparent border-none focus:ring-0 text-lg resize-none min-h-[100px] outline-none"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !prompt.trim()}
            className="absolute right-3 bottom-3 px-6 py-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-xl font-medium hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                <span>Thinking...</span>
              </>
            ) : (
              <span>Plan Event</span>
            )}
          </button>
        </div>
      </div>
      <div className="mt-4 flex gap-2 text-xs text-zinc-500 overflow-x-auto pb-2">
        <span className="font-semibold uppercase tracking-wider text-zinc-400">Try:</span>
        <button 
          type="button"
          onClick={() => setPrompt("Beachfront team building for 25 people in Bali, focusing on wellness")} 
          className="hover:text-blue-500 whitespace-nowrap"
        >
          "Beachfront team building..."
        </button>
        <button 
          type="button"
          onClick={() => setPrompt("Luxury product launch in Paris for 50 VIPs, evening event")} 
          className="hover:text-blue-500 whitespace-nowrap"
        >
          "Luxury product launch..."
        </button>
      </div>
    </form>
  );
}

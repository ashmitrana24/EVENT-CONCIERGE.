"use client";

import { useState } from "react";
import { Search, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import BorderGlow from "./BorderGlow";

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

  const examples = [
    "Beachfront team building for 25 people in Bali",
    "Luxury product launch in Paris for 50 VIPs",
    "Mountain retreat for a 10-person leadership team"
  ];

  return (
    <div className="w-full max-w-4xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <BorderGlow
          edgeSensitivity={30}
          glowColor="40 80 80"
          backgroundColor="#060010"
          borderRadius={28}
          glowRadius={40}
          glowIntensity={1}
          coneSpread={25}
          animated={false}
          colors={['#c084fc', '#f472b6', '#38bdf8']}
          className="shadow-2xl"
        >
          <div className="p-4 flex flex-col gap-4">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-400 mt-1">
                <Search size={22} />
              </div>
              <Textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
                placeholder="Where should we take the team next?"
                className="flex-1 bg-transparent border-none text-xl resize-none min-h-[120px] focus-visible:ring-0 placeholder:text-zinc-600 p-2"
                disabled={isLoading}
              />
            </div>
            
            <div className="flex items-center justify-between pt-2 border-t border-white/5">
              <div className="flex gap-2 items-center text-xs text-zinc-500">
                <Sparkles size={14} className="text-blue-500" />
                <span>AI-assisted planning</span>
              </div>
              <Button
                onClick={handleSubmit}
                disabled={isLoading || !prompt.trim()}
                className="rounded-2xl px-8 h-12 bg-white text-black hover:bg-zinc-200 transition-all font-bold gap-2 active:scale-95 transition-transform"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin" size={18} />
                    <span>Consulting Concierge...</span>
                  </>
                ) : (
                  <span>Plan Now</span>
                )}
              </Button>
            </div>
          </div>
        </BorderGlow>
      </motion.div>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {examples.map((ex, i) => (
          <Badge
            key={i}
            variant="outline"
            className="cursor-pointer bg-white/5 hover:bg-white/10 border-white/5 text-zinc-400 hover:text-white px-4 py-1.5 rounded-full transition-all text-xs border"
            onClick={() => setPrompt(ex)}
          >
            {ex}
          </Badge>
        ))}
      </div>
    </div>
  );
}

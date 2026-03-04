import { FailureCase } from "../services/gemini";
import { useState } from "react";
import { FailureDetail } from "./FailureDetail";
import { motion, AnimatePresence } from "motion/react";

interface FailureGridProps {
  items: FailureCase[];
  isLoading: boolean;
}

export function FailureGrid({ items, isLoading }: FailureGridProps) {
  const [selectedItem, setSelectedItem] = useState<FailureCase | null>(null);

  if (isLoading) {
    return (
      <div className="w-full max-w-4xl mx-auto space-y-4 animate-pulse">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-16 bg-gray-200 rounded-md w-full" />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Header Row - Hidden on mobile */}
      <div className="hidden md:grid md:grid-cols-[1fr_1.5fr_1fr_100px] gap-4 px-4 py-2 border-b-2 border-black mb-4">
        <div className="font-mono text-xs uppercase tracking-widest text-gray-500">Case ID / Title</div>
        <div className="font-mono text-xs uppercase tracking-widest text-gray-500">Key Insight</div>
        <div className="font-mono text-xs uppercase tracking-widest text-gray-500">Severity</div>
        <div className="font-mono text-xs uppercase tracking-widest text-gray-500 text-right">Relevancy</div>
      </div>

      {/* Data Rows */}
      <div className="space-y-4 md:space-y-2">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setSelectedItem(item)}
            className="group grid grid-cols-1 md:grid-cols-[1fr_1.5fr_1fr_100px] gap-2 md:gap-4 p-4 border border-gray-300 md:border-transparent hover:border-black hover:bg-white hover:shadow-lg transition-all cursor-pointer rounded-lg items-start md:items-center bg-white md:bg-transparent"
          >
            {/* Title & Date */}
            <div className="mb-2 md:mb-0">
              <div className="font-serif font-bold text-lg group-hover:text-blue-600 transition-colors">
                {item.title}
              </div>
              <div className="font-mono text-xs text-gray-400 mt-1">{item.date}</div>
            </div>
            
            {/* Key Insight */}
            <div className="text-sm text-gray-600 line-clamp-3 md:line-clamp-2 font-medium mb-2 md:mb-0">
              <span className="md:hidden font-mono text-xs uppercase tracking-widest text-gray-400 block mb-1">Insight:</span>
              {item.keyInsight}
            </div>

            {/* Severity */}
            <div className="flex items-center justify-between md:justify-start mb-2 md:mb-0 w-full md:w-auto">
              <span className="md:hidden font-mono text-xs uppercase tracking-widest text-gray-400">Severity:</span>
              <span className={`px-2 py-1 text-[10px] font-mono uppercase tracking-widest rounded-full border ${
                item.severity === "Critical" ? "bg-red-100 text-red-800 border-red-200" :
                item.severity === "High" ? "bg-orange-100 text-orange-800 border-orange-200" :
                "bg-gray-100 text-gray-800 border-gray-200"
              }`}>
                {item.severity}
              </span>
            </div>

            {/* Relevancy */}
            <div className="flex items-center justify-between md:justify-end w-full md:w-auto border-t md:border-t-0 pt-2 md:pt-0 mt-2 md:mt-0">
              <span className="md:hidden font-mono text-xs uppercase tracking-widest text-gray-400">Relevancy:</span>
              <div className="text-right font-mono font-bold text-xl">
                {item.relevancyScore}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          >
            <FailureDetail item={selectedItem} onClose={() => setSelectedItem(null)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

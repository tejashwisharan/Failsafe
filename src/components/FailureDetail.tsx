import { X, AlertTriangle, ThumbsUp, ThumbsDown } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { FailureCase } from "../services/gemini";
import { useState, useEffect } from "react";
import clsx from "clsx";

interface FailureDetailProps {
  item: FailureCase;
  onClose: () => void;
}

export function FailureDetail({ item, onClose }: FailureDetailProps) {
  const [vote, setVote] = useState<"up" | "down" | null>(null);

  useEffect(() => {
    // Load vote from local storage
    const storedVote = localStorage.getItem(`vote-${item.id}`);
    if (storedVote === "up" || storedVote === "down") {
      setVote(storedVote);
    }
  }, [item.id]);

  const handleVote = (type: "up" | "down") => {
    setVote(type);
    localStorage.setItem(`vote-${item.id}`, type);
  };

  return (
    <div className="bg-[#E4E3E0] w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl border border-black flex flex-col relative rounded-lg">
        
        {/* Header */}
        <div className="sticky top-0 bg-[#E4E3E0] border-b border-black p-6 flex justify-between items-start z-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className={clsx(
                "px-2 py-1 text-[10px] font-mono uppercase tracking-widest border border-black rounded-full",
                item.severity === "Critical" ? "bg-red-600 text-white" :
                item.severity === "High" ? "bg-orange-500 text-white" :
                "bg-gray-200 text-black"
              )}>
                Severity: {item.severity}
              </span>
              <span className="font-mono text-xs text-gray-500">{item.date}</span>
            </div>
            <h2 className="text-3xl font-serif italic font-bold leading-tight">{item.title}</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-black hover:text-white transition-colors border border-transparent hover:border-black rounded-full"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 space-y-8">
          
          {/* Key Insight */}
          <div className="bg-white p-6 border-l-4 border-black shadow-sm">
            <h3 className="font-mono text-xs uppercase tracking-widest text-gray-500 mb-2">Key Insight</h3>
            <p className="text-lg font-medium leading-relaxed">{item.keyInsight}</p>
          </div>

          {/* Detailed Analysis */}
          <div className="prose prose-stone max-w-none font-sans">
            <h3 className="font-serif italic text-xl border-b border-gray-300 pb-2 mb-4">Forensic Analysis</h3>
            <ReactMarkdown>{item.detailedAnalysis}</ReactMarkdown>
          </div>

          {/* Relevancy Score */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-black pt-8">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-gray-500 mb-1">Relevancy Score</h3>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-mono font-bold">{item.relevancyScore}</span>
                <span className="text-sm text-gray-500 mb-1">/ 100</span>
              </div>
              <div className="w-full bg-gray-300 h-2 mt-2 rounded-full overflow-hidden">
                <div 
                  className="bg-black h-full transition-all duration-500" 
                  style={{ width: `${item.relevancyScore}%` }}
                />
              </div>
            </div>

            {/* User Interaction */}
            <div className="flex flex-col items-end justify-center">
              <span className="font-mono text-xs uppercase tracking-widest text-gray-500 mb-2">Was this useful?</span>
              <div className="flex gap-2">
                <button 
                  onClick={() => handleVote("up")}
                  className={clsx(
                    "p-3 border border-black rounded-full hover:bg-black hover:text-white transition-all active:scale-95",
                    vote === "up" ? "bg-black text-white" : "bg-transparent"
                  )}
                >
                  <ThumbsUp className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => handleVote("down")}
                  className={clsx(
                    "p-3 border border-black rounded-full hover:bg-black hover:text-white transition-all active:scale-95",
                    vote === "down" ? "bg-black text-white" : "bg-transparent"
                  )}
                >
                  <ThumbsDown className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
  );
}

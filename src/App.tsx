import { useState, useEffect } from "react";
import { SearchInput } from "./components/SearchInput";
import { FailureGrid } from "./components/FailureGrid";
import { analyzeFailures, FailureCase } from "./services/gemini";
import { AlertTriangle, History } from "lucide-react";

export default function App() {
  const [items, setItems] = useState<FailureCase[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("recentSearches");
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    setError(null);
    setItems([]);

    try {
      const data = await analyzeFailures(query);
      setItems(data);
      
      // Update recent searches
      const newSearches = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
      setRecentSearches(newSearches);
      localStorage.setItem("recentSearches", JSON.stringify(newSearches));
    } catch (err) {
      setError("Failed to analyze topic. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#E4E3E0] text-[#141414] font-sans selection:bg-black selection:text-white">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-20">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-black rounded-full mb-4 bg-white">
            <AlertTriangle className="w-4 h-4" />
            <span className="text-xs font-mono uppercase tracking-widest">System Failure Database</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-serif italic font-bold tracking-tight">
            FailSafe Analysis
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto font-medium">
            A forensic engine for exploring failure scenarios, critical blunders, and post-mortem insights.
          </p>
        </div>

        {/* Search */}
        <SearchInput onSearch={handleSearch} isLoading={isLoading} />

        {/* Recent Searches */}
        {!isLoading && items.length === 0 && recentSearches.length > 0 && (
          <div className="max-w-2xl mx-auto mb-12 text-center">
            <div className="flex items-center justify-center gap-2 text-gray-500 mb-4">
              <History className="w-4 h-4" />
              <span className="text-xs font-mono uppercase tracking-widest">Recent Investigations</span>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {recentSearches.map((search) => (
                <button
                  key={search}
                  onClick={() => handleSearch(search)}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-full hover:border-black hover:bg-black hover:text-white transition-all text-sm font-medium"
                >
                  {search}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="max-w-md mx-auto p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg text-center mb-8">
            {error}
          </div>
        )}

        {/* Results */}
        <FailureGrid items={items} isLoading={isLoading} />
        
      </div>
    </div>
  );
}

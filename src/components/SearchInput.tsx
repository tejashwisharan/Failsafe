import { Search } from "lucide-react";
import { useState } from "react";

interface SearchInputProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

export function SearchInput({ onSearch, isLoading }: SearchInputProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto mb-12">
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400 group-focus-within:text-gray-800 transition-colors" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          disabled={isLoading}
          placeholder="Enter a topic (e.g., 'SpaceX', 'Theranos', 'Nuclear Energy')"
          className="block w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black focus:ring-0 transition-all duration-200 font-mono text-lg shadow-sm hover:border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
        />
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
          {isLoading && (
            <div className="animate-spin h-5 w-5 border-2 border-gray-300 border-t-black rounded-full" />
          )}
        </div>
      </div>
      <p className="mt-2 text-xs text-gray-500 font-mono text-center uppercase tracking-widest">
        Forensic Analysis Engine v1.0
      </p>
    </form>
  );
}

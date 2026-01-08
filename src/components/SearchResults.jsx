// src/components/SearchResults.jsx

import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { osintTools } from '../config/osintTools';
import ResultCard from './ResultCard';

const SearchResults = ({ searchTerm, searchType, onNewSearch }) => {
  const [results, setResults] = useState({});
  const [stats, setStats] = useState({ found: 0, notFound: 0, pending: 0, total: 0 });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    performSearch();
  }, [searchTerm, searchType]);

  const performSearch = async () => {
    const tools = osintTools[searchType] || [];
    setStats({ found: 0, notFound: 0, pending: tools.length, total: tools.length });
    setProgress(0);
    
    const initialResults = {};
    tools.forEach(tool => {
      initialResults[tool.name] = null;
    });
    setResults(initialResults);

    let completed = 0;
    const newStats = { found: 0, notFound: 0, pending: tools.length, total: tools.length };

    const searchPromises = tools.map(async (tool) => {
      try {
        const result = await tool.search(searchTerm);
        
        completed++;
        newStats.pending--;
        
        if (result.error || !result.found) {
          newStats.notFound++;
        } else {
          newStats.found++;
        }

        setResults(prev => ({ ...prev, [tool.name]: result }));
        setStats({ ...newStats });
        setProgress((completed / tools.length) * 100);
      } catch (e) {
        completed++;
        newStats.pending--;
        newStats.notFound++;
        
        setResults(prev => ({ ...prev, [tool.name]: { error: e.message } }));
        setStats({ ...newStats });
        setProgress((completed / tools.length) * 100);
      }
    });

    await Promise.all(searchPromises);
  };

  const tools = osintTools[searchType] || [];

  return (
    <div className="relative w-full max-w-7xl">
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-white/20 backdrop-blur-xl bg-white/5">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold mb-1">Search Results</h2>
              <div className="text-sm text-white/70">
                <span className="font-mono bg-black/30 px-3 py-1 rounded-lg">{searchTerm}</span>
                <span className="ml-2">•</span>
                <span className="ml-2 text-indigo-300 uppercase font-semibold">{searchType}</span>
              </div>
            </div>
            <button
              onClick={onNewSearch}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition text-sm flex items-center gap-2"
            >
              <Search className="w-4 h-4" />
              New Search
            </button>
          </div>
          
          {/* Progress */}
          <div className="mt-4">
            <div className="flex justify-between text-xs text-white/70 mb-2">
              <span>{progress === 100 ? '✅ Scan complete!' : 'Scanning platforms...'}</span>
              <span><span className="font-bold text-white">{stats.total - stats.pending}</span> / {stats.total}</span>
            </div>
            <div className="w-full bg-black/30 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mt-4">
            <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-green-400">{stats.found}</div>
              <div className="text-xs text-white/70">Found</div>
            </div>
            <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-red-400">{stats.notFound}</div>
              <div className="text-xs text-white/70">Not Found</div>
            </div>
            <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-yellow-400">{stats.pending}</div>
              <div className="text-xs text-white/70">Checking</div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-3">
            {tools.map((tool, index) => (
              <ResultCard
                key={tool.name}
                tool={tool}
                result={results[tool.name]}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
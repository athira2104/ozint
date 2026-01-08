// src/components/SearchInput.jsx

import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { searchTypeConfig } from '../config/searchTypeConfig';

const SearchInput = ({ searchType, onBack, onSearch }) => {
  const [input, setInput] = useState('');
  const config = searchTypeConfig[searchType];

  const handleSubmit = () => {
    if (input.trim()) {
      onSearch(input.trim());
    }
  };

  return (
    <div className="relative w-full max-w-4xl">
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-10 shadow-2xl">
        <button
          onClick={onBack}
          className="mb-6 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition text-sm flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Search Types
        </button>
        
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">{config.icon}</div>
          <h2 className="text-3xl font-bold mb-2">{config.title}</h2>
          <p className="text-white/70">{config.description}</p>
        </div>

        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder={config.placeholder}
            className="w-full bg-black/30 border border-white/20 rounded-2xl px-6 py-4 text-lg outline-none focus:ring-2 focus:ring-indigo-400 transition text-white placeholder-white/50"
            autoFocus
          />
          <button
            onClick={handleSubmit}
            className="absolute right-2 top-2 px-8 py-2 bg-indigo-500 hover:bg-indigo-600 rounded-xl font-semibold transition"
          >
            Search
          </button>
        </div>

        <div className="mt-6 text-center">
          <div className="text-xs text-white/50 mb-3">Try examples:</div>
          <div className="flex justify-center gap-2 flex-wrap">
            {config.examples.map(ex => (
              <span
                key={ex}
                onClick={() => setInput(ex)}
                className="px-3 py-1 bg-white/10 rounded-full text-xs cursor-pointer hover:bg-white/20 transition"
              >
                {ex}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchInput;
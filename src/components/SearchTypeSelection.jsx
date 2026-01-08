// src/components/SearchTypeSelection.jsx

import React from 'react';

const SearchTypeSelection = ({ onSelectType }) => {
  const searchTypes = [
    { type: 'username', icon: '👤', title: 'Username', desc: 'Social media profiles' },
    { type: 'email', icon: '📧', title: 'Email', desc: 'Verify & investigate' },
    { type: 'domain', icon: '🌐', title: 'Domain', desc: 'WHOIS & DNS' },
    { type: 'image', icon: '🖼️', title: 'Image/Video', desc: 'Reverse search & metadata' },
    { type: 'social', icon: '📱', title: 'Social Networks', desc: 'Platform deep dive' }
  ];

  return (
    <div className="relative w-full max-w-6xl">
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-10 shadow-2xl">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🔍</div>
          <h1 className="text-4xl font-bold mb-2">OSINT Intelligence Hub</h1>
          <p className="text-white/70">Comprehensive digital footprint investigation across 100+ platforms</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {searchTypes.map(type => (
            <div
              key={type.type}
              onClick={() => onSelectType(type.type)}
              className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 cursor-pointer hover:bg-white/20 transition text-center transform hover:-translate-y-1 duration-200"
            >
              <div className="text-5xl mb-3">{type.icon}</div>
              <div className="font-bold mb-1">{type.title}</div>
              <div className="text-xs text-white/60">{type.desc}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-3 gap-3 text-center text-sm">
          <div className="bg-black/20 rounded-xl p-4">
            <div className="text-2xl font-bold text-indigo-400">100+</div>
            <div className="text-white/60 text-xs">Platforms</div>
          </div>
          <div className="bg-black/20 rounded-xl p-4">
            <div className="text-2xl font-bold text-green-400">Real-time</div>
            <div className="text-white/60 text-xs">API Checks</div>
          </div>
          <div className="bg-black/20 rounded-xl p-4">
            <div className="text-2xl font-bold text-purple-400">Fast</div>
            <div className="text-white/60 text-xs">Results</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchTypeSelection;
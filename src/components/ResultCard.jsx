// src/components/ResultCard.jsx

import React from 'react';

const ResultCard = ({ tool, result, index }) => {
  const getStatusInfo = () => {
    if (result === null) {
      return { text: '⏳ Searching...', className: 'text-yellow-400' };
    }
    if (result.error) {
      return { text: '⚠️ Error', className: 'text-orange-400' };
    }
    if (result.found) {
      return { 
        text: result.manual ? '🔗 Check Manually' : '✅ Found', 
        className: 'text-green-400' 
      };
    }
    return { text: '❌ Not Found', className: 'text-red-400' };
  };

  const status = getStatusInfo();

  return (
    <div
      className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition transform hover:-translate-y-1 duration-200"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3 flex-1">
          <div className="text-2xl">{tool.icon}</div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold">{tool.name}</h3>
              <span className="text-xs px-2 py-0.5 rounded-full bg-white/10">{tool.category}</span>
            </div>
            <div className={`text-xs mt-1 ${status.className}`}>{status.text}</div>
          </div>
        </div>
      </div>
      
      {result && (
        <div className="mt-3 text-sm">
          {result.error ? (
            <div className="text-orange-300/80">{result.error}</div>
          ) : result.found ? (
            <div className="space-y-1.5 text-white/80">
              {Object.entries(result.data).map(([key, value]) => (
                <div key={key} className="flex">
                  <span className="text-white/50 min-w-[120px] text-xs">{key}:</span>
                  <span 
                    className="flex-1 text-xs" 
                    dangerouslySetInnerHTML={{ __html: value }}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-white/50 text-xs">No profile found on this platform</div>
          )}
        </div>
      )}
    </div>
  );
};

export default ResultCard;
// src/App.jsx

import React, { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import SearchTypeSelection from './components/SearchTypeSelection';
import SearchInput from './components/SearchInput';
import SearchResults from './components/SearchResults';
import { osintTools } from './config/osintTools';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [currentStep, setCurrentStep] = useState(1);
  const [searchType, setSearchType] = useState('username');
  const [searchTerm, setSearchTerm] = useState('');

  const totalPlatforms = Object.values(osintTools).reduce((sum, tools) => sum + tools.length, 0);

  const handleSelectType = (type) => {
    setSearchType(type);
    setCurrentStep(2);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    setCurrentStep(3);
  };

  const handleNewSearch = () => {
    setCurrentStep(2);
  };

  const handleNavigate = (view) => {
    if (view === 'home') {
      setCurrentView('home');
      setCurrentStep(1);
    } else {
      setCurrentView(view);
    }
  };

  return (
    <div className="h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white overflow-hidden flex">
      <Sidebar
        onNavigate={handleNavigate}
        onSearchTypeSelect={handleSelectType}
        totalPlatforms={totalPlatforms}
      />
      
      <main className="flex-1 flex items-center justify-center relative overflow-y-auto p-6">
        <div className="absolute w-[600px] h-[600px] bg-indigo-500/20 blur-[150px] rounded-full animate-pulse" />
        
        {currentView === 'home' && currentStep === 1 && (
          <SearchTypeSelection onSelectType={handleSelectType} />
        )}
        
        {currentView === 'home' && currentStep === 2 && (
          <SearchInput
            searchType={searchType}
            onBack={() => setCurrentStep(1)}
            onSearch={handleSearch}
          />
        )}
        
        {currentView === 'home' && currentStep === 3 && (
          <SearchResults
            searchTerm={searchTerm}
            searchType={searchType}
            onNewSearch={handleNewSearch}
          />
        )}
        
        {currentView === 'history' && (
          <div className="relative w-full max-w-4xl">
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-10 shadow-2xl">
              <div className="text-center py-12">
                <div className="text-5xl mb-4">📂</div>
                <div className="text-white/50">History feature coming soon</div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
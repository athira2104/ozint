// src/components/Sidebar.jsx

import React from 'react';
import { Home, FileText, User, Mail, Globe, Image, Share2 } from 'lucide-react';

const Sidebar = ({ onNavigate, onSearchTypeSelect, totalPlatforms }) => {
  const navItems = [
    { id: 'home', icon: Home, label: 'New Search', active: true },
    { id: 'history', icon: FileText, label: 'History', active: false }
  ];

  const quickAccess = [
    { type: 'username', icon: User, label: 'Username' },
    { type: 'email', icon: Mail, label: 'Email Address' },
    { type: 'domain', icon: Globe, label: 'Domain' },
    { type: 'image', icon: Image, label: 'Image/Video' },
    { type: 'social', icon: Share2, label: 'Social Networks' }
  ];

  return (
    <aside className="w-64 backdrop-blur-xl bg-white/10 border-r border-white/20 p-6 flex flex-col overflow-y-auto">
      <div className="flex items-center gap-3 mb-8">
        <div className="text-3xl">🔍</div>
        <span className="font-bold text-xl">OSINT Hub</span>
      </div>

      <nav className="flex-1 space-y-2 text-sm">
        {navItems.map(item => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`px-4 py-3 rounded-xl cursor-pointer transition ${
                item.active ? 'bg-white/20' : 'hover:bg-white/10'
              }`}
            >
              <Icon className="inline-block w-4 h-4 mr-2" />
              {item.label}
            </div>
          );
        })}
        
        <hr className="border-white/20 my-3" />
        
        <div className="text-xs text-white/50 px-4 mb-2 font-semibold">QUICK ACCESS</div>
        
        {quickAccess.map(item => {
          const Icon = item.icon;
          return (
            <div
              key={item.type}
              onClick={() => onSearchTypeSelect(item.type)}
              className="px-4 py-3 rounded-xl hover:bg-white/10 transition cursor-pointer"
            >
              <Icon className="inline-block w-4 h-4 mr-2" />
              {item.label}
            </div>
          );
        })}
      </nav>

      <div className="mt-auto pt-4 border-t border-white/20">
        <div className="text-xs text-white/50 text-center">
          <div className="font-bold text-lg text-white mb-1">{totalPlatforms}+</div>
          Platforms Supported
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
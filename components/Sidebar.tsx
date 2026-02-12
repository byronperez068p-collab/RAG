import React from 'react';

const Sidebar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => {
  const menuItems = [
    { id: 'chat', label: 'AI Assistant', icon: '🤖' },
    { id: 'knowledge', label: 'Knowledge Base', icon: '📁' },
    { id: 'crm', label: 'CRM View', icon: '👥' },
  ];

  const integrations = [
    { name: 'CRM (ahora.es)', status: 'Simulated', color: 'bg-yellow-500' },
    { name: 'NotebookLM', status: 'No API', color: 'bg-red-500' },
    { name: 'Gemini Files', status: 'Active', color: 'bg-green-500' },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col h-full flex-shrink-0">
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-xl font-bold tracking-wider flex items-center gap-2">
          <span className="text-indigo-400">❖</span> NEXUS AI
        </h1>
        <p className="text-xs text-slate-400 mt-1">Client Intelligence Layer</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === item.id
              ? 'bg-indigo-600 text-white'
              : 'text-slate-300 hover:bg-slate-800'
              }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-700 bg-slate-800/50">
        <h3 className="text-xs font-semibold text-slate-400 uppercase mb-3">System Status</h3>
        <div className="space-y-3">
          {integrations.map((int, idx) => (
            <div key={idx} className="flex items-center justify-between text-xs">
              <span className="text-slate-300">{int.name}</span>
              <div className="flex items-center gap-1.5">
                <span className={`text-[10px] ${int.name === 'NotebookLM' ? 'text-emerald-400' : 'text-slate-500'}`}>
                  {int.name === 'NotebookLM' ? 'Active (Bridge)' : int.status}
                </span>
                <span className={`w-1.5 h-1.5 rounded-full ${int.name === 'NotebookLM' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : int.color}`}></span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 p-2 bg-slate-900/50 rounded text-[10px] text-slate-400">
          Note: NotebookLM has no public API. Using Gemini File API as alternative.
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
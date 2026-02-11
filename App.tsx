import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import KnowledgePanel from './components/KnowledgePanel';
import { Client } from './types';
import { dataService } from './services/dataService';
import { MOCK_CLIENTS_INITIAL } from './constants';

const CRMView = () => {
    const clients = MOCK_CLIENTS_INITIAL;
    return (
        <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">CRM Data Source (Read-Only)</h2>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                            <th className="p-4 text-xs font-semibold text-gray-500 uppercase">Client</th>
                            <th className="p-4 text-xs font-semibold text-gray-500 uppercase">Status</th>
                            <th className="p-4 text-xs font-semibold text-gray-500 uppercase">Revenue</th>
                            <th className="p-4 text-xs font-semibold text-gray-500 uppercase">Last Contact</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {clients.map((c: Client) => (
                            <tr key={c.id} className="hover:bg-gray-50">
                                <td className="p-4 font-medium text-gray-900">{c.name}</td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                        c.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                    }`}>
                                        {c.status}
                                    </span>
                                </td>
                                <td className="p-4 text-gray-600">${c.revenue.toLocaleString()}</td>
                                <td className="p-4 text-gray-600">{c.lastContact}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

function App() {
  const [activeTab, setActiveTab] = useState('chat');

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {activeTab === 'chat' && <ChatInterface />}
        {activeTab === 'knowledge' && <div className="h-full overflow-y-auto"><KnowledgePanel /></div>}
        {activeTab === 'crm' && <div className="h-full overflow-y-auto"><CRMView /></div>}
      </main>
    </div>
  );
}

export default App;
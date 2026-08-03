/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Search, UserSquare, Users } from 'lucide-react';
import MyClients from './MyClients';
import Client360 from './Client360';
import { Client, Family, CallRecord, MeetingRecord, TaskRecord, InvestmentRequest, WealthSpectrumHolding, ZohoDeskCase } from '../types';

interface ClientsProps {
  clients: Client[];
  families: Family[];
  calls: CallRecord[];
  meetings: MeetingRecord[];
  tasks: TaskRecord[];
  requests: InvestmentRequest[];
  wealthSpectrumPortfolios: Record<string, WealthSpectrumHolding[]>;
  selectedClientId: string;
  onSelectClient: (id: string) => void;
  onNavigate: (screen: string) => void;
  onTriggerQuickAction: (actionType: 'call' | 'meeting' | 'task', clientId: string) => void;
  onAddCall: (call: CallRecord) => void;
  onAddMeeting: (meet: MeetingRecord) => void;
  onAddTask: (task: TaskRecord) => void;
  onAddRequest: (req: Omit<InvestmentRequest, 'id' | 'createdAt' | 'status'>) => void;
  
  // Zoho Desk Cases integration
  deskCases: ZohoDeskCase[];
  onAddDeskCase: (newCase: ZohoDeskCase) => void;
  
  // Tab control passed from parent for deep routing
  activeTab: 'search' | '360';
  setActiveTab: (tab: 'search' | '360') => void;
}

export default function Clients({
  clients,
  families,
  calls,
  meetings,
  tasks,
  requests,
  wealthSpectrumPortfolios,
  selectedClientId,
  onSelectClient,
  onNavigate,
  onTriggerQuickAction,
  onAddCall,
  onAddMeeting,
  onAddTask,
  onAddRequest,
  deskCases,
  onAddDeskCase,
  activeTab,
  setActiveTab
}: ClientsProps) {
  return (
    <div className="space-y-6" id="client-module-container">
      {/* Module Header and Sub-Tab Switcher */}
      <div className="bg-white px-6 py-4 rounded-xl border border-slate-200/80 shadow-3xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-slate-900 text-[#C5A059] flex items-center justify-center font-bold text-xs font-serif">
              C
            </div>
            <h1 className="text-lg font-serif font-bold text-slate-900">Clients</h1>
          </div>
          <p className="text-[11px] text-slate-400">
            Unified Client module containing Directory Search and Client 360 Workspace.
          </p>
        </div>

        {/* Tab switcher buttons */}
        <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200/60 max-w-xs self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('search')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'search'
                ? 'bg-white text-slate-900 shadow-3xs border border-slate-200/40'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Search & Directory</span>
          </button>
          <button
            onClick={() => setActiveTab('360')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer ${
              activeTab === '360'
                ? 'bg-white text-slate-900 shadow-3xs border border-slate-200/40'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <UserSquare className="w-3.5 h-3.5" />
            <span>Client 360 Profile</span>
          </button>
        </div>
      </div>

      {/* Render subcomponents based on active tab */}
      {activeTab === 'search' ? (
        <MyClients
          clients={clients}
          families={families}
          onSelectClient={(id) => {
            onSelectClient(id);
            setActiveTab('360'); // Automatically transition to details on selection
          }}
          onNavigate={onNavigate}
          onTriggerQuickAction={onTriggerQuickAction}
        />
      ) : (
        <Client360
          clients={clients}
          families={families}
          calls={calls}
          meetings={meetings}
          tasks={tasks}
          requests={requests}
          wealthSpectrumPortfolios={wealthSpectrumPortfolios}
          selectedClientId={selectedClientId}
          onSelectClient={onSelectClient}
          onNavigate={onNavigate}
          onAddCall={onAddCall}
          onAddMeeting={onAddMeeting}
          onAddTask={onAddTask}
          onAddRequest={onAddRequest}
          deskCases={deskCases}
          onAddDeskCase={onAddDeskCase}
        />
      )}
    </div>
  );
}

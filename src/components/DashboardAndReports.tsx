/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LayoutDashboard, FilePieChart } from 'lucide-react';
import Dashboard from './Dashboard';
import Reports from './Reports';
import { Client, Family, CallRecord, MeetingRecord, TaskRecord, InvestmentRequest, Notification } from '../types';

interface DashboardAndReportsProps {
  clients: Client[];
  families: Family[];
  calls: CallRecord[];
  meetings: MeetingRecord[];
  tasks: TaskRecord[];
  requests: InvestmentRequest[];
  notifications: Notification[];
  onNavigate: (screen: string) => void;
  onSelectClient: (id: string) => void;
  onTriggerQuickAction: (actionType: 'call' | 'meeting' | 'task' | 'mom', clientId?: string) => void;
  
  // Tab control passed from parent or handled locally
  activeTab: 'workspace' | 'reports';
  setActiveTab: (tab: 'workspace' | 'reports') => void;
}

export default function DashboardAndReports({
  clients,
  families,
  calls,
  meetings,
  tasks,
  requests,
  notifications,
  onNavigate,
  onSelectClient,
  onTriggerQuickAction,
  activeTab,
  setActiveTab
}: DashboardAndReportsProps) {
  return (
    <div className="space-y-6" id="dashboard-reports-module-container">
      {/* Module Header and Sub-Tab Switcher */}
      <div className="bg-white px-6 py-4 rounded-xl border border-slate-200/80 shadow-3xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-slate-900 text-[#C5A059] flex items-center justify-center font-bold text-xs font-serif">
              D
            </div>
            <h1 className="text-lg font-serif font-bold text-slate-900">Dashboard & BI</h1>
          </div>
          <p className="text-[11px] text-slate-400">
            Unified control center: advisory workspace diagnostics combined with reporting and business intelligence.
          </p>
        </div>

        {/* Tab switcher buttons */}
        <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200/60 max-w-xs self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('workspace')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'workspace'
                ? 'bg-white text-slate-900 shadow-3xs border border-slate-200/40'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>RM Workspace</span>
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'reports'
                ? 'bg-white text-slate-900 shadow-3xs border border-slate-200/40'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <FilePieChart className="w-3.5 h-3.5" />
            <span>Reports & BI</span>
          </button>
        </div>
      </div>

      {/* Render subcomponents based on active tab */}
      {activeTab === 'workspace' ? (
        <Dashboard
          clients={clients}
          families={families}
          calls={calls}
          meetings={meetings}
          tasks={tasks}
          requests={requests}
          notifications={notifications}
          onNavigate={onNavigate}
          onSelectClient={onSelectClient}
          onTriggerQuickAction={onTriggerQuickAction}
        />
      ) : (
        <Reports
          clients={clients}
          families={families}
          calls={calls}
          meetings={meetings}
          tasks={tasks}
          requests={requests}
        />
      )}
    </div>
  );
}

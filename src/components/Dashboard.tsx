/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  TrendingUp, Users, CheckSquare, Calendar, PhoneCall, 
  ArrowUpRight, Clock, ShieldCheck, Database, MessageSquare, 
  ChevronRight, ArrowRight, Zap, RefreshCw, Send, CheckCircle, Mail 
} from 'lucide-react';
import { Client, Family, CallRecord, MeetingRecord, TaskRecord, InvestmentRequest, Notification } from '../types';

interface DashboardProps {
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
}

export default function Dashboard({
  clients,
  families,
  calls,
  meetings,
  tasks,
  requests,
  notifications,
  onNavigate,
  onSelectClient,
  onTriggerQuickAction
}: DashboardProps) {

  // Dynamic calculations
  const totalAum = clients.reduce((sum, c) => sum + c.aum, 0);
  const activeClients = clients.filter(c => c.status === 'Active').length;
  const pendingTasks = tasks.filter(t => t.status === 'Open').length;
  const scheduledMeetings = meetings.filter(m => m.status === 'Pending').length;

  const avgClientAum = activeClients > 0 ? totalAum / activeClients : 0;
  const totalCallsLogged = calls.length;
  const completedMeetings = meetings.filter(m => m.status === 'Completed').length;
  
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const totalTasks = tasks.length;
  const taskCompletionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const pendingRequests = requests.filter(r => r.status === 'Pending Approval');
  const totalPipelineValue = pendingRequests.reduce((sum, r) => sum + r.amount, 0);

  const handleOpenClient360 = (id: string) => {
    onSelectClient(id);
    onNavigate('client360');
  };

  return (
    <div className="space-y-6" id="dashboard-workspace">
      
      {/* Welcome Title Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif text-slate-900 font-semibold tracking-tight">RM Activity Workspace</h1>
          <p className="text-slate-500 text-xs mt-0.5">
            Wealth advisory experience layer. Handshaking Zoho CRM parameters, Outlook threads, and Wealth Spectrum accounts.
          </p>
        </div>
        
        {/* Sync panel inline summary */}
        <div className="bg-[#C5A059]/10 border border-[#C5A059]/20 px-3 py-1.5 rounded-lg flex items-center gap-2 text-[11px] font-bold text-slate-700 font-sans">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>SOCIETE PRIVATE BANKING LEDGER SYNCED</span>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* KPI 1: Total AUM */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-3xs flex justify-between items-start">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Managed Portfolio Assets</span>
            <span className="text-xl font-serif font-bold text-slate-900">₹{totalAum.toFixed(2)} Cr</span>
            <div className="text-[10px] text-emerald-600 font-semibold flex items-center gap-0.5 mt-1">
              <TrendingUp className="w-3 h-3" /> +₹3.45 Cr this month
            </div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-800 font-bold">
            ₹
          </div>
        </div>

        {/* KPI 2: Active Clients */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-3xs flex justify-between items-start">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">UHNI Relationships</span>
            <span className="text-xl font-serif font-bold text-slate-900">{activeClients} Clients</span>
            <div className="text-[10px] text-emerald-600 font-semibold flex items-center gap-0.5 mt-1">
              <TrendingUp className="w-3 h-3" /> +1 new family added
            </div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
            <Users className="w-5 h-5" />
          </div>
        </div>

        {/* KPI 3: Pending Tasks */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-3xs flex justify-between items-start">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Pending CRM Tasks</span>
            <span className="text-xl font-serif font-bold text-slate-900">{pendingTasks} Open</span>
            <div className="text-[10px] text-slate-400 font-semibold flex items-center gap-0.5 mt-1">
              <CheckCircle className="w-3 h-3 text-emerald-500" /> 3 Completed today
            </div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
            <CheckSquare className="w-5 h-5" />
          </div>
        </div>

        {/* KPI 4: Scheduled Meetings */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-3xs flex justify-between items-start">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Upcoming Engagements</span>
            <span className="text-xl font-serif font-bold text-slate-900">{scheduledMeetings} Meetings</span>
            <div className="text-[10px] text-brand-gold font-semibold flex items-center gap-0.5 mt-1">
              <Clock className="w-3 h-3" /> Next: Rajiv Mehta (15m)
            </div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
            <Calendar className="w-5 h-5" />
          </div>
        </div>

      </div>

      {/* Sub KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200/60 text-xs">
        <div>
          <span className="text-slate-400 block font-semibold text-[10px] uppercase">Avg Client AUM</span>
          <span className="font-serif font-bold text-slate-800">₹{avgClientAum.toFixed(2)} Cr</span>
        </div>
        <div>
          <span className="text-slate-400 block font-semibold text-[10px] uppercase">Total Calls (MTD)</span>
          <span className="font-mono font-bold text-slate-800">{totalCallsLogged} Logged</span>
        </div>
        <div>
          <span className="text-slate-400 block font-semibold text-[10px] uppercase">Meetings (MTD)</span>
          <span className="font-mono font-bold text-slate-800">{completedMeetings} Completed</span>
        </div>
        <div>
          <span className="text-slate-400 block font-semibold text-[10px] uppercase">Task Completion Rate</span>
          <span className="font-mono font-bold text-slate-800">{taskCompletionRate.toFixed(0)}%</span>
        </div>
      </div>

      {/* Quick Action Hub */}
      <div className="bg-white p-5 rounded-xl border border-[#C5A059]/20 shadow-xs space-y-3.5 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-24 h-24 bg-[#C5A059]/5 rounded-bl-full pointer-events-none"></div>
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5 text-brand-gold" /> Quick Actions Experience
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <button 
            onClick={() => onTriggerQuickAction('call')}
            className="flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100 border border-slate-200/80 hover:border-slate-300 rounded-lg text-xs font-bold text-slate-800 transition shadow-3xs cursor-pointer group"
          >
            <span className="flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-slate-500 group-hover:text-brand-gold" /> Log/Create Call
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition" />
          </button>

          <button 
            onClick={() => onTriggerQuickAction('meeting')}
            className="flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100 border border-slate-200/80 hover:border-slate-300 rounded-lg text-xs font-bold text-slate-800 transition shadow-3xs cursor-pointer group"
          >
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-slate-500 group-hover:text-brand-gold" /> Create Meeting
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition" />
          </button>

          <button 
            onClick={() => onTriggerQuickAction('task')}
            className="flex items-center justify-between p-3.5 bg-slate-50 hover:bg-slate-100 border border-slate-200/80 hover:border-slate-300 rounded-lg text-xs font-bold text-slate-800 transition shadow-3xs cursor-pointer group"
          >
            <span className="flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-slate-500 group-hover:text-brand-gold" /> Create Task
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition" />
          </button>

          <button 
            onClick={() => onTriggerQuickAction('mom')}
            className="flex items-center justify-between p-3.5 bg-stone-900 hover:bg-stone-850 text-brand-gold border border-stone-850 rounded-lg text-xs font-bold transition shadow-3xs cursor-pointer group"
          >
            <span className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#C5A059]" /> Generate MOM
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition" />
          </button>
        </div>
      </div>

      {/* Main Widgets Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side (8 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Upcoming Schedule (Timeline) */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-slate-700" />
              Upcoming Servicing Engagements (Outlook Calendar Sync)
            </h3>

            <div className="relative border-l border-slate-200 pl-4 space-y-4 ml-1">
              {meetings.filter(m => m.status === 'Pending').map(meet => (
                <div key={meet.id} className="relative space-y-1 text-xs">
                  {/* Bullet */}
                  <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full border border-slate-900 bg-white flex items-center justify-center">
                    <span className="w-1 h-1 bg-slate-900 rounded-full"></span>
                  </div>
                  
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-bold text-slate-900 text-xs block">{meet.subject}</span>
                      <span className="text-[10px] font-semibold text-slate-500">Agenda: {meet.agenda}</span>
                    </div>
                    <span className="text-[10px] font-mono text-[#C5A059] font-bold bg-amber-50 border border-amber-100 px-1.5 py-0.5 rounded text-right">
                      {meet.date} @ {meet.startTime}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-slate-400">Client:</span>
                    <button 
                      onClick={() => handleOpenClient360(meet.clientId)}
                      className="text-[10px] font-semibold text-slate-800 hover:underline hover:text-brand-gold cursor-pointer"
                    >
                      {meet.clientName} ({meet.familyName})
                    </button>
                    <span className="text-[10px] text-slate-300">|</span>
                    <span className="text-[10px] font-mono text-slate-400 bg-slate-100 px-1 rounded">{meet.locationMode}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Relationship Mapping Card (Family Trees overview) */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
              <Users className="w-4 h-4 text-slate-700" />
              Direct Family Wealth Maps (ZOHO_CRM Entities)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {families.slice(0, 4).map(family => (
                <div key={family.id} className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="font-serif font-bold text-slate-900 text-sm">{family.name}</span>
                      <span className="text-[10px] text-slate-400 block font-mono">Head: {family.headName}</span>
                    </div>
                    <span className="font-mono font-bold text-[11px] text-slate-800 bg-[#C5A059]/15 border border-[#C5A059]/10 px-2 py-0.5 rounded">
                      ₹{family.combinedAum.toFixed(2)} Cr
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Registered Members ({family.members.length})</span>
                    <div className="flex flex-wrap gap-1.5">
                      {family.members.map(m => (
                        <span 
                          key={m.id} 
                          onClick={() => {
                            const found = clients.find(cl => cl.name === m.name);
                            if (found) handleOpenClient360(found.id);
                          }}
                          className="px-2 py-1 bg-white border border-slate-200 rounded text-[10px] font-medium text-slate-700 hover:border-brand-gold transition cursor-pointer"
                        >
                          {m.name} <span className="text-[9px] text-slate-400">({m.relation.split(' ')[0]})</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Side (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Outlook Contextual Email Summary Widget */}
          <div className="bg-slate-900 text-white p-5 rounded-xl border border-slate-800 shadow-lg space-y-4 relative overflow-hidden">
            <div className="absolute right-0 bottom-0 w-28 h-28 bg-[#C5A059]/5 rounded-tl-full pointer-events-none"></div>
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="text-sm font-serif font-semibold text-white flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#C5A059]" />
                Outlook Exchange Summary
              </h3>
              <span className="text-[10px] bg-emerald-500 text-slate-950 font-bold px-1.5 py-0.2 rounded font-mono animate-pulse">
                CONNECTED
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-850 p-3 rounded-lg border border-slate-800 flex flex-col justify-between">
                <span className="text-slate-400 font-bold text-[9px] uppercase tracking-wider block">Unread Inbox</span>
                <span className="text-2xl font-serif font-bold text-white mt-1">3</span>
                <span className="text-[9px] text-emerald-500 font-semibold block mt-1">● Actions required</span>
              </div>

              <div className="bg-slate-850 p-3 rounded-lg border border-slate-800 flex flex-col justify-between">
                <span className="text-slate-400 font-bold text-[9px] uppercase tracking-wider block">Pending Replies</span>
                <span className="text-2xl font-serif font-bold text-brand-gold mt-1">2</span>
                <span className="text-[9px] text-amber-500 font-semibold block mt-1">● From UHNI contacts</span>
              </div>

              <div className="bg-slate-850 p-3 rounded-lg border border-slate-800 flex flex-col justify-between">
                <span className="text-slate-400 font-bold text-[9px] uppercase tracking-wider block">Mails Sent Today</span>
                <span className="text-2xl font-serif font-bold text-slate-300 mt-1">8</span>
                <span className="text-[9px] text-indigo-400 font-semibold block mt-1">● SMTP exchange ok</span>
              </div>

              <div className="bg-slate-850 p-3 rounded-lg border border-slate-800 flex flex-col justify-between">
                <span className="text-slate-400 font-bold text-[9px] uppercase tracking-wider block">Follow-up Due</span>
                <span className="text-2xl font-serif font-bold text-rose-500 mt-1">1</span>
                <span className="text-[9px] text-rose-400 font-semibold block mt-1">● Overdue task alert</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onNavigate('client360')}
                className="w-full text-center py-2 bg-[#C5A059] hover:bg-[#b08e4d] text-slate-950 font-bold text-xs rounded-lg transition cursor-pointer flex items-center justify-center gap-1.5"
              >
                Go to Client 360 Email History <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* High Priority Actions */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-rose-500" />
              High-Priority Tasks
            </h3>

            <div className="space-y-3">
              {tasks.filter(t => t.priority === 'High' && t.status === 'Open').map(task => (
                <div key={task.id} className="p-3 bg-rose-50/50 border border-rose-100 rounded-lg space-y-2">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="font-mono font-bold text-rose-700 uppercase">DUE: {task.dueDate}</span>
                    <span className="px-1.5 py-0.2 bg-rose-100 text-rose-800 font-bold rounded text-[9px]">HIGH</span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-xs">{task.subject}</h4>
                  <p className="text-[10px] text-slate-500 leading-normal line-clamp-2">{task.description}</p>
                  
                  <div className="flex justify-between items-center pt-1 border-t border-rose-100/40">
                    <span className="text-[9px] text-slate-400">Client: {task.clientName}</span>
                    <button 
                      onClick={() => handleOpenClient360(task.clientId)}
                      className="text-[10px] text-brand-gold hover:underline font-bold cursor-pointer"
                    >
                      Action &times;
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Transaction Pipeline */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
                Wealth Transaction Pipeline
              </h3>
              <span className="text-[10px] font-mono font-bold text-emerald-600">₹{totalPipelineValue.toFixed(2)} Cr</span>
            </div>

            <div className="space-y-3">
              {pendingRequests.map(req => (
                <div key={req.id} className="p-2.5 bg-slate-50 border border-slate-200/60 rounded-lg text-xs space-y-1">
                  <div className="flex justify-between items-center text-[9px] font-mono">
                    <span className="font-bold text-slate-500">{req.id}</span>
                    <span className="text-emerald-700 font-bold bg-emerald-50 px-1 py-0.2 rounded uppercase">{req.type}</span>
                  </div>
                  <div className="font-semibold text-slate-800">{req.product}</div>
                  <div className="flex justify-between text-[10px] text-slate-500 pt-0.5">
                    <span>Client: {req.clientName}</span>
                    <span className="font-bold font-mono text-slate-900">₹{req.amount.toFixed(2)} Cr</span>
                  </div>
                  <div className="text-[9px] text-amber-600 font-semibold font-mono flex items-center gap-1 mt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                    Stage: {req.status}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Sync Status Panel (5 core indicators) */}
      <div className="bg-slate-900 text-slate-300 p-5 rounded-xl border border-slate-800 space-y-4 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-brand-gold animate-spin" />
            <h3 className="text-xs font-bold text-white uppercase tracking-widest font-sans">EXPERIENCE_LAYER REALTIME DATA_GATEWAY SYNC</h3>
          </div>
          <span className="text-[10px] text-slate-500 font-mono">LAST_PING: 2026-06-25 15:42:01 UTC</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Zoho */}
          <div className="bg-slate-950 p-3 rounded border border-slate-800 space-y-1.5">
            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block">ZOHO_CRM Client Sync</span>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-white">Active Stream</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            </div>
          </div>

          {/* Wealth Spectrum */}
          <div className="bg-slate-950 p-3 rounded border border-slate-800 space-y-1.5">
            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block">Wealth Spectrum Ledger</span>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-white">MV Sync OK</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            </div>
          </div>

          {/* Outlook */}
          <div className="bg-slate-950 p-3 rounded border border-slate-800 space-y-1.5">
            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block">Outlook Calendar Threads</span>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-white">OAuth Connected</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            </div>
          </div>

          {/* WhatsApp / Gupshup */}
          <div className="bg-slate-950 p-3 rounded border border-slate-800 space-y-1.5">
            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block">Gupshup Deliverability</span>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-white">Webhook Active</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            </div>
          </div>

          {/* PostgreSQL */}
          <div className="bg-slate-950 p-3 rounded border border-slate-800 space-y-1.5">
            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block">Postgres Reporting DB</span>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-white">Synced 1m ago</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

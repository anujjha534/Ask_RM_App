/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Network, Users, Shield, ArrowRight, UserPlus, FileText, 
  ChevronDown, CheckCircle, Clock, Database, Layers,
  PhoneCall, Calendar, CheckSquare, Briefcase, Eye, UserCheck 
} from 'lucide-react';
import { Client, Family, CallRecord, MeetingRecord, TaskRecord } from '../types';

interface Family360Props {
  families: Family[];
  clients: Client[];
  calls: CallRecord[];
  meetings: MeetingRecord[];
  tasks: TaskRecord[];
  selectedFamilyId: string;
  onSelectFamily: (id: string) => void;
  onSelectClient: (id: string) => void;
  onNavigate: (screen: string) => void;
  onTriggerQuickAction: (actionType: 'call' | 'meeting' | 'task', clientId: string) => void;
}

export default function Family360({
  families,
  clients,
  calls,
  meetings,
  tasks,
  selectedFamilyId,
  onSelectFamily,
  onSelectClient,
  onNavigate,
  onTriggerQuickAction
}: Family360Props) {
  
  const currentFamily = families.find(f => f.id === selectedFamilyId) || families[0];

  // Activities related to members of this family
  const familyClientIds = currentFamily.members.map(m => m.id);
  const familyCalls = calls.filter(c => familyClientIds.includes(c.clientId) || c.familyName === currentFamily.name);
  const familyMeetings = meetings.filter(m => familyClientIds.includes(m.clientId) || m.familyName === currentFamily.name);
  const familyTasks = tasks.filter(t => familyClientIds.includes(t.clientId) || t.familyName === currentFamily.name);

  // Switch Active Family Group
  const handleFamilyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onSelectFamily(e.target.value);
    
    // Auto-select the head of family as the active client
    const selected = families.find(f => f.id === e.target.value);
    if (selected) {
      const headOfFamilyClient = clients.find(c => c.name === selected.headName);
      if (headOfFamilyClient) {
        onSelectClient(headOfFamilyClient.id);
      }
    }
  };

  const navigateToClientProfile = (clientId: string) => {
    const exists = clients.find(c => c.id === clientId);
    if (exists) {
      onSelectClient(clientId);
      onNavigate('client360');
    }
  };

  const handleAddFamilyMember = () => {
    alert(`This action opens the Client onboarding or CRM modification form inside Zoho CRM backend portal. Lineage mapping will update immediately in the next 15-minute sync cycle.`);
  };

  return (
    <div className="space-y-6" id="family-360-workspace">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif text-slate-900 font-semibold tracking-tight">Family 360 Workspace</h1>
          <p className="text-slate-500 text-xs mt-0.5">
            Consolidated family wealth, lineage tree structures, and unified interaction logs.
          </p>
        </div>

        {/* Dropdown to change active family */}
        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-500 font-semibold font-mono whitespace-nowrap">FAMILY GROUP:</label>
          <div className="relative">
            <select
              value={currentFamily.id}
              onChange={handleFamilyChange}
              className="px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-bold text-slate-800 focus:outline-none focus:ring-1 focus:ring-brand-gold shadow-xs pr-8 appearance-none cursor-pointer transition-all"
            >
              {families.map(f => (
                <option key={f.id} value={f.id}>{f.name}</option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-2.5 top-2.5 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Grid: Lineage tree & list | Distribution & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: 5 cols: Tree Visualizer */}
        <div className="lg:col-span-5 space-y-6">
          {/* Family Tree Visualizer Card */}
          <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                <Network className="w-4 h-4 text-[#C5A059]" />
                Lineage Tree Mapping
              </h3>
              <span className="text-[9px] bg-slate-100 text-slate-500 font-mono px-2 py-0.5 rounded font-bold uppercase">
                Interactive Map
              </span>
            </div>

            {/* Tree Chart visualization */}
            <div className="relative bg-slate-50/50 p-6 rounded-xl border border-slate-100 min-h-[300px] flex flex-col justify-between overflow-hidden">
              <div className="absolute right-0 top-0 text-[100px] font-bold text-slate-100/40 font-serif leading-none select-none pointer-events-none pr-4 pt-2">
                ASK
              </div>

              {/* Family Head Node */}
              <div className="flex justify-center relative z-10">
                <div className="bg-slate-950 text-white px-5 py-3.5 rounded-xl text-center border border-slate-800 shadow-md w-60 group relative hover:border-brand-gold/70 transition-colors">
                  <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-brand-gold text-slate-950 font-mono font-extrabold text-[8px] uppercase px-2 py-0.5 rounded tracking-widest">
                    Head of Family
                  </div>
                  <div className="font-serif font-semibold text-sm">{currentFamily.headName}</div>
                  <div className="text-[10px] text-brand-gold font-mono font-semibold mt-1">
                    Combined Portfolio Director
                  </div>
                  <button 
                    onClick={() => {
                      const clientObj = clients.find(c => c.name === currentFamily.headName);
                      if (clientObj) navigateToClientProfile(clientObj.id);
                    }}
                    className="mt-2 text-[9px] text-slate-300 hover:text-white font-medium underline flex items-center justify-center mx-auto gap-0.5 cursor-pointer"
                  >
                    View CRM 360 <ArrowRight className="w-2.5 h-2.5" />
                  </button>
                </div>
              </div>

              {/* Branch lines */}
              <div className="flex justify-center items-center h-12 relative z-0">
                {/* Horizontal connection rule */}
                <div className="absolute h-0.5 bg-slate-300 w-1/2"></div>
                {/* Vertical dropdown from head */}
                <div className="absolute w-0.5 bg-slate-300 h-12"></div>
              </div>

              {/* Family Members Nodes Row */}
              <div className="flex justify-around gap-4 relative z-10">
                {currentFamily.members.map((member) => (
                  <div 
                    key={member.id} 
                    className={`p-3 rounded-xl border bg-white shadow-sm w-44 text-center transition-all hover:scale-105 ${
                      member.name === currentFamily.headName 
                        ? 'border-brand-gold bg-brand-gold/5' 
                        : 'border-slate-200 hover:border-brand-gold/70'
                    }`}
                  >
                    <div className="text-[9px] font-bold font-mono text-slate-400 uppercase tracking-wide">
                      {member.relation}
                    </div>
                    <div className="font-semibold text-slate-800 text-xs mt-1 line-clamp-1">
                      {member.name}
                    </div>
                    <div className="text-[10px] font-mono text-slate-600 font-semibold mt-0.5">
                      ₹{member.aum.toFixed(2)} Cr AUM
                    </div>
                    
                    <button 
                      onClick={() => {
                        const cl = clients.find(c => c.name === member.name);
                        if (cl) {
                          navigateToClientProfile(cl.id);
                        } else {
                          alert('This family member profile resides strictly in the Zoho CRM backend client database.');
                        }
                      }}
                      className="mt-2 text-[9px] text-brand-gold hover:text-brand-gold/80 font-bold underline block mx-auto cursor-pointer"
                    >
                      Inspect Profile
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Source Tag */}
            <div className="text-[10px] text-slate-400 font-mono text-center flex items-center justify-center gap-1">
              <Database className="w-3 h-3" /> Lineage metadata synchronized with Zoho CRM mappings
            </div>
          </div>

          {/* Members Contribution breakdown Directory */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-1">
              <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                <Users className="w-4 h-4 text-slate-700" />
                Lineage Directory Contribution Breakdown
              </h3>
              <button 
                onClick={handleAddFamilyMember}
                className="text-[10px] font-bold text-brand-gold hover:underline flex items-center gap-0.5 cursor-pointer"
              >
                <UserPlus className="w-3.5 h-3.5" /> Add Member
              </button>
            </div>
            
            <div className="space-y-3">
              {currentFamily.members.map((member) => (
                <div key={member.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200/60 flex items-center justify-between text-xs hover:border-brand-gold/40 transition">
                  <div className="space-y-1">
                    <div className="font-bold text-slate-800 flex items-center gap-2">
                      {member.name}
                      <span className="text-[9px] bg-slate-200 text-slate-600 px-1.5 py-0.2 rounded font-mono font-medium">
                        {member.relation}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-500 font-mono">
                      PAN: {member.pan} | Email: {member.email}
                    </div>
                    <div className="text-[10px] text-slate-400 font-medium">
                      Role: {member.role}
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="font-mono font-bold text-slate-900">₹{member.aum.toFixed(2)} Cr</div>
                    <span className="text-[9px] text-slate-400">Contribution</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: 7 cols: Wealth Distribution & Unified Activity Stream */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Wealth Allocation View */}
          <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#C5A059]" />
                Unified Portfolio Allocation
              </h3>
              <span className="text-[10px] font-mono text-slate-400 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded">
                LEDGER SYNC: WEALTH_SPECTRUM
              </span>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Consolidated AUM</span>
                <div className="text-lg font-serif font-bold text-slate-900 mt-1">₹{currentFamily.combinedAum.toFixed(2)} Cr</div>
                <span className="text-[9px] text-emerald-600 font-mono mt-0.5 block font-semibold">Active Wealth Map</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Family Risk Level</span>
                <div className="text-lg font-serif font-bold text-slate-900 mt-1">Balanced-Growth</div>
                <span className="text-[9px] text-slate-400 font-mono mt-0.5 block">Risk Profile Summary</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Primary Head</span>
                <div className="text-lg font-serif font-semibold text-slate-900 mt-1 truncate">{currentFamily.headName.split(' ')[0]}</div>
                <span className="text-[9px] text-brand-gold font-mono mt-0.5 block font-bold">Contact Person</span>
              </div>
            </div>

            {/* Allocation progress bar */}
            <div className="space-y-4 pt-2">
              <span className="text-xs font-semibold text-slate-700 block">Unified Asset Exposure</span>
              
              <div className="flex h-5 rounded-lg overflow-hidden border border-slate-200 font-mono text-[9px] font-bold text-white text-center">
                {currentFamily.holdingsDistribution.map((dist, idx) => {
                  const colors = ['bg-slate-900', 'bg-slate-700', 'bg-slate-500', 'bg-brand-gold', 'bg-brand-gold/70'];
                  return (
                    <div 
                      key={dist.name} 
                      className={`${colors[idx % colors.length]} flex items-center justify-center truncate px-1`}
                      style={{ width: `${dist.value}%` }}
                      title={`${dist.name}: ${dist.value}%`}
                    >
                      {dist.value > 8 && `${dist.value}%`}
                    </div>
                  );
                })}
              </div>

              {/* Progress legend */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                {currentFamily.holdingsDistribution.map((dist, idx) => {
                  const bgColors = ['bg-slate-900', 'bg-slate-700', 'bg-slate-500', 'bg-brand-gold', 'bg-brand-gold/70'];
                  return (
                    <div key={dist.name} className="flex items-start gap-1.5">
                      <span className={`w-3 h-3 rounded shrink-0 mt-0.5 ${bgColors[idx % bgColors.length]}`}></span>
                      <div>
                        <span className="text-[10px] text-slate-500 block truncate">{dist.name}</span>
                        <span className="font-semibold text-slate-800 font-mono">{dist.value}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Core Portfolio Holdings List */}
            <div className="space-y-3 pt-3 border-t border-slate-100 text-xs">
              <span className="text-xs font-semibold text-slate-700 block">Active Mandates & Schemes</span>
              <div className="flex flex-wrap gap-1.5">
                {currentFamily.activeInvestments.map(inv => (
                  <span key={inv} className="bg-slate-50 border border-slate-200 text-slate-700 font-medium px-2.5 py-1 rounded">
                    {inv}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Controls Menu */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Family Hub Activity Actions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button 
                onClick={() => {
                  const hObj = clients.find(c => c.name === currentFamily.headName);
                  if (hObj) onTriggerQuickAction('call', hObj.id);
                }}
                className="flex items-center justify-center gap-2 p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-xs font-bold text-slate-800 transition"
              >
                <PhoneCall className="w-4 h-4 text-slate-500" /> Create Family Call
              </button>

              <button 
                onClick={() => {
                  const hObj = clients.find(c => c.name === currentFamily.headName);
                  if (hObj) onTriggerQuickAction('meeting', hObj.id);
                }}
                className="flex items-center justify-center gap-2 p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-xs font-bold text-slate-800 transition"
              >
                <Calendar className="w-4 h-4 text-slate-500" /> Create Family Meeting
              </button>

              <button 
                onClick={() => {
                  const hObj = clients.find(c => c.name === currentFamily.headName);
                  if (hObj) onTriggerQuickAction('task', hObj.id);
                }}
                className="flex items-center justify-center gap-2 p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-xs font-bold text-slate-800 transition"
              >
                <CheckSquare className="w-4 h-4 text-slate-500" /> Create Family Task
              </button>
            </div>
          </div>

          {/* Unified Family Interaction Stream */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
              <Database className="w-4 h-4 text-slate-700" />
              Unified Family Interaction Stream (Outlook & WhatsApp Logs)
            </h3>

            <div className="relative border-l-2 border-slate-200 pl-4 space-y-4 ml-2">
              {familyMeetings.length === 0 && familyCalls.length === 0 ? (
                <div className="text-slate-400 text-xs py-2 pl-2">No active engagement timeline registered in Zoho CRM databases.</div>
              ) : (
                [...familyMeetings.map(m => ({ ...m, category: 'Meeting' })), ...familyCalls.map(c => ({ ...c, category: 'Call' }))]
                  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                  .map((act, idx) => (
                    <div key={idx} className="relative space-y-1.5">
                      <div className="absolute -left-[23px] top-1.5 w-2.5 h-2.5 rounded-full bg-slate-900 border border-white"></div>
                      
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2 font-bold text-slate-800">
                          {act.subject}
                          <span className="text-[10px] bg-slate-100 px-1 py-0.2 rounded font-normal font-mono">{act.category}</span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono">{act.date}</span>
                      </div>

                      <p className="text-xs text-slate-600">{act.notes || act.outcome}</p>
                      <div className="text-[10px] text-slate-400 italic">
                        Outcome: <span className="text-slate-500 font-semibold">{act.outcome}</span>
                      </div>
                    </div>
                  ))
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

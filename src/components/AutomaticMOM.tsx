/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { FileText, Download, Mail, Check, Calendar, User, Save, ListPlus, Link2, PlusCircle, AlertCircle } from 'lucide-react';
import { MOMData, Client, Family } from '../types';

interface AutomaticMOMProps {
  initialMom?: MOMData | null;
  clients: Client[];
  families: Family[];
  onSaveMOM: (mom: MOMData) => void;
  onAddTask: (taskSubject: string, clientName: string, familyName: string, dueDate: string, desc: string) => void;
}

const DEFAULT_DEMO_MOM: MOMData = {
  id: 'MOM-1',
  meetingTitle: 'Portfolio Review Discussion',
  clientName: 'Rajiv Mehta',
  familyName: 'Mehta Family',
  meetingDate: '2026-06-12',
  meetingMode: 'In-person',
  attendees: 'Rajiv Mehta, Amit Sharma',
  discussionSummary: 'RM discussed current PMS performance, market outlook, and client interest in additional investment.',
  keyDecisions: 'Client requested a revised allocation proposal for ₹1 Cr additional investment.',
  actionItems: [
    'Share revised allocation proposal',
    'Share latest portfolio statement',
    'Schedule follow-up meeting'
  ],
  owner: 'Amit Sharma',
  dueDate: '2026-06-18',
  followUpRequired: true,
  linkedTask: 'Share revised allocation proposal',
  linkedClient: 'Rajiv Mehta',
  linkedFamily: 'Mehta Family'
};

export default function AutomaticMOM({
  initialMom,
  clients,
  families,
  onSaveMOM,
  onAddTask
}: AutomaticMOMProps) {
  const [mom, setMom] = useState<MOMData>({ ...DEFAULT_DEMO_MOM });
  const [newActionItem, setNewActionItem] = useState('');
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    if (initialMom) {
      setMom({ ...initialMom });
    } else {
      setMom({ ...DEFAULT_DEMO_MOM });
    }
  }, [initialMom]);

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 4000);
  };

  const handleFieldChange = (key: keyof MOMData, value: any) => {
    setMom(prev => ({ ...prev, [key]: value }));
  };

  const handleAddActionItem = () => {
    if (newActionItem.trim()) {
      setMom(prev => ({
        ...prev,
        actionItems: [...prev.actionItems, newActionItem.trim()]
      }));
      setNewActionItem('');
    }
  };

  const handleRemoveActionItem = (index: number) => {
    setMom(prev => ({
      ...prev,
      actionItems: prev.actionItems.filter((_, i) => i !== index)
    }));
  };

  const handleSave = () => {
    onSaveMOM(mom);
    showToast('Minutes of Meeting (MOM) saved & committed to CRM activity history successfully.');
  };

  const handleDownloadPDF = () => {
    showToast('MOM PDF compiled successfully. Download started.');
  };

  const handleEmailMOM = () => {
    showToast(`MOM transcript dispatched via Outlook to ${mom.clientName} and attendees.`);
  };

  const handleCreateFollowUpTask = () => {
    onAddTask(
      mom.linkedTask || `Follow-up: ${mom.meetingTitle}`,
      mom.linkedClient,
      mom.linkedFamily,
      mom.dueDate,
      `Action items from meeting on ${mom.meetingDate}. Key Decisions: ${mom.keyDecisions}`
    );
    showToast(`Companion Follow-up Task "${mom.linkedTask || 'Follow-up'}" created successfully.`);
  };

  return (
    <div className="space-y-6" id="automatic-mom-container">
      {notification && (
        <div className="fixed top-4 right-4 bg-slate-900 text-brand-gold border border-brand-gold/30 px-4 py-3 rounded-xl shadow-2xl z-50 flex items-center gap-2 text-xs font-semibold animate-bounce">
          <Check className="w-4 h-4 text-emerald-500" />
          <span>{notification}</span>
        </div>
      )}

      {/* Title */}
      <div>
        <h1 className="text-2xl font-serif text-slate-900 font-semibold tracking-tight">Automatic MOM Generation</h1>
        <p className="text-slate-500 text-xs mt-0.5">
          Review, edit, and dispatch meeting minutes compiled automatically fromcompleted client engagements.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: 8 Cols - Highly polished Letterhead Document editor */}
        <div className="lg:col-span-8 bg-stone-50 p-8 rounded-xl border border-stone-300 shadow-lg font-serif text-slate-900 space-y-6 relative overflow-hidden">
          {/* Luxury gold accent border */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-slate-900 via-[#C5A059] to-slate-900"></div>

          {/* Letterhead Header */}
          <div className="flex justify-between items-start border-b border-stone-200 pb-5">
            <div>
              <h2 className="text-lg font-bold uppercase tracking-wider text-slate-900">ASK Wealth Management</h2>
              <p className="text-[10px] font-mono text-slate-500 uppercase tracking-tight mt-1">
                Client Relationship Group • Minutes of Meeting
              </p>
            </div>
            <div className="text-right text-[10px] font-mono text-slate-400">
              <div>Ref: MOM-{mom.id || 'TEMP'}</div>
              <div>Status: Draft Review</div>
            </div>
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Meeting Title</label>
              <input 
                type="text" 
                value={mom.meetingTitle} 
                onChange={(e) => handleFieldChange('meetingTitle', e.target.value)}
                className="w-full bg-white border border-stone-300 rounded px-2 py-1.5 focus:ring-1 focus:ring-brand-gold focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Meeting Date</label>
              <input 
                type="date" 
                value={mom.meetingDate} 
                onChange={(e) => handleFieldChange('meetingDate', e.target.value)}
                className="w-full bg-white border border-stone-300 rounded px-2 py-1.5 focus:ring-1 focus:ring-brand-gold focus:outline-none font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Client Name</label>
              <select 
                value={mom.clientName} 
                onChange={(e) => {
                  const client = clients.find(c => c.name === e.target.value);
                  setMom(prev => ({
                    ...prev,
                    clientName: e.target.value,
                    linkedClient: e.target.value,
                    familyName: client ? client.familyName : prev.familyName,
                    linkedFamily: client ? client.familyName : prev.familyName
                  }));
                }}
                className="w-full bg-white border border-stone-300 rounded px-2 py-1.5 focus:ring-1 focus:ring-brand-gold focus:outline-none"
              >
                {clients.map(c => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Meeting Mode</label>
              <input 
                type="text" 
                value={mom.meetingMode} 
                onChange={(e) => handleFieldChange('meetingMode', e.target.value)}
                className="w-full bg-white border border-stone-300 rounded px-2 py-1.5 focus:ring-1 focus:ring-brand-gold focus:outline-none"
              />
            </div>

            <div className="space-y-1 md:col-span-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Attendees</label>
              <input 
                type="text" 
                value={mom.attendees} 
                onChange={(e) => handleFieldChange('attendees', e.target.value)}
                className="w-full bg-white border border-stone-300 rounded px-2 py-1.5 focus:ring-1 focus:ring-brand-gold focus:outline-none"
              />
            </div>
          </div>

          {/* Narrative sections */}
          <div className="space-y-4 pt-4 border-t border-stone-200">
            <div className="space-y-1 text-xs">
              <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block font-sans">1. Discussion Summary</label>
              <textarea 
                rows={3}
                value={mom.discussionSummary} 
                onChange={(e) => handleFieldChange('discussionSummary', e.target.value)}
                className="w-full bg-white border border-stone-300 rounded p-2.5 font-serif focus:ring-1 focus:ring-brand-gold focus:outline-none text-slate-800"
              />
            </div>

            <div className="space-y-1 text-xs">
              <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block font-sans">2. Key Decisions</label>
              <textarea 
                rows={2}
                value={mom.keyDecisions} 
                onChange={(e) => handleFieldChange('keyDecisions', e.target.value)}
                className="w-full bg-white border border-stone-300 rounded p-2.5 font-serif focus:ring-1 focus:ring-brand-gold focus:outline-none text-slate-800"
              />
            </div>
          </div>

          {/* Action Deliverables */}
          <div className="space-y-3 pt-4 border-t border-stone-200 font-sans">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">3. Action Items</label>
              <div className="flex gap-1.5">
                <input 
                  type="text" 
                  placeholder="Add item..."
                  value={newActionItem}
                  onChange={(e) => setNewActionItem(e.target.value)}
                  className="px-2 py-1 border border-stone-300 rounded text-xs w-44 bg-white"
                />
                <button 
                  onClick={handleAddActionItem}
                  className="bg-slate-900 text-[#C5A059] px-2.5 py-1 rounded text-xs font-bold hover:bg-slate-800 flex items-center gap-1 cursor-pointer"
                >
                  <ListPlus className="w-3.5 h-3.5" /> Add
                </button>
              </div>
            </div>

            <ul className="space-y-2 text-xs">
              {mom.actionItems.map((item, idx) => (
                <li key={idx} className="flex justify-between items-center p-2 bg-stone-100 rounded border border-stone-200">
                  <span className="font-serif italic text-slate-800">{item}</span>
                  <button 
                    onClick={() => handleRemoveActionItem(idx)}
                    className="text-rose-600 hover:text-rose-800 font-bold px-1.5 cursor-pointer"
                  >
                    &times;
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Ownership & Tasks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-stone-200 text-xs font-sans">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Action Owner</label>
              <input 
                type="text" 
                value={mom.owner} 
                onChange={(e) => handleFieldChange('owner', e.target.value)}
                className="w-full bg-white border border-stone-300 rounded px-2 py-1.5 focus:ring-1 focus:ring-brand-gold focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Action Due Date</label>
              <input 
                type="date" 
                value={mom.dueDate} 
                onChange={(e) => handleFieldChange('dueDate', e.target.value)}
                className="w-full bg-white border border-stone-300 rounded px-2 py-1.5 focus:ring-1 focus:ring-brand-gold focus:outline-none font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Linked Task Subject</label>
              <input 
                type="text" 
                value={mom.linkedTask} 
                onChange={(e) => handleFieldChange('linkedTask', e.target.value)}
                className="w-full bg-white border border-stone-300 rounded px-2 py-1.5 focus:ring-1 focus:ring-brand-gold focus:outline-none"
              />
            </div>

            <div className="space-y-1 flex items-center justify-between pt-5">
              <span className="text-[11px] font-bold text-slate-600">Follow-up Required?</span>
              <input 
                type="checkbox" 
                checked={mom.followUpRequired} 
                onChange={(e) => handleFieldChange('followUpRequired', e.target.checked)}
                className="w-4 h-4 rounded border-stone-300 focus:ring-brand-gold text-brand-gold"
              />
            </div>
          </div>

          <div className="pt-6 text-center text-[10px] text-stone-400 font-mono italic">
            This document registers as an activity summary inside the client's relationship mapping on Zoho CRM.
          </div>
        </div>

        {/* Right Side: 4 Cols - Quick Action Dashboard Panel */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
              <Link2 className="w-4 h-4 text-brand-gold" />
              MOM Action Controls
            </h3>
            <p className="text-xs text-slate-500">
              Execute following integrations to save the Minutes of Meeting, dispatch via Outlook, or register companion follow-up task.
            </p>

            <div className="space-y-3 pt-2">
              {/* Save */}
              <button 
                onClick={handleSave}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-slate-900 hover:bg-slate-800 text-[#C5A059] font-bold rounded-lg text-xs shadow transition cursor-pointer"
              >
                <Save className="w-4 h-4" /> Save MOM & Close
              </button>

              {/* Download PDF */}
              <button 
                onClick={handleDownloadPDF}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold rounded-lg text-xs shadow-xs transition cursor-pointer"
              >
                <Download className="w-4 h-4 text-rose-600" /> Download PDF Transcript
              </button>

              {/* Email MOM */}
              <button 
                onClick={handleEmailMOM}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold rounded-lg text-xs shadow-xs transition cursor-pointer"
              >
                <Mail className="w-4 h-4 text-sky-600" /> Email MOM (Outlook Client)
              </button>

              {/* Create Follow-up Task */}
              <button 
                onClick={handleCreateFollowUpTask}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-brand-gold/10 hover:bg-brand-gold/15 text-brand-gold border border-brand-gold/20 font-semibold rounded-lg text-xs shadow-xs transition cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" /> Create Follow-up Task
              </button>
            </div>
          </div>

          <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 space-y-3">
            <h4 className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 text-brand-gold" /> System Note
            </h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Upon saving, this MOM document is recorded into the client's history. The companion task will appear in the <strong>Tasks tab</strong> of your Activities panel immediately.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

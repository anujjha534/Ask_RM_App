/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Mail, Send, Search, Trash2, Edit, CheckSquare, 
  Database, RefreshCw, Paperclip, ChevronRight, Star,
  User, CheckCircle, Info, FileText, ArrowRight, CornerUpLeft, Filter
} from 'lucide-react';
import { Client } from '../types';

interface EmailThread {
  id: string;
  sender: string;
  senderEmail: string;
  subject: string;
  preview: string;
  date: string;
  read: boolean;
  starred: boolean;
  body: string;
  linkedClient: string;
  crmSynced: boolean;
}

const INITIAL_EMAILS: EmailThread[] = [
  {
    id: 'EM-101',
    sender: 'Rajiv Mehta',
    senderEmail: 'rajiv.mehta@mehtagroup.com',
    subject: 'RE: ASK IEP PMS Dividend Payout Structure',
    preview: 'Thank you for the detailed breakdown, Amit. We would like to understand if the upcoming allocation can be routed...',
    date: 'Today, 10:15 AM',
    read: false,
    starred: true,
    body: 'Hi Amit,\n\nThank you for the detailed breakdown on the ASK Growth Strategy. We would like to understand if the upcoming dividend allocation can be directly routed into our newly set up family trust account instead of the personal bank ledger.\n\nPlease check with your operations team and confirm if a separate trust board resolution is required.\n\nWarm regards,\nRajiv Mehta\nChairman, Mehta Group',
    linkedClient: 'Rajiv Mehta',
    crmSynced: true
  },
  {
    id: 'EM-102',
    sender: 'Pooja Singhania',
    senderEmail: 'pooja@singhania.io',
    subject: 'AIF Onboarding Document checklist',
    preview: 'I have signed the KYC mandate form. Please find the attached PAN card copy and bank statements from HDFC...',
    date: 'Yesterday, 4:30 PM',
    read: true,
    starred: false,
    body: 'Dear Amit,\n\nI have signed the KYC mandate form for the ASK Golden Decade AIF. Please find attached the scans of our PAN cards and the last 6 months certified bank statements from HDFC Bank as requested by compliance.\n\nLet me know if we can initiate the initial capital draw-down of ₹15 Crores this week.\n\nBest regards,\nPooja Singhania',
    linkedClient: 'Pooja Singhania',
    crmSynced: false
  },
  {
    id: 'EM-103',
    sender: 'Aditya Birla PCG Support',
    senderEmail: 'support@birlapcg.com',
    subject: 'Advisory Mandate Draft feedback',
    preview: 'Our legal desk has reviewed the customized advisory clause. We recommend modifying Section 4 to include...',
    date: '23 Jun 2026',
    read: true,
    starred: true,
    body: 'Dear Amit,\n\nOur legal desk has reviewed the customized PCG advisory mandate draft for ASK IEP. We recommend modifying Section 4 to include standard arbitration clauses conforming to SEBI Portfolio Manager Regulations, 2020.\n\nPlease update and share the revised draft.\n\nSincerely,\nKaran Johar\nDirector of Operations, Birla PCG Unit',
    linkedClient: 'Vikram Malhotra', // matches family mapping
    crmSynced: true
  }
];

const TEMPLATES = [
  {
    title: 'AIF / PMS Portfolio Performance Follow-up',
    subject: 'ASK Wealth Advisory: Portfolio Performance Review & Allocation Insights',
    body: 'Dear [Client Name],\n\nI hope this email finds you well.\n\nFollowing our discussion, I am sharing the updated portfolio performance sheet for your active PMS / AIF strategies. Over the past financial quarter, the ASK Growth Portfolio has registered an annualized outperformance of 4.2% against the Nifty 50 TRI benchmark.\n\nWe recommend rebalancing ₹[Amount] Crores from Fixed Income cash reserves into the ASK Golden Decade AIF to lock in tactical compounding yield.\n\nLet me know when we can hop on a quick call to proceed.\n\nBest regards,\nAmit Sharma\nRelationship Director, ASK Wealth Advisory'
  },
  {
    title: 'Meeting Minutes & MOM CRM Synchronizer',
    subject: 'Minutes of Meeting (MOM): ASK Wealth Strategy Review',
    body: 'Dear [Client Name],\n\nThank you for taking the time to meet with us today. Below is the summary of key action items and decisions logged:\n\n1. Asset Allocation: Approved relocation of liquid reserves into AIF PMS models.\n2. Operations: RM to initiate KYC validation files for trust bank accounts.\n3. Next Review: Scheduled for July 15, 2026.\n\nThese details have been synchronized with your Zoho CRM relationship card.\n\nWarm regards,\nAmit Sharma\nRelationship Director, ASK Wealth Advisory'
  }
];

export default function Emails() {
  const [emails, setEmails] = useState<EmailThread[]>(INITIAL_EMAILS);
  const [selectedEmail, setSelectedEmail] = useState<EmailThread | null>(INITIAL_EMAILS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Compose modal state
  const [showCompose, setShowCompose] = useState(false);
  const [composeTo, setComposeTo] = useState('');
  const [composeSubject, setComposeSubject] = useState('');
  const [composeBody, setComposeBody] = useState('');

  // Sync animation state
  const [syncingId, setSyncingId] = useState<string | null>(null);

  const filteredEmails = emails.filter(em => {
    return em.sender.toLowerCase().includes(searchQuery.toLowerCase()) || 
           em.subject.toLowerCase().includes(searchQuery.toLowerCase()) || 
           em.body.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const handleSyncToCRM = (id: string) => {
    setSyncingId(id);
    setTimeout(() => {
      setEmails(emails.map(em => em.id === id ? { ...em, crmSynced: true } : em));
      if (selectedEmail?.id === id) {
        setSelectedEmail({ ...selectedEmail, crmSynced: true });
      }
      setSyncingId(null);
    }, 1200);
  };

  const handleSendCompose = (e: React.FormEvent) => {
    e.preventDefault();
    if (!composeTo || !composeSubject) return;

    const newEm: EmailThread = {
      id: `EM-${100 + emails.length + 1}`,
      sender: 'Amit Sharma (You)',
      senderEmail: 'amit.sharma@askwealth.com',
      subject: composeSubject,
      preview: composeBody.slice(0, 100) + '...',
      date: 'Just Now',
      read: true,
      starred: false,
      body: composeBody,
      linkedClient: composeTo,
      crmSynced: false
    };

    setEmails([newEm, ...emails]);
    setSelectedEmail(newEm);
    setShowCompose(false);

    // Reset compose
    setComposeTo('');
    setComposeSubject('');
    setComposeBody('');
  };

  const handleApplyTemplate = (tpl: typeof TEMPLATES[0]) => {
    setComposeSubject(tpl.subject);
    setComposeBody(tpl.body);
  };

  return (
    <div className="space-y-6" id="emails-module-workspace">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif text-slate-900 font-bold tracking-tight">Interactive Email Communication</h1>
          <p className="text-slate-500 text-xs mt-0.5">
            Read, draft, and synchronize relationship communications directly to Zoho CRM timeline records.
          </p>
        </div>
        <button 
          onClick={() => setShowCompose(true)}
          className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 text-brand-gold hover:bg-slate-800 text-xs font-bold rounded-lg shadow-sm transition cursor-pointer"
        >
          <Edit className="w-4 h-4" /> Compose New Email
        </button>
      </div>

      {/* Main Mail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Inbox List */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col h-[580px] shadow-3xs">
          
          {/* Search bar */}
          <div className="p-4 border-b border-slate-100 bg-slate-50/50">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
              <input 
                type="text"
                placeholder="Search inbox, senders, threads..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-slate-200 pl-9 pr-4 py-2 rounded-lg text-xs font-medium text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-[#C5A059]"
              />
            </div>
          </div>

          {/* List items */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {filteredEmails.map(em => (
              <div
                key={em.id}
                onClick={() => {
                  setSelectedEmail(em);
                  setEmails(emails.map(item => item.id === em.id ? { ...item, read: true } : item));
                }}
                className={`p-4 cursor-pointer transition flex items-start gap-3 relative ${
                  selectedEmail?.id === em.id ? 'bg-[#C5A059]/5 border-l-4 border-[#C5A059]' : 'hover:bg-slate-50/40'
                } ${!em.read ? 'font-semibold' : ''}`}
              >
                {!em.read && (
                  <span className="w-2 h-2 rounded-full bg-slate-900 absolute left-1 top-5"></span>
                )}
                
                <div className="space-y-1 min-w-0 flex-1 pl-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-slate-800 font-bold truncate">{em.sender}</span>
                    <span className="text-[9.5px] text-slate-400 font-medium font-mono shrink-0">{em.date}</span>
                  </div>
                  <h4 className="text-xs text-slate-900 font-serif truncate font-bold">{em.subject}</h4>
                  <p className="text-[10.5px] text-slate-400 truncate leading-relaxed">{em.preview}</p>
                  
                  <div className="flex items-center gap-1.5 pt-1.5">
                    {em.crmSynced ? (
                      <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold flex items-center gap-0.5">
                        <Database className="w-2.5 h-2.5" /> ZOHO_CRM_SYNCED
                      </span>
                    ) : (
                      <span className="bg-slate-50 text-slate-500 border border-slate-200 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold">
                        LOCAL_ONLY
                      </span>
                    )}
                  </div>
                </div>

                <Star className={`w-3.5 h-3.5 shrink-0 ${em.starred ? 'text-[#C5A059] fill-[#C5A059]' : 'text-slate-200'}`} />
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Mail detail Reader */}
        <div className="lg:col-span-7">
          {selectedEmail ? (
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-3xs h-[580px] flex flex-col justify-between">
              
              {/* Mail Header */}
              <div className="p-6 border-b border-slate-100 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h2 className="text-sm font-serif font-bold text-slate-900">{selectedEmail.subject}</h2>
                    <div className="flex items-center gap-1 text-[11px] text-slate-500">
                      <span className="font-bold text-slate-700">{selectedEmail.sender}</span>
                      <span>&lt;{selectedEmail.senderEmail}&gt;</span>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">{selectedEmail.date}</span>
                </div>

                {/* Integration status info bar */}
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200/50 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                    <User className="w-4 h-4 text-slate-400" />
                    <span>Linked CRM Client:</span>
                    <span className="font-bold text-slate-800">{selectedEmail.linkedClient || 'N/A'}</span>
                  </div>

                  <div className="shrink-0">
                    {selectedEmail.crmSynced ? (
                      <div className="flex items-center gap-1 text-emerald-700 font-bold font-mono text-[10px]">
                        <CheckCircle className="w-3.5 h-3.5" /> SYNCHRONIZED
                      </div>
                    ) : (
                      <button
                        onClick={() => handleSyncToCRM(selectedEmail.id)}
                        disabled={syncingId !== null}
                        className="flex items-center gap-1 text-[10px] bg-slate-900 text-brand-gold px-2.5 py-1 rounded font-bold hover:bg-slate-800 transition cursor-pointer"
                      >
                        {syncingId === selectedEmail.id ? (
                          <>
                            <RefreshCw className="w-3 h-3 animate-spin" /> Syncing...
                          </>
                        ) : (
                          <>
                            <Database className="w-3 h-3" /> Sync to Zoho CRM
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Mail Body Textarea */}
              <div className="flex-1 p-6 overflow-y-auto">
                <p className="text-xs text-slate-700 leading-relaxed font-sans whitespace-pre-wrap">
                  {selectedEmail.body}
                </p>
              </div>

              {/* Action reply footer */}
              <div className="p-4 border-t border-slate-100 bg-slate-50/75 flex items-center justify-between">
                <button 
                  onClick={() => setEmails(emails.filter(em => em.id !== selectedEmail.id))}
                  className="text-xs text-slate-400 hover:text-rose-600 transition cursor-pointer flex items-center gap-1 font-bold"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete Thread
                </button>

                <button 
                  onClick={() => {
                    setComposeTo(selectedEmail.senderEmail);
                    setComposeSubject(`RE: ${selectedEmail.subject}`);
                    setComposeBody(`\n\nOn ${selectedEmail.date}, ${selectedEmail.sender} wrote:\n> ` + selectedEmail.body.split('\n').join('\n> '));
                    setShowCompose(true);
                  }}
                  className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 text-brand-gold text-xs font-bold rounded-lg transition hover:bg-slate-800 cursor-pointer shadow-3xs"
                >
                  <CornerUpLeft className="w-3.5 h-3.5" /> Reply to Message
                </button>
              </div>

            </div>
          ) : (
            <div className="bg-slate-50 rounded-xl border border-dashed border-slate-200 p-12 text-center text-xs text-slate-400">
              Select an email thread from the inbox index.
            </div>
          )}
        </div>

      </div>

      {/* Compose Email Modal with built-in Wealth management Templates */}
      {showCompose && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-serif font-bold text-slate-900 text-sm">Compose Client Email</h3>
              <button 
                onClick={() => setShowCompose(false)}
                className="text-slate-400 hover:text-slate-600 text-lg cursor-pointer"
              >
                &times;
              </button>
            </div>

            {/* Quick Template Picker */}
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200/50 space-y-2">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Apply RM Quick Template</span>
              <div className="flex flex-wrap gap-2">
                {TEMPLATES.map((tpl, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleApplyTemplate(tpl)}
                    className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[10px] rounded font-bold transition flex items-center gap-1 cursor-pointer"
                  >
                    <FileText className="w-3 h-3 text-[#C5A059]" /> {tpl.title}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSendCompose} className="space-y-4 text-xs flex-1 flex flex-col">
              <div className="space-y-1">
                <label className="font-bold text-slate-500 block">Recipient Address (Client / Prospect Email) *</label>
                <input 
                  type="text" 
                  required
                  value={composeTo}
                  onChange={(e) => setComposeTo(e.target.value)}
                  placeholder="e.g. rajiv.mehta@mehtagroup.com" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-semibold text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-[#C5A059]"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-500 block">Subject Line *</label>
                <input 
                  type="text" 
                  required
                  value={composeSubject}
                  onChange={(e) => setComposeSubject(e.target.value)}
                  placeholder="Enter mail header context..." 
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-semibold text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-[#C5A059]"
                />
              </div>

              <div className="space-y-1 flex-1 flex flex-col">
                <label className="font-bold text-slate-500 block">Email Body Message</label>
                <textarea 
                  required
                  value={composeBody}
                  onChange={(e) => setComposeBody(e.target.value)}
                  placeholder="Draft your wealth advisory message here..." 
                  rows={8}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-semibold text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-[#C5A059] flex-1 font-sans resize-none"
                />
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 text-slate-400">
                  <Paperclip className="w-4 h-4 cursor-pointer hover:text-slate-600" />
                  <span className="text-[10px]">Attach portfolio spreadsheets or PDFs</span>
                </div>

                <div className="flex gap-2">
                  <button 
                    type="button" 
                    onClick={() => setShowCompose(false)}
                    className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold rounded-lg transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="px-5 py-2 bg-slate-900 text-brand-gold hover:bg-slate-800 font-bold rounded-lg transition cursor-pointer flex items-center gap-1"
                  >
                    <Send className="w-3.5 h-3.5" /> Send Email
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

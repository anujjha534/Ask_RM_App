/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  UserPlus, Search, Phone, Mail, Calendar, MapPin, 
  TrendingUp, Star, Filter, Briefcase, FileText, CheckCircle, 
  Trash2, Plus, RefreshCw, CheckSquare, ArrowUpRight, Check,
  PhoneCall, Send, CornerUpLeft, Paperclip, Database, ChevronRight, Clock, ArrowRight
} from 'lucide-react';
import { Client, ZohoDeskCase } from '../types';

interface Lead {
  id: string;
  name: string;
  familyUnit: string;
  source: string;
  targetAum: number; // in Crores
  stage: 'Prospecting' | 'Pitch Scheduled' | 'Proposal Submitted' | 'KYC/Onboarding' | 'Won';
  interestScore: number; // 1-5
  recommendedProduct: string;
  email: string;
  phone: string;
  city: string;
  notes: string;
}

interface LeadEmail {
  id: string;
  leadId: string;
  subject: string;
  from: string;
  to: string;
  body: string;
  date: string;
  status: 'Sent' | 'Received' | 'Draft';
  hasAttachment: boolean;
  attachmentName?: string;
}

const INITIAL_LEAD_EMAILS: LeadEmail[] = [
  {
    id: 'LEM-201',
    leadId: 'LD-401', // Gaurav Burman
    subject: 'ASK Golden Decade AIF - Draft Proposal review',
    from: 'Gaurav Burman <gaurav.b@burmanoffice.com>',
    to: 'Amit Sharma <amit.sharma@askwealth.com>',
    body: 'Hi Amit,\n\nI reviewed the draft proposal for the ₹45 Crore allocation. The performance metrics for the Golden Decade AIF look solid. However, can we get a secondary simulation showing a 15% allocation to debt and real estate private credit options as well?\n\nLet me know if we can schedule a zoom call on Friday afternoon.\n\nBest,\nGaurav',
    date: '2026-06-24 11:30 AM',
    status: 'Received',
    hasAttachment: true,
    attachmentName: 'AIF_Simulation_V1.pdf'
  },
  {
    id: 'LEM-202',
    leadId: 'LD-401', // Gaurav Burman
    subject: 'Re: ASK Golden Decade AIF - Draft Proposal review',
    from: 'Amit Sharma <amit.sharma@askwealth.com>',
    to: 'Gaurav Burman <gaurav.b@burmanoffice.com>',
    body: 'Dear Gaurav,\n\nThank you for your prompt response. I am already preparing the modified allocation simulation with the operations desk. I will include a detailed scenario analysis showing a 15% debt & private credit allocation.\n\nI have locked Friday, 3:00 PM for our Zoom discussion. See you then!\n\nBest regards,\nAmit',
    date: '2026-06-24 02:15 PM',
    status: 'Sent',
    hasAttachment: false
  },
  {
    id: 'LEM-203',
    leadId: 'LD-402', // Suhail Sameer
    subject: 'Onboarding Checklist - Sameer PCG',
    from: 'Suhail Sameer <suhail@sameercapital.in>',
    to: 'Amit Sharma <amit.sharma@askwealth.com>',
    body: 'Hi Amit, please send over the latest PMS disclosure document and onboarding checklist for the ₹12 Crore allocation. We are looking to finalize the trust deed setup by early next week.',
    date: '2026-06-23 09:45 AM',
    status: 'Received',
    hasAttachment: false
  },
  {
    id: 'LEM-204',
    leadId: 'LD-403', // Anjali Piramal
    subject: 'RE: Real Estate Opportunities Fund Presentation',
    from: 'Anjali Piramal <anjali.p@piramalholdings.com>',
    to: 'Amit Sharma <amit.sharma@askwealth.com>',
    body: 'Dear Amit,\n\nThank you for inviting me to the seminar. Please share the presentation deck of the ASK Real Estate Special Opps Fund so we can run it past our investment committee.\n\nThanks,\nAnjali',
    date: '2026-06-22 04:00 PM',
    status: 'Received',
    hasAttachment: true,
    attachmentName: 'Real_Estate_Opps_Fund_Presentation.pdf'
  },
  {
    id: 'LEM-205',
    leadId: 'LD-404', // Rohan Murty
    subject: 'KYC Document Set uploaded to Zoho',
    from: 'Amit Sharma <amit.sharma@askwealth.com>',
    to: 'Rohan Murty <rohan@murtyventures.co>',
    body: 'Dear Rohan,\n\nThis is to confirm that we have successfully uploaded your updated KYC file and signed advisory mandates to our compliance portal. We are awaiting the final confirmation from PAN verification desk.\n\nWarm regards,\nAmit',
    date: '2026-06-21 10:10 AM',
    status: 'Sent',
    hasAttachment: false
  }
];

const INITIAL_LEADS: Lead[] = [
  {
    id: 'LD-401',
    name: 'Gaurav Burman',
    familyUnit: 'Burman Family Office',
    source: 'Referral (Advisory Client)',
    targetAum: 45.0,
    stage: 'Proposal Submitted',
    interestScore: 5,
    recommendedProduct: 'ASK Golden Decade AIF',
    email: 'gaurav.b@burmanoffice.com',
    phone: '+91 98110 54321',
    city: 'New Delhi',
    notes: 'Keen on long-horizon equity opportunities. Already presented AIF structures.'
  },
  {
    id: 'LD-402',
    name: 'Suhail Sameer',
    familyUnit: 'Sameer PCG',
    source: 'Direct Inbound Website',
    targetAum: 12.0,
    stage: 'Pitch Scheduled',
    interestScore: 4,
    recommendedProduct: 'ASK IEP PMS Strategy',
    email: 'suhail@sameercapital.in',
    phone: '+91 99201 88776',
    city: 'Mumbai',
    notes: 'Ex-unicorn founder looking to parking liquidity into structured PMS.'
  },
  {
    id: 'LD-403',
    name: 'Anjali Piramal',
    familyUnit: 'Piramal Unit B',
    source: 'Wealth Seminar Invitee',
    targetAum: 28.0,
    stage: 'Prospecting',
    interestScore: 3,
    recommendedProduct: 'ASK Real Estate Special Opps Fund',
    email: 'anjali.p@piramalholdings.com',
    phone: '+91 98223 99001',
    city: 'Mumbai',
    notes: 'Interested in real estate private credit models.'
  },
  {
    id: 'LD-404',
    name: 'Rohan Murty',
    familyUnit: 'Murty Legacy Trust',
    source: 'RM Outreach',
    targetAum: 75.0,
    stage: 'KYC/Onboarding',
    interestScore: 5,
    recommendedProduct: 'Custom Multi-Family Mandate',
    email: 'rohan@murtyventures.co',
    phone: '+91 80234 11223',
    city: 'Bengaluru',
    notes: 'KYC documents under review by compliance team. Awaiting final Pan verification.'
  }
];

interface LeadsProps {
  deskCases: ZohoDeskCase[];
  onAddDeskCase: (newCase: ZohoDeskCase) => void;
}

export default function Leads({ deskCases, onAddDeskCase }: LeadsProps) {
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStage, setSelectedStage] = useState<string>('All');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(INITIAL_LEADS[0]);
  
  // Custom Lead Emails & Tab State
  const [leadEmails, setLeadEmails] = useState<LeadEmail[]>(INITIAL_LEAD_EMAILS);
  const [detailTab, setDetailTab] = useState<'profile' | 'emails' | 'cases'>('profile');
  
  // Compose Email Modal State
  const [showCompose, setShowCompose] = useState(false);
  const [composeSubject, setComposeSubject] = useState('');
  const [composeBody, setComposeBody] = useState('');

  // Zoho Desk Cases state
  const [showCaseModal, setShowCaseModal] = useState(false);
  const [caseForm, setCaseForm] = useState({
    subject: '',
    category: 'KYC Dispute' as any,
    priority: 'High' as 'High' | 'Medium' | 'Low',
    description: '',
    ticketChannel: 'RM Dispatch' as any
  });

  const handleCaseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead || !caseForm.subject.trim() || !caseForm.description.trim()) return;

    const newCaseId = `CASE-${950 + deskCases.length + 1}`;
    const newCase: ZohoDeskCase = {
      id: newCaseId,
      entityId: selectedLead.id,
      entityName: selectedLead.name,
      entityType: 'Prospect',
      subject: caseForm.subject,
      category: caseForm.category,
      priority: caseForm.priority,
      description: caseForm.description,
      status: 'Open',
      createdAt: new Date().toISOString().split('T')[0],
      ticketChannel: caseForm.ticketChannel
    };

    onAddDeskCase(newCase);
    setShowCaseModal(false);
    setCaseForm({
      subject: '',
      category: 'KYC Dispute',
      priority: 'High',
      description: '',
      ticketChannel: 'RM Dispatch'
    });
    showToast(`Zoho Desk Ticket ${newCaseId} successfully generated against prospect ${selectedLead.name}!`);
  };
  
  // Toast state
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const handleSendComposeEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead) return;

    const newEmail: LeadEmail = {
      id: `LEM-${Date.now().toString().slice(-4)}`,
      leadId: selectedLead.id,
      subject: composeSubject,
      from: 'Amit Sharma <amit.sharma@askwealth.com>',
      to: `${selectedLead.name} <${selectedLead.email}>`,
      body: composeBody,
      date: new Date().toISOString().replace('T', ' ').slice(0, 16),
      status: 'Sent',
      hasAttachment: false
    };

    setLeadEmails([newEmail, ...leadEmails]);
    setShowCompose(false);
    setComposeSubject('');
    setComposeBody('');
    showToast(`Email successfully sent to ${selectedLead.name}!`);
  };

  const handleCreateTaskFromEmail = (email: LeadEmail) => {
    showToast(`CRM Task created: "Follow-up on ${email.subject}" (High Priority)`, 'success');
  };

  const handleScheduleMeetingFromEmail = (email: LeadEmail) => {
    showToast(`Outlook Meeting scheduled: "Portfolio review with ${selectedLead?.name}"`, 'success');
  };

  const handleLogCallFromEmail = (email: LeadEmail) => {
    showToast(`Zoho CRM Call logged: "Discussed ${email.subject}"`, 'success');
  };
  
  // Create lead modal state
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newLeadName, setNewLeadName] = useState('');
  const [newLeadFamily, setNewLeadFamily] = useState('');
  const [newLeadTargetAum, setNewLeadTargetAum] = useState('10');
  const [newLeadProduct, setNewLeadProduct] = useState('ASK IEP PMS Strategy');
  const [newLeadEmail, setNewLeadEmail] = useState('');
  const [newLeadPhone, setNewLeadPhone] = useState('');
  const [newLeadNotes, setNewLeadNotes] = useState('');

  // Filtering logic
  const filteredLeads = leads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          lead.familyUnit.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          lead.recommendedProduct.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStage = selectedStage === 'All' || lead.stage === selectedStage;
    return matchesSearch && matchesStage;
  });

  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLeadName) return;

    const newL: Lead = {
      id: `LD-${400 + leads.length + 1}`,
      name: newLeadName,
      familyUnit: newLeadFamily || `${newLeadName} PCG`,
      source: 'Manual RM Addition',
      targetAum: parseFloat(newLeadTargetAum) || 10,
      stage: 'Prospecting',
      interestScore: 4,
      recommendedProduct: newLeadProduct,
      email: newLeadEmail || `${newLeadName.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
      phone: newLeadPhone || '+91 99999 88888',
      city: 'Mumbai',
      notes: newLeadNotes || 'Newly added prospect.'
    };

    setLeads([newL, ...leads]);
    setSelectedLead(newL);
    setShowCreateModal(false);
    
    // Reset forms
    setNewLeadName('');
    setNewLeadFamily('');
    setNewLeadTargetAum('10');
    setNewLeadEmail('');
    setNewLeadPhone('');
    setNewLeadNotes('');
  };

  const handleUpdateStage = (id: string, stage: Lead['stage']) => {
    setLeads(leads.map(l => l.id === id ? { ...l, stage } : l));
    if (selectedLead && selectedLead.id === id) {
      setSelectedLead({ ...selectedLead, stage });
    }
  };

  const handleDeleteLead = (id: string) => {
    const filtered = leads.filter(l => l.id !== id);
    setLeads(filtered);
    if (selectedLead && selectedLead.id === id) {
      setSelectedLead(filtered[0] || null);
    }
  };

  const getStageBadgeColor = (stage: Lead['stage']) => {
    switch (stage) {
      case 'Prospecting':
        return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Pitch Scheduled':
        return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'Proposal Submitted':
        return 'bg-purple-50 text-purple-700 border-purple-100';
      case 'KYC/Onboarding':
        return 'bg-indigo-50 text-indigo-700 border-indigo-100';
      case 'Won':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
    }
  };

  // Metrics calculation
  const pipelineMetrics = {
    totalTargetAum: leads.reduce((sum, l) => sum + l.targetAum, 0),
    countProspecting: leads.filter(l => l.stage === 'Prospecting').length,
    countWon: leads.filter(l => l.stage === 'Won').length,
    highInterestCount: leads.filter(l => l.interestScore >= 4).length
  };

  return (
    <div className="space-y-6" id="leads-prospects-module-root">
      
      {/* Header and KPI cards */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif text-slate-900 font-bold tracking-tight">Leads & Prospects Pipeline</h1>
          <p className="text-slate-500 text-xs mt-0.5">
            Track and nurture high-net-worth prospects, pitch schedules, and AIF/PMS onboarding funnels.
          </p>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 text-brand-gold hover:bg-slate-800 text-xs font-bold rounded-lg shadow-sm transition cursor-pointer"
        >
          <UserPlus className="w-4 h-4" /> Add New Prospect
        </button>
      </div>

      {/* KPI mini cockpit */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-3xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Pipeline Value</span>
          <div className="text-lg font-bold text-slate-900 font-mono mt-1">₹{pipelineMetrics.totalTargetAum.toFixed(1)} Cr</div>
          <p className="text-[9px] text-slate-400 mt-0.5">Total Target AUM</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-3xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Hot Prospects</span>
          <div className="text-lg font-bold text-[#C5A059] font-mono mt-1">{pipelineMetrics.highInterestCount} / {leads.length}</div>
          <p className="text-[9px] text-slate-400 mt-0.5">Rating of 4★ or 5★</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-3xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">KYC & Onboarding</span>
          <div className="text-lg font-bold text-slate-900 font-mono mt-1">
            {leads.filter(l => l.stage === 'KYC/Onboarding').length} Leads
          </div>
          <p className="text-[9px] text-slate-400 mt-0.5">Compliance reviews pending</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-3xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">MOM Conversion</span>
          <div className="text-lg font-bold text-emerald-600 font-mono mt-1">82%</div>
          <p className="text-[9px] text-slate-400 mt-0.5">Prospect meetings won</p>
        </div>
      </div>

      {/* Main Split Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Search, Filter & Leads List */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col h-[600px] shadow-3xs">
          {/* Header filter controls */}
          <div className="p-4 border-b border-slate-100 bg-slate-50/50 space-y-3">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
              <input 
                type="text"
                placeholder="Search prospects, trusts, or recommended products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-slate-200 pl-9 pr-4 py-2 rounded-lg text-xs font-medium text-slate-700 placeholder-slate-400 focus:outline-hidden focus:ring-1 focus:ring-[#C5A059]"
              />
            </div>

            <div className="flex gap-2">
              <select
                value={selectedStage}
                onChange={(e) => setSelectedStage(e.target.value)}
                className="flex-1 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-600 focus:outline-hidden"
              >
                <option value="All">All Funnel Stages</option>
                <option value="Prospecting">Prospecting</option>
                <option value="Pitch Scheduled">Pitch Scheduled</option>
                <option value="Proposal Submitted">Proposal Submitted</option>
                <option value="KYC/Onboarding">KYC/Onboarding</option>
                <option value="Won">Won</option>
              </select>
            </div>
          </div>

          {/* Scrollable list */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {filteredLeads.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-xs">
                No matching prospects in pipeline.
              </div>
            ) : (
              filteredLeads.map(lead => (
                <div 
                  key={lead.id}
                  onClick={() => setSelectedLead(lead)}
                  className={`p-4 cursor-pointer transition flex items-start justify-between gap-3 ${
                    selectedLead?.id === lead.id ? 'bg-[#C5A059]/5 border-l-4 border-[#C5A059]' : 'hover:bg-slate-50/50'
                  }`}
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="font-serif font-bold text-slate-900 text-xs truncate">{lead.name}</h4>
                      <span className="text-[10px] text-slate-400 font-mono">({lead.id})</span>
                    </div>
                    <p className="text-[10.5px] text-slate-500 truncate">{lead.familyUnit}</p>
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold border ${getStageBadgeColor(lead.stage)}`}>
                        {lead.stage}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-slate-700">₹{lead.targetAum} Cr</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-2.5 h-2.5 ${i < lead.interestScore ? 'text-[#C5A059] fill-[#C5A059]' : 'text-slate-200'}`} 
                        />
                      ))}
                    </div>
                    <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-wide">{lead.city}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Column: Dynamic Deep Profile & Next Actions */}
        <div className="lg:col-span-7">
          {selectedLead ? (
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-3xs h-[600px] flex flex-col justify-between">
              
              {/* Profile Card Header */}
              <div className="p-6 border-b border-slate-100 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-full bg-slate-900 text-brand-gold flex items-center justify-center font-serif font-black text-xs">
                        {selectedLead.name.split(' ').map(n => n[0]).join('')}
                      </span>
                      <div>
                        <h2 className="text-base font-serif font-bold text-slate-900">{selectedLead.name}</h2>
                        <span className="text-[10px] font-mono text-slate-400 uppercase">PROSPECT REFERENCE {selectedLead.id}</span>
                      </div>
                    </div>
                  </div>

                  {/* Stage Switcher Dropdown */}
                  <div className="space-y-1 shrink-0">
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Modify Funnel Stage</label>
                    <select
                      value={selectedLead.stage}
                      onChange={(e) => handleUpdateStage(selectedLead.id, e.target.value as any)}
                      className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-xs font-bold text-slate-700 cursor-pointer focus:outline-hidden"
                    >
                      <option value="Prospecting">Prospecting</option>
                      <option value="Pitch Scheduled">Pitch Scheduled</option>
                      <option value="Proposal Submitted">Proposal Submitted</option>
                      <option value="KYC/Onboarding">KYC/Onboarding</option>
                      <option value="Won">Won</option>
                    </select>
                  </div>
                </div>

                {/* Primary specs grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded-lg border border-slate-200/50">
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase">Target Allocation</span>
                    <span className="block text-xs font-bold text-slate-800 font-mono">₹{selectedLead.targetAum.toFixed(1)} Cr</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase">Lead Source</span>
                    <span className="block text-xs font-semibold text-slate-600 truncate">{selectedLead.source}</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase">City</span>
                    <span className="block text-xs font-semibold text-slate-600">{selectedLead.city}</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase">Recommended Product</span>
                    <span className="block text-xs font-bold text-[#C5A059] truncate" title={selectedLead.recommendedProduct}>
                      {selectedLead.recommendedProduct}
                    </span>
                  </div>
                </div>
              </div>

              {/* Tabs Selector */}
              <div className="flex border-b border-slate-200 bg-slate-50 px-6 shrink-0">
                <button
                  onClick={() => setDetailTab('profile')}
                  className={`py-3 px-4 text-xs font-bold border-b-2 transition cursor-pointer flex items-center gap-1.5 ${
                    detailTab === 'profile'
                      ? 'border-[#C5A059] text-slate-900 font-bold'
                      : 'border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" /> Profile details & CRM Sync
                </button>
                <button
                  onClick={() => setDetailTab('emails')}
                  className={`py-3 px-4 text-xs font-bold border-b-2 transition cursor-pointer flex items-center gap-1.5 ${
                    detailTab === 'emails'
                      ? 'border-[#C5A059] text-slate-900 font-bold'
                      : 'border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <Mail className="w-3.5 h-3.5" /> Emails Timeline
                  <span className="bg-red-500 text-white font-mono text-[9px] px-1.5 py-0.2 rounded-full font-bold ml-1.5">
                    {leadEmails.filter(e => e.leadId === selectedLead.id && e.status === 'Received').length}
                  </span>
                </button>
                <button
                  onClick={() => setDetailTab('cases')}
                  className={`py-3 px-4 text-xs font-bold border-b-2 transition cursor-pointer flex items-center gap-1.5 ${
                    detailTab === 'cases'
                      ? 'border-[#C5A059] text-slate-900 font-bold'
                      : 'border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <Database className="w-3.5 h-3.5 text-brand-gold" /> Zoho Desk Cases
                  <span className="bg-slate-200 text-slate-700 font-mono text-[9px] px-1.5 py-0.2 rounded-full font-bold ml-1.5">
                    {deskCases.filter(c => c.entityId === selectedLead.id).length}
                  </span>
                </button>
              </div>

              {/* Toast message if active */}
              {toast && (
                <div className={`mx-6 mt-4 p-3 rounded-lg border flex items-center gap-2 text-xs font-bold font-sans animate-fade-in shrink-0 ${
                  toast.type === 'success' ? 'bg-emerald-50 text-emerald-800 border-emerald-100' : 'bg-slate-50 text-slate-800 border-slate-200'
                }`}>
                  <CheckCircle className="w-4 h-4 shrink-0 text-emerald-600" />
                  <span>{toast.message}</span>
                </div>
              )}

              {/* Central Information Body */}
              <div className="flex-1 p-6 space-y-6 overflow-y-auto">
                {detailTab === 'profile' && (
                  <>
                    {/* Contact Coordinates */}
                    <div className="space-y-3">
                      <h3 className="text-xs font-serif font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-1.5">
                        Contact Coordinates & Details
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                        <div className="flex items-center gap-2 text-slate-600">
                          <Mail className="w-4 h-4 text-slate-400" />
                          <a href={`mailto:${selectedLead.email}`} className="hover:underline font-medium text-slate-800">{selectedLead.email}</a>
                        </div>
                        <div className="flex items-center gap-2 text-slate-600">
                          <Phone className="w-4 h-4 text-slate-400" />
                          <span className="font-mono font-medium">{selectedLead.phone}</span>
                        </div>
                      </div>
                    </div>

                    {/* Notes & Strategic Context */}
                    <div className="space-y-3">
                      <h3 className="text-xs font-serif font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-1.5">
                        Strategic Context & Notes
                      </h3>
                      <p className="text-xs text-slate-600 bg-slate-50 p-3.5 rounded-lg border border-slate-200/40 leading-relaxed font-sans">
                        {selectedLead.notes || 'No custom notes logged yet.'}
                      </p>
                    </div>

                    {/* Zoho CRM Handshake Sync */}
                    <div className="space-y-3">
                      <h3 className="text-xs font-serif font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-1.5">
                        Zoho CRM Engagement Sync Log
                      </h3>
                      <div className="space-y-2 text-xs font-mono">
                        <div className="flex items-center justify-between p-2 bg-emerald-50 rounded text-emerald-800">
                          <span>SYNC STATUS: LINKED TO "ZOHO_CRM_PROSPECT_HUB"</span>
                          <span className="font-bold">✓ ACTIVE</span>
                        </div>
                        <div className="text-[10px] text-slate-400 text-right">
                          Last synchronized on {new Date().toISOString().split('T')[0]} at 10:00 AM UTC
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {detailTab === 'emails' && (
                  <div className="space-y-4">
                    {/* Header bar with compose */}
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Prospect Email Communication</span>
                      <button
                        onClick={() => {
                          setComposeSubject('');
                          setComposeBody('');
                          setShowCompose(true);
                        }}
                        className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-brand-gold text-[11px] font-bold rounded-lg transition flex items-center gap-1 shadow-3xs cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Compose Email
                      </button>
                    </div>

                    {/* List of emails for selectedLead */}
                    <div className="space-y-4">
                      {leadEmails.filter(em => em.leadId === selectedLead.id).length === 0 ? (
                        <div className="text-center p-8 bg-slate-50 rounded-xl border border-dashed border-slate-200 text-slate-400 text-xs">
                          No prior emails or threads logged with this prospect. Click 'Compose' to send the initial outreach.
                        </div>
                      ) : (
                        leadEmails.filter(em => em.leadId === selectedLead.id).map(em => (
                          <div key={em.id} className="p-4 bg-white rounded-xl border border-slate-200 shadow-3xs space-y-3 relative hover:border-slate-300 transition">
                            
                            {/* Subject, Status Badge & Date */}
                            <div className="flex items-start justify-between gap-2">
                              <div className="space-y-1">
                                <h4 className="text-xs font-bold text-slate-900 font-serif">{em.subject}</h4>
                                <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-400 font-mono">
                                  <span>From: <strong className="text-slate-600">{em.from}</strong></span>
                                  <span>•</span>
                                  <span>To: <strong className="text-slate-600">{em.to}</strong></span>
                                </div>
                              </div>

                              <div className="flex flex-col items-end gap-1.5 shrink-0">
                                <span className={`px-1.5 py-0.2 rounded font-mono font-bold text-[9px] uppercase ${
                                  em.status === 'Sent' ? 'bg-indigo-50 text-indigo-700 font-bold border border-indigo-100' :
                                  em.status === 'Draft' ? 'bg-amber-50 text-amber-700 font-bold border border-amber-100' :
                                  'bg-emerald-50 text-emerald-700 font-bold border border-emerald-100'
                                }`}>{em.status}</span>
                                <span className="text-[10px] text-slate-400 font-mono">{em.date}</span>
                              </div>
                            </div>

                            {/* Email Body text */}
                            <p className="text-xs text-slate-600 bg-slate-50/50 p-3 rounded-lg border border-slate-100 leading-relaxed font-sans whitespace-pre-wrap">
                              {em.body}
                            </p>

                            {/* Attachment Indicator */}
                            {em.hasAttachment && (
                              <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-md border border-slate-200 text-[10.5px] text-slate-600 font-medium">
                                <Paperclip className="w-3.5 h-3.5 text-slate-400" />
                                <span>Attachment: <strong>{em.attachmentName}</strong></span>
                                <span className="text-slate-300">|</span>
                                <span className="text-[9.5px] text-brand-gold font-bold">PDF Document</span>
                              </div>
                            )}

                            {/* Reply/Forward and CRM Quick Action Shortcuts */}
                            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-150/50">
                              
                              {/* Left: Reply / Forward */}
                              <div className="flex gap-2">
                                <button
                                  onClick={() => {
                                    setComposeSubject(`RE: ${em.subject}`);
                                    setComposeBody(`\n\nOn ${em.date}, ${em.from} wrote:\n> ` + em.body.split('\n').join('\n> '));
                                    setShowCompose(true);
                                  }}
                                  className="text-[10.5px] text-slate-500 hover:text-[#C5A059] font-bold transition flex items-center gap-1 cursor-pointer"
                                >
                                  <CornerUpLeft className="w-3 h-3" /> Reply
                                </button>
                                <button
                                  onClick={() => {
                                    setComposeSubject(`FWD: ${em.subject}`);
                                    setComposeBody(`\n\n---------- Forwarded message ---------\nFrom: ${em.from}\nDate: ${em.date}\nSubject: ${em.subject}\n\n` + em.body);
                                    setShowCompose(true);
                                  }}
                                  className="text-[10.5px] text-slate-500 hover:text-[#C5A059] font-bold transition flex items-center gap-1 cursor-pointer"
                                >
                                  <ArrowRight className="w-3 h-3" /> Forward
                                </button>
                              </div>

                              {/* Right: Servicing / Engagement triggers */}
                              <div className="flex flex-wrap gap-1.5">
                                <button
                                  onClick={() => handleCreateTaskFromEmail(em)}
                                  className="px-2 py-1 bg-rose-50 hover:bg-rose-100 border border-rose-100 text-rose-700 text-[10px] rounded font-bold transition flex items-center gap-1 cursor-pointer"
                                  title="Create Task from Email"
                                >
                                  <CheckSquare className="w-3 h-3" /> Create Task
                                </button>
                                <button
                                  onClick={() => handleScheduleMeetingFromEmail(em)}
                                  className="px-2 py-1 bg-amber-50 hover:bg-amber-100 border border-amber-100 text-amber-700 text-[10px] rounded font-bold transition flex items-center gap-1 cursor-pointer"
                                  title="Schedule Meeting from Email"
                                >
                                  <Calendar className="w-3 h-3" /> Schedule Meeting
                                </button>
                                <button
                                  onClick={() => handleLogCallFromEmail(em)}
                                  className="px-2 py-1 bg-sky-50 hover:bg-sky-100 border border-sky-100 text-sky-700 text-[10px] rounded font-bold transition flex items-center gap-1 cursor-pointer"
                                  title="Log Follow-up Call from Email"
                                >
                                  <PhoneCall className="w-3 h-3" /> Log Call
                                </button>
                              </div>

                            </div>

                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                {detailTab === 'cases' && (
                  <div className="space-y-4 animate-fade-in" id="prospect-cases-panel">
                    {/* Action Bar */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                      <div className="space-y-1">
                        <h3 className="text-xs font-bold flex items-center gap-1.5 text-slate-850">
                          <Database className="w-4 h-4 text-brand-gold animate-pulse" /> Zoho Desk Case Synchronization
                        </h3>
                        <p className="text-slate-500 text-[10.5px]">
                          Sync operational disputes, onboarding bottlenecks, or compliance KYC queries directly into Zoho Desk.
                        </p>
                      </div>

                      <button
                        onClick={() => setShowCaseModal(true)}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 text-brand-gold hover:bg-slate-800 text-[11px] font-bold rounded-lg transition shadow-xs cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Raise Prospect Ticket
                      </button>
                    </div>

                    {/* Cases List */}
                    <div className="space-y-4">
                      {deskCases.filter(c => c.entityId === selectedLead.id).length === 0 ? (
                        <div className="bg-white p-8 text-center border border-dashed border-slate-200 rounded-xl space-y-2">
                          <Database className="w-10 h-10 text-slate-300 mx-auto" />
                          <h4 className="text-[11px] font-bold text-slate-705 uppercase tracking-wider">No active Zoho Desk tickets</h4>
                          <p className="text-slate-505 text-[11px] max-w-sm mx-auto text-slate-500">
                            All operational compliance tracks and custom wealth proposals for {selectedLead.name} are fully clear.
                          </p>
                        </div>
                      ) : (
                        deskCases
                          .filter(c => c.entityId === selectedLead.id)
                          .map(c => (
                            <div key={c.id} className="p-4 bg-white rounded-xl border border-slate-200 hover:border-slate-300 transition space-y-3">
                              
                              <div className="flex items-start justify-between gap-3">
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="text-[9.5px] font-mono font-bold bg-slate-100 text-slate-750 px-1.5 py-0.2 rounded border border-slate-200/50">
                                      {c.id}
                                    </span>
                                    <span className={`px-1.5 py-0.2 rounded text-[8.5px] font-bold font-mono uppercase ${
                                      c.priority === 'High' ? 'bg-rose-50 text-rose-700 border border-rose-100' :
                                      c.priority === 'Medium' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                                      'bg-slate-50 text-slate-600 border border-slate-100'
                                    }`}>
                                      {c.priority} Priority
                                    </span>
                                    <span className={`px-1.5 py-0.2 rounded text-[8.5px] font-bold font-mono uppercase ${
                                      c.status === 'Resolved' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                                      c.status === 'In Progress' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                                      'bg-indigo-50 text-indigo-700 border border-indigo-100'
                                    }`}>
                                      {c.status}
                                    </span>
                                  </div>
                                  <h4 className="font-serif font-bold text-slate-900 text-xs mt-1">{c.subject}</h4>
                                </div>

                                <div className="text-right text-[9.5px] font-mono text-slate-400 shrink-0">
                                  <div>Raised on {c.createdAt}</div>
                                  <div className="text-slate-500 font-medium mt-0.5">Channel: {c.ticketChannel}</div>
                                </div>
                              </div>

                              <p className="text-xs text-slate-650 leading-relaxed font-sans bg-slate-50 p-3 rounded-lg border border-slate-100 whitespace-pre-wrap">
                                {c.description}
                              </p>

                              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                                <span className="text-[9.5px] text-slate-450 font-bold font-mono uppercase tracking-wider block">
                                  Category: <span className="text-slate-700">{c.category}</span>
                                </span>

                                <div className="flex gap-1.5">
                                  {c.status !== 'Resolved' && (
                                    <button
                                      onClick={() => {
                                        onAddDeskCase({
                                          ...c,
                                          status: 'Resolved'
                                        });
                                      }}
                                      className="px-2.5 py-1 bg-emerald-50 text-emerald-850 border border-emerald-100 hover:bg-emerald-100 font-bold rounded text-[9.5px] transition cursor-pointer"
                                    >
                                      Mark Resolved
                                    </button>
                                  )}
                                  <button
                                    onClick={() => {
                                      alert(`Zoho Desk API Sync: Prospect Ticket ${c.id} is mapped to agent 'Siddharth Roy' at ASK Ops. Compliance SLA Status: ACTIVE.`);
                                    }}
                                    className="px-2.5 py-1 bg-slate-50 text-slate-750 border border-slate-200 hover:bg-slate-100 font-bold rounded text-[9.5px] transition cursor-pointer"
                                  >
                                    Check SLA Status
                                  </button>
                                </div>
                              </div>

                            </div>
                          ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Toolbar Bottom */}
              <div className="p-4 border-t border-slate-100 bg-slate-50/75 flex items-center justify-between">
                <button 
                  onClick={() => handleDeleteLead(selectedLead.id)}
                  className="flex items-center gap-1 text-xs text-rose-600 hover:text-rose-800 font-bold transition cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Archive Lead
                </button>

                <div className="flex gap-2">
                  <a 
                    href={`mailto:${selectedLead.email}?subject=ASK%20Wealth%20Advisory%20Introduction&body=Dear%20${selectedLead.name},`}
                    className="px-3.5 py-1.5 bg-white border border-slate-200 hover:bg-slate-100 text-slate-800 text-xs font-bold rounded-lg transition shadow-3xs cursor-pointer flex items-center gap-1"
                  >
                    <Mail className="w-3.5 h-3.5 text-slate-500" /> Send Mail
                  </a>
                  <button 
                    onClick={() => {
                      alert(`Converting ${selectedLead.name} to Advisory Client... compliance KYC trigger launched!`);
                    }}
                    className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-brand-gold text-xs font-bold rounded-lg transition shadow-3xs cursor-pointer flex items-center gap-1"
                  >
                    <CheckCircle className="w-3.5 h-3.5" /> Convert to Client
                  </button>
                </div>
              </div>

            </div>
          ) : (
            <div className="bg-slate-50 rounded-xl border border-dashed border-slate-200 p-12 text-center text-xs text-slate-400">
              Select a prospect from the left list to load deep portfolio advisory profile.
            </div>
          )}
        </div>

      </div>

      {/* Add Lead Dialog Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-lg p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-serif font-bold text-slate-900 text-sm">Add High-Net-Worth Prospect</h3>
              <button 
                onClick={() => setShowCreateModal(false)}
                className="text-slate-400 hover:text-slate-600 text-lg cursor-pointer"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleCreateLead} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 block">Prospect Full Name *</label>
                  <input 
                    type="text" 
                    required
                    value={newLeadName}
                    onChange={(e) => setNewLeadName(e.target.value)}
                    placeholder="e.g. Sunil Bharti" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-semibold text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-[#C5A059]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 block">Family Unit / Entity Name</label>
                  <input 
                    type="text" 
                    value={newLeadFamily}
                    onChange={(e) => setNewLeadFamily(e.target.value)}
                    placeholder="e.g. Bharti Family Office" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-semibold text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-[#C5A059]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 block">Target Advisory AUM (₹ Crores) *</label>
                  <input 
                    type="number" 
                    required
                    value={newLeadTargetAum}
                    onChange={(e) => setNewLeadTargetAum(e.target.value)}
                    placeholder="e.g. 25" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-semibold text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-[#C5A059]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 block">Recommended Strategy</label>
                  <select 
                    value={newLeadProduct}
                    onChange={(e) => setNewLeadProduct(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-semibold text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-[#C5A059] cursor-pointer"
                  >
                    <option value="ASK IEP PMS Strategy">ASK IEP PMS Strategy</option>
                    <option value="ASK Golden Decade AIF">ASK Golden Decade AIF</option>
                    <option value="ASK Real Estate Opps Fund">ASK Real Estate Opps Fund</option>
                    <option value="Custom Family Mandate">Custom Family Mandate</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 block">Email Address</label>
                  <input 
                    type="email" 
                    value={newLeadEmail}
                    onChange={(e) => setNewLeadEmail(e.target.value)}
                    placeholder="e.g. contact@entity.com" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-semibold text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-[#C5A059]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 block">Phone Number</label>
                  <input 
                    type="text" 
                    value={newLeadPhone}
                    onChange={(e) => setNewLeadPhone(e.target.value)}
                    placeholder="e.g. +91 98000 11122" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-semibold text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-[#C5A059]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-500 block">Advisory Pitch Notes</label>
                <textarea 
                  value={newLeadNotes}
                  onChange={(e) => setNewLeadNotes(e.target.value)}
                  placeholder="Mention primary HNI interest, core wealth targets..." 
                  rows={3}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-semibold text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-[#C5A059]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-slate-100">
                <button 
                  type="button" 
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold rounded-lg transition cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-slate-900 text-brand-gold hover:bg-slate-800 font-bold rounded-lg transition cursor-pointer"
                >
                  Add Prospect
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Compose Email Modal */}
      {showCompose && selectedLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-lg p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#C5A059]" />
                <h3 className="font-serif font-bold text-slate-900 text-sm">Compose Email to {selectedLead.name}</h3>
              </div>
              <button 
                onClick={() => setShowCompose(false)}
                className="text-slate-400 hover:text-slate-600 text-lg cursor-pointer font-bold"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSendComposeEmail} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-500 block">Recipient (To)</label>
                <input 
                  type="text" 
                  disabled
                  value={`${selectedLead.name} <${selectedLead.email}>`}
                  className="w-full bg-slate-100 border border-slate-200 rounded-lg p-2.5 font-semibold text-slate-500 cursor-not-allowed"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-500 block">Subject *</label>
                <input 
                  type="text" 
                  required
                  value={composeSubject}
                  onChange={(e) => setComposeSubject(e.target.value)}
                  placeholder="e.g. ASK Portfolio Update Scenario Analysis" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-semibold text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-[#C5A059]"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-500 block">Message Body *</label>
                <textarea 
                  required
                  value={composeBody}
                  onChange={(e) => setComposeBody(e.target.value)}
                  placeholder="Dear prospect,..." 
                  rows={8}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-semibold text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-[#C5A059]"
                />
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Connected via SMTP Exchange API
                </span>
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
                    className="px-4 py-2 bg-slate-900 text-brand-gold hover:bg-slate-800 font-bold rounded-lg transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" /> Send Mail
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Zoho Desk Case Creation Modal for Leads */}
      {showCaseModal && selectedLead && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in text-xs">
          <div className="bg-white rounded-xl border border-slate-200 max-w-lg w-full p-6 shadow-2xl relative space-y-4 animate-scale-up">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-serif font-bold text-slate-950 text-base flex items-center gap-2">
                <Database className="w-5 h-5 text-brand-gold animate-pulse" /> Raise Zoho Desk Ticket for Prospect
              </h3>
              <button 
                onClick={() => setShowCaseModal(false)}
                className="text-slate-400 hover:text-slate-655 font-bold text-lg p-1 cursor-pointer"
              >
                &times;
              </button>
            </div>

            <div className="bg-amber-50 p-3 rounded-lg border border-amber-100/70 text-amber-900 text-[11px] leading-relaxed">
              <strong>Zoho Desk Integration active:</strong> Raising this ticket will automatically syndicate the issue with the centralized ASK compliance & onboarding desk under live SLAs.
            </div>

            <form onSubmit={handleCaseSubmit} className="space-y-4 font-sans">
              
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Associated Prospect</label>
                  <input 
                    type="text" 
                    disabled 
                    value={`${selectedLead.name} (${selectedLead.id})`}
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-100 text-slate-500 font-semibold cursor-not-allowed"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Ticket Channel</label>
                  <select 
                    value={caseForm.ticketChannel}
                    onChange={(e) => setCaseForm({...caseForm, ticketChannel: e.target.value as any})}
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 font-medium cursor-pointer"
                  >
                    <option value="RM Dispatch">RM Dispatch</option>
                    <option value="Phone Call">Phone Call</option>
                    <option value="Email Thread">Email Thread</option>
                    <option value="Client Portal">Client Portal</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Issue Category</label>
                  <select 
                    value={caseForm.category}
                    onChange={(e) => setCaseForm({...caseForm, category: e.target.value as any})}
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 font-medium cursor-pointer"
                  >
                    <option value="KYC Dispute">KYC Dispute</option>
                    <option value="Portfolio Query">Portfolio Query</option>
                    <option value="Redemption Delay">Redemption Delay</option>
                    <option value="Brokerage Mismatch">Brokerage Mismatch</option>
                    <option value="AIF Subscription">AIF Subscription</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Priority</label>
                  <select 
                    value={caseForm.priority}
                    onChange={(e) => setCaseForm({...caseForm, priority: e.target.value as any})}
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 font-bold text-rose-700 cursor-pointer"
                  >
                    <option value="High">🔴 High Priority</option>
                    <option value="Medium">🟡 Medium Priority</option>
                    <option value="Low">🟢 Low Priority</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Case Subject *</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. KYC verification pending at ASK PAN validation desk"
                  value={caseForm.subject}
                  onChange={(e) => setCaseForm({...caseForm, subject: e.target.value})}
                  className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 placeholder-slate-400 font-semibold"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Detailed Ticket Description *</label>
                <textarea 
                  required
                  rows={4}
                  placeholder="Describe the discrepancy, account details, and required resolutions..."
                  value={caseForm.description}
                  onChange={(e) => setCaseForm({...caseForm, description: e.target.value})}
                  className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 placeholder-slate-400"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-4 border-t border-slate-100">
                <button 
                  type="button" 
                  onClick={() => setShowCaseModal(false)}
                  className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-655 font-bold rounded-lg cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-brand-gold font-bold rounded-lg cursor-pointer flex items-center gap-1.5"
                >
                  <Check className="w-3.5 h-3.5" /> Dispatch Ticket
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

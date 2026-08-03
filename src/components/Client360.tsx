/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  User, Briefcase, FileText, Calendar, Mail, Phone, MapPin, 
  ChevronRight, ArrowRight, PlusCircle, AlertCircle, RefreshCw, 
  Clock, CheckSquare, MessageSquare, Database, FileSpreadsheet, ShieldCheck,
  ShieldAlert, PhoneCall, MailCheck, AlertOctagon, Check, FilePlus, PlaySquare, 
  FileCheck, HelpCircle, ArrowUpRight, TrendingUp, Paperclip, Send, CornerUpLeft, Search
} from 'lucide-react';
import { Client, Family, CallRecord, MeetingRecord, TaskRecord, InvestmentRequest, WealthSpectrumHolding, ZohoDeskCase } from '../types';

interface ClientEmail {
  id: string;
  clientId: string;
  subject: string;
  from: string;
  to: string;
  body: string;
  date: string;
  status: 'Sent' | 'Received' | 'Draft';
  hasAttachment: boolean;
  attachmentName?: string;
  linkedActivityId?: string;
}

const INITIAL_CLIENT_EMAILS: ClientEmail[] = [
  {
    id: 'CEM-301',
    clientId: 'CL-001', // Rajiv Mehta
    subject: 'RE: Wealth Spectrum Asset Valuation Check',
    from: 'Rajiv Mehta <rajiv.mehta@mehtagroup.com>',
    to: 'Amit Sharma <amit.sharma@askwealth.com>',
    body: 'Hi Amit, thank you for the monthly portfolio performance report. I see our PMS valuation in the ASK IEP strategy went up by ₹1.2 Cr. Please ensure the dividend distributions are mapped to our primary HDFC bank account, not the secondary ICICI escrow account.\n\nThanks,\nRajiv',
    date: '2026-06-25 10:15 AM',
    status: 'Received',
    hasAttachment: true,
    attachmentName: 'HDFC_Bank_Mandate_Stamped.pdf'
  },
  {
    id: 'CEM-302',
    clientId: 'CL-001', // Rajiv Mehta
    subject: 'Drafting: Rebalancing allocation of ₹5 Crore mutual fund units',
    from: 'Amit Sharma <amit.sharma@askwealth.com>',
    to: 'Rajiv Mehta <rajiv.mehta@mehtagroup.com>',
    body: 'Dear Rajiv, as discussed during our call yesterday, we are initiating a tactical shift from the passive index funds to the ASK Golden Decade AIF to optimize tax yields. Below is the proposed asset transition model.\n\nLet me know if this looks good to proceed.',
    date: '2026-06-24 04:30 PM',
    status: 'Sent',
    hasAttachment: false
  },
  {
    id: 'CEM-303',
    clientId: 'CL-002', // Pooja Singhania
    subject: 'Pooja Singhania PCG Trust Setup',
    from: 'Pooja Singhania <pooja@singhaniaholdings.co.in>',
    to: 'Amit Sharma <amit.sharma@askwealth.com>',
    body: 'Amit, our legal counsel has verified the trust structure. Please share the final stamp-duty registration coordinates and the bank KYC mandate form. We want to execute this before June 30.',
    date: '2026-06-23 01:20 PM',
    status: 'Received',
    hasAttachment: true,
    attachmentName: 'Trust_Deed_Draft_Final.docx'
  },
  {
    id: 'CEM-304',
    clientId: 'CL-003', // Vikram Kirloskar
    subject: 'ASK Real Estate Fund Dividend Credit',
    from: 'Vikram Kirloskar <vikram@kirloskarglobal.com>',
    to: 'Amit Sharma <amit.sharma@askwealth.com>',
    body: 'Hi Amit, has the quarterly yield payout for the Real Estate Special Opportunities Fund been credited? Please share the performance summary and certificate.',
    date: '2026-06-22 09:00 AM',
    status: 'Received',
    hasAttachment: false
  }
];

interface Client360Props {
  clients: Client[];
  families: Family[];
  calls: CallRecord[];
  meetings: MeetingRecord[];
  tasks: TaskRecord[];
  requests: InvestmentRequest[];
  wealthSpectrumPortfolios: Record<string, WealthSpectrumHolding[]>;
  selectedClientId: string;
  deskCases: ZohoDeskCase[];
  onAddDeskCase: (newCase: ZohoDeskCase) => void;
  onSelectClient: (id: string) => void;
  onNavigate: (screen: string) => void;
  onAddCall: (call: CallRecord) => void;
  onAddMeeting: (meet: MeetingRecord) => void;
  onAddTask: (task: TaskRecord) => void;
  onAddRequest: (req: Omit<InvestmentRequest, 'id' | 'approvalStage' | 'createdAt' | 'status'>) => void;
}

export default function Client360({
  clients,
  families,
  calls,
  meetings,
  tasks,
  requests,
  wealthSpectrumPortfolios,
  selectedClientId,
  deskCases,
  onAddDeskCase,
  onSelectClient,
  onNavigate,
  onAddCall,
  onAddMeeting,
  onAddTask,
  onAddRequest
}: Client360Props) {

  // Current selected client (falls back to Rajiv Mehta if not found)
  const currentClient = clients.find(c => c.id === selectedClientId) || clients[0];

  // Active Tab & Client Emails states
  const [activeTab, setActiveTab] = useState<'overview' | 'activities' | 'portfolio' | 'requests' | 'emails' | 'cases'>('overview');
  const [clientEmails, setClientEmails] = useState<ClientEmail[]>(INITIAL_CLIENT_EMAILS);
  const [emailSearch, setEmailSearch] = useState('');
  const [emailFilterStatus, setEmailFilterStatus] = useState<'All' | 'Sent' | 'Received'>('All');
  const [emailFilterDate, setEmailFilterDate] = useState<'All' | 'Today' | '7days' | '30days'>('All');
  
  // Toggleable Client Directory Search states
  const [showSearchPanel, setShowSearchPanel] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [familySearchTerm, setFamilySearchTerm] = useState('');
  const [selectedSegment, setSelectedSegment] = useState<string>('All');
  const [selectedAumRange, setSelectedAumRange] = useState<string>('All');
  const [selectedProductHolding, setSelectedProductHolding] = useState<string>('All');
  const [selectedActivity, setSelectedActivity] = useState<string>('All');
  const [selectedPriority, setSelectedPriority] = useState<string>('All');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  
  // Client Compose state
  const [showClientCompose, setShowClientCompose] = useState(false);
  const [clientComposeSubject, setClientComposeSubject] = useState('');
  const [clientComposeBody, setClientComposeBody] = useState('');

  // Toast state
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  // Zoho Desk Case states
  const [showCaseModal, setShowCaseModal] = useState(false);
  const [caseForm, setCaseForm] = useState({
    subject: '',
    category: 'Portfolio Query' as any,
    priority: 'High' as 'High' | 'Medium' | 'Low',
    description: '',
    ticketChannel: 'RM Dispatch' as any
  });

  const handleCaseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!caseForm.subject.trim() || !caseForm.description.trim()) return;

    const newCaseId = `CASE-${900 + deskCases.length + 1}`;
    const newCase: ZohoDeskCase = {
      id: newCaseId,
      entityId: currentClient.id,
      entityName: currentClient.name,
      entityType: 'Client',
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
      category: 'Portfolio Query',
      priority: 'High',
      description: '',
      ticketChannel: 'RM Dispatch'
    });
    showToast(`Zoho Desk Ticket ${newCaseId} successfully generated against ${currentClient.name}!`);
  };

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const handleSendClientComposeEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const newEmail: ClientEmail = {
      id: `CEM-${Date.now().toString().slice(-4)}`,
      clientId: currentClient.id,
      subject: clientComposeSubject,
      from: 'Amit Sharma <amit.sharma@askwealth.com>',
      to: `${currentClient.name} <${currentClient.email}>`,
      body: clientComposeBody,
      date: new Date().toISOString().replace('T', ' ').slice(0, 16),
      status: 'Sent',
      hasAttachment: false
    };

    setClientEmails([newEmail, ...clientEmails]);
    setShowClientCompose(false);
    setClientComposeSubject('');
    setClientComposeBody('');
    showToast(`Email successfully dispatched to ${currentClient.name}!`);
  };

  const handleLinkEmailToActivity = (emailId: string) => {
    setClientEmails(prev => prev.map(em => em.id === emailId ? { ...em, linkedActivityId: 'ACT-LINKED' } : em));
    showToast('Email communication thread successfully linked to active CRM Engagement Timeline.', 'success');
  };

  // Portfolios from Wealth Spectrum
  const portfolio = wealthSpectrumPortfolios[currentClient.id] || [];
  const totalInvested = portfolio.reduce((acc, h) => acc + h.amountInvested, 0);
  const totalCurrent = portfolio.reduce((acc, h) => acc + h.currentValue, 0);
  const totalGainPct = totalInvested > 0 ? ((totalCurrent - totalInvested) / totalInvested) * 105 / 100 : 0; // slight performance bump mock

  // Filter actions relevant for this client
  const clientCalls = calls.filter(c => c.clientId === currentClient.id);
  const clientMeetings = meetings.filter(m => m.clientId === currentClient.id);
  const clientTasks = tasks.filter(t => t.clientId === currentClient.id);
  const clientRequests = requests.filter(r => r.clientId === currentClient.id);

  // Modal active states
  const [activeModal, setActiveModal] = useState<'call' | 'meeting' | 'task' | 'redemption' | 'investment' | null>(null);

  // Form states for adding items
  const [callForm, setCallForm] = useState({
    subject: '',
    callType: 'Outgoing' as 'Incoming' | 'Outgoing',
    date: '2026-06-25',
    time: '11:00 AM',
    duration: '15 mins',
    purpose: 'Portfolio Rebalancing Review',
    notes: '',
    outcome: '',
    nextFollowUpDate: '2026-06-30',
    status: 'Completed' as any
  });

  const [meetingForm, setMeetingForm] = useState({
    subject: '',
    date: '2026-06-25',
    startTime: '03:00 PM',
    endTime: '04:00 PM',
    locationMode: 'In-person',
    attendees: 'Amit Sharma',
    agenda: 'PMS Allocation Options discussion',
    notes: '',
    outcome: '',
    followUpRequired: true,
    followUpDate: '2026-07-02',
    status: 'Pending' as any
  });

  const [taskForm, setTaskForm] = useState({
    subject: '',
    priority: 'High' as 'High' | 'Medium' | 'Low',
    dueDate: '2026-06-29',
    reminder: 'Email Reminder',
    description: '',
    status: 'Open' as any,
    owner: 'Amit Sharma'
  });

  const [requestForm, setRequestForm] = useState({
    type: 'Redemption' as any,
    product: '',
    amount: '' // in Crores
  });

  const handleClientChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onSelectClient(e.target.value);
  };

  // Client Directory Filter Logic
  const filteredClientsForSearch = clients.filter(client => {
    if (searchTerm && !client.name.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    if (familySearchTerm && !client.familyName.toLowerCase().includes(familySearchTerm.toLowerCase())) {
      return false;
    }
    if (selectedSegment !== 'All' && client.segment !== selectedSegment) {
      return false;
    }
    if (selectedPriority !== 'All' && client.priority !== selectedPriority) {
      return false;
    }
    if (selectedAumRange !== 'All') {
      if (selectedAumRange === 'Under 20Cr' && client.aum >= 20) return false;
      if (selectedAumRange === '20Cr - 40Cr' && (client.aum < 20 || client.aum > 40)) return false;
      if (selectedAumRange === 'Over 40Cr' && client.aum <= 40) return false;
    }
    if (selectedProductHolding !== 'All') {
      if (selectedProductHolding === 'PMS' && client.segment === 'HNI' && client.id === 'CLI-103') return false;
    }
    if (selectedActivity !== 'All') {
      const lastAct = new Date(client.lastActivityDate);
      const today = new Date('2026-06-25');
      const diffTime = Math.abs(today.getTime() - lastAct.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (selectedActivity === 'Within 7 Days' && diffDays > 7) return false;
      if (selectedActivity === '7 - 14 Days' && (diffDays <= 7 || diffDays > 14)) return false;
      if (selectedActivity === 'Over 14 Days' && diffDays <= 14) return false;
    }
    return true;
  });

  const resetFilters = () => {
    setSearchTerm('');
    setFamilySearchTerm('');
    setSelectedSegment('All');
    setSelectedAumRange('All');
    setSelectedProductHolding('All');
    setSelectedActivity('All');
    setSelectedPriority('All');
  };

  // Submit Call
  const handleCallSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!callForm.subject.trim()) return;
    onAddCall({
      id: `CALL-${Date.now().toString().slice(-4)}`,
      subject: callForm.subject,
      clientId: currentClient.id,
      clientName: currentClient.name,
      familyName: currentClient.familyName,
      callType: callForm.callType,
      date: callForm.date,
      time: callForm.time,
      duration: callForm.duration,
      purpose: callForm.purpose,
      notes: callForm.notes || 'Logged via Client 360 Workspace.',
      outcome: callForm.outcome || 'Logged successfully.',
      nextFollowUpDate: callForm.nextFollowUpDate,
      status: callForm.status
    });
    setActiveModal(null);
    setCallForm({
      subject: '',
      callType: 'Outgoing',
      date: '2026-06-25',
      time: '11:00 AM',
      duration: '15 mins',
      purpose: 'Portfolio Rebalancing Review',
      notes: '',
      outcome: '',
      nextFollowUpDate: '2026-06-30',
      status: 'Completed'
    });
  };

  // Submit Meeting
  const handleMeetingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!meetingForm.subject.trim()) return;
    onAddMeeting({
      id: `MEET-${Date.now().toString().slice(-4)}`,
      subject: meetingForm.subject,
      clientId: currentClient.id,
      clientName: currentClient.name,
      familyName: currentClient.familyName,
      date: meetingForm.date,
      startTime: meetingForm.startTime,
      endTime: meetingForm.endTime,
      locationMode: meetingForm.locationMode,
      attendees: meetingForm.attendees,
      agenda: meetingForm.agenda,
      notes: meetingForm.notes || 'Meeting logs scheduled.',
      outcome: meetingForm.outcome || 'Review pending.',
      followUpRequired: meetingForm.followUpRequired,
      followUpDate: meetingForm.followUpDate,
      status: meetingForm.status
    });
    setActiveModal(null);
    setMeetingForm({
      subject: '',
      date: '2026-06-25',
      startTime: '03:00 PM',
      endTime: '04:00 PM',
      locationMode: 'In-person',
      attendees: 'Amit Sharma',
      agenda: 'PMS Allocation Options discussion',
      notes: '',
      outcome: '',
      followUpRequired: true,
      followUpDate: '2026-07-02',
      status: 'Pending'
    });
  };

  // Submit Task
  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskForm.subject.trim()) return;
    onAddTask({
      id: `TASK-${Date.now().toString().slice(-4)}`,
      subject: taskForm.subject,
      clientId: currentClient.id,
      clientName: currentClient.name,
      familyName: currentClient.familyName,
      priority: taskForm.priority,
      dueDate: taskForm.dueDate,
      reminder: taskForm.reminder,
      description: taskForm.description || 'Task details logged.',
      status: 'Open',
      owner: taskForm.owner
    });
    setActiveModal(null);
    setTaskForm({
      subject: '',
      priority: 'High',
      dueDate: '2026-06-29',
      reminder: 'Email Reminder',
      description: '',
      status: 'Open',
      owner: 'Amit Sharma'
    });
  };

  // Submit Request Form
  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(requestForm.amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      alert('Please enter a valid amount in Crores (e.g. 1.00 for ₹1 Crore)');
      return;
    }
    
    onAddRequest({
      clientId: currentClient.id,
      clientName: currentClient.name,
      familyName: currentClient.familyName,
      type: requestForm.type,
      product: requestForm.product || 'ASK Golden Decade Portfolio',
      amount: parsedAmount
    });
    setActiveModal(null);
    setRequestForm({
      type: 'Redemption',
      product: '',
      amount: ''
    });
  };

  return (
    <div className="space-y-6" id="client-360-workspace">
      
      {/* Page Header and Client Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif text-slate-900 font-semibold tracking-tight">Client 360 View</h1>
          <p className="text-slate-500 text-xs mt-0.5">
            Single view representing Zoho CRM attributes, Outlook threads, and Wealth Spectrum accounts.
          </p>
        </div>

        {/* Client Selection Switcher with Directory toggle */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setShowSearchPanel(!showSearchPanel)}
            className={`flex items-center gap-1.5 px-3 py-1.5 border rounded-lg text-xs font-bold transition shadow-xs cursor-pointer ${
              showSearchPanel 
                ? 'bg-slate-900 text-brand-gold border-slate-900' 
                : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-300'
            }`}
          >
            <Search className="w-3.5 h-3.5" /> 
            {showSearchPanel ? 'Hide Search' : 'Search Directory'}
          </button>

          <label className="text-xs text-slate-500 font-bold font-mono hidden sm:inline">SELECT CLIENT:</label>
          <select
            value={currentClient.id}
            onChange={handleClientChange}
            className="px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-brand-gold shadow-sm cursor-pointer"
          >
            {clients.map(c => (
              <option key={c.id} value={c.id}>{c.name} ({c.familyName})</option>
            ))}
          </select>
        </div>
      </div>

      {/* Integrated Client Directory Search & Filters */}
      {showSearchPanel && (
        <div className="bg-slate-50 p-5 rounded-xl border border-slate-200/80 shadow-xs space-y-4 animate-slide-down">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <Search className="w-4 h-4 text-brand-gold" /> Client Directory Advanced Search
            </h3>
            <button 
              onClick={() => { setShowSearchPanel(false); resetFilters(); }}
              className="text-slate-400 hover:text-slate-650 text-xs font-semibold cursor-pointer"
            >
              Close Panel &times;
            </button>
          </div>

          <div className="flex flex-col lg:flex-row gap-4 text-xs">
            {/* Search inputs */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search Client Name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 hover:border-slate-300 rounded-lg text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-brand-gold transition shadow-3xs"
              />
            </div>

            <div className="relative w-full lg:w-60">
              <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search Family Unit Name..."
                value={familySearchTerm}
                onChange={(e) => setFamilySearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 hover:border-slate-300 rounded-lg text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-brand-gold transition shadow-3xs"
              />
            </div>

            <div className="flex gap-2">
              <button 
                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                className={`flex items-center gap-2 px-3 py-2 border rounded-lg text-xs font-bold transition cursor-pointer ${
                  showAdvancedFilters || selectedSegment !== 'All' || selectedPriority !== 'All'
                    ? 'bg-slate-900 border-slate-900 text-brand-gold'
                    : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}
              >
                Filters
              </button>
              {(searchTerm || familySearchTerm || selectedSegment !== 'All' || selectedAumRange !== 'All' || selectedProductHolding !== 'All' || selectedActivity !== 'All' || selectedPriority !== 'All') && (
                <button 
                  onClick={resetFilters}
                  className="px-2.5 py-2 border border-slate-200 bg-white hover:bg-slate-50 text-slate-500 font-semibold rounded-lg text-xs cursor-pointer"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          {showAdvancedFilters && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-3 border-t border-slate-200 text-xs">
              {/* Segment */}
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Segment</label>
                <select 
                  value={selectedSegment}
                  onChange={(e) => setSelectedSegment(e.target.value)}
                  className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg font-medium text-slate-800 cursor-pointer text-xs"
                >
                  <option value="All">All Segments</option>
                  <option value="HNI">HNI</option>
                  <option value="UHNI">UHNI</option>
                  <option value="Family Office">Family Office</option>
                </select>
              </div>

              {/* AUM Range */}
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">AUM Range</label>
                <select 
                  value={selectedAumRange}
                  onChange={(e) => setSelectedAumRange(e.target.value)}
                  className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg font-medium text-slate-800 cursor-pointer text-xs"
                >
                  <option value="All">All AUM Ranges</option>
                  <option value="Under 20Cr">Under ₹20 Cr</option>
                  <option value="20Cr - 40Cr">₹20 Cr - ₹40 Cr</option>
                  <option value="Over 40Cr">Over ₹40 Cr</option>
                </select>
              </div>

              {/* Product Holding */}
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Product Holding</label>
                <select 
                  value={selectedProductHolding}
                  onChange={(e) => setSelectedProductHolding(e.target.value)}
                  className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg font-medium text-slate-800 cursor-pointer text-xs"
                >
                  <option value="All">All PMS/AIFs</option>
                  <option value="PMS">Portfolio Management (PMS)</option>
                  <option value="AIF">Alternative Investments (AIF)</option>
                  <option value="Mutual Funds">Mutual Funds</option>
                </select>
              </div>

              {/* Last Activity */}
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Last Activity</label>
                <select 
                  value={selectedActivity}
                  onChange={(e) => setSelectedActivity(e.target.value)}
                  className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg font-medium text-slate-800 cursor-pointer text-xs"
                >
                  <option value="All">All Activities</option>
                  <option value="Within 7 Days">Within 7 Days</option>
                  <option value="7 - 14 Days">7 - 14 Days</option>
                  <option value="Over 14 Days">Over 14 Days</option>
                </select>
              </div>

              {/* Priority */}
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Priority</label>
                <select 
                  value={selectedPriority}
                  onChange={(e) => setSelectedPriority(e.target.value)}
                  className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg font-medium text-slate-800 cursor-pointer text-xs"
                >
                  <option value="All">All Priorities</option>
                  <option value="High">High Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="Low">Low Priority</option>
                </select>
              </div>
            </div>
          )}

          {/* Directory results */}
          <div className="bg-white rounded-lg border border-slate-200 max-h-60 overflow-y-auto shadow-2xs">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-500 uppercase tracking-wider sticky top-0 z-10">
                  <th className="py-2.5 px-4">Client Name</th>
                  <th className="py-2.5 px-4">Family Unit</th>
                  <th className="py-2.5 px-4">Segment</th>
                  <th className="py-2.5 px-4 text-right">AUM Value</th>
                  <th className="py-2.5 px-4 text-right">Portfolio Value</th>
                  <th className="py-2.5 px-4 text-center">Pending Tasks</th>
                  <th className="py-2.5 px-4 text-right pr-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                {filteredClientsForSearch.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-6 text-center text-slate-455">
                      No matching clients found in the directory search database.
                    </td>
                  </tr>
                ) : (
                  filteredClientsForSearch.map(client => (
                    <tr 
                      key={client.id} 
                      className={`hover:bg-slate-50/50 transition ${client.id === currentClient.id ? 'bg-[#C5A059]/5' : ''}`}
                    >
                      <td className="py-2.5 px-4">
                        <div className="font-serif font-bold text-slate-900">{client.name}</div>
                        <div className="text-[9px] text-slate-400 font-mono">ID: {client.id} | PAN: {client.pan}</div>
                      </td>
                      <td className="py-2.5 px-4 font-semibold text-slate-500">{client.familyName}</td>
                      <td className="py-2.5 px-4">
                        <span className={`px-1.5 py-0.2 rounded text-[9px] font-bold ${
                          client.segment === 'UHNI' ? 'bg-brand-gold/15 text-brand-gold' :
                          client.segment === 'Family Office' ? 'bg-slate-900 text-white' :
                          'bg-slate-100 text-slate-600'
                        }`}>
                          {client.segment}
                        </span>
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono font-bold text-slate-700">₹{client.aum.toFixed(2)} Cr</td>
                      <td className="py-2.5 px-4 text-right font-mono text-slate-500">₹{client.portfolioValue.toFixed(2)} Cr</td>
                      <td className="py-2.5 px-4 text-center">
                        <span className={`inline-block w-5 h-5 rounded-full text-[9px] font-bold font-mono flex items-center justify-center ${
                          client.pendingTaskCount > 0 ? 'bg-rose-100 text-rose-700 font-black' : 'bg-slate-100 text-slate-400'
                        }`}>
                          {client.pendingTaskCount}
                        </span>
                      </td>
                      <td className="py-2.5 px-4 text-right pr-4">
                        {client.id === currentClient.id ? (
                          <span className="text-[10px] bg-emerald-100 text-emerald-850 font-bold px-2 py-0.5 rounded border border-emerald-200">
                            Loaded
                          </span>
                        ) : (
                          <button
                            onClick={() => {
                              onSelectClient(client.id);
                              setShowSearchPanel(false);
                            }}
                            className="px-2.5 py-1 bg-slate-900 text-brand-gold hover:bg-slate-800 font-bold rounded text-[10px] transition cursor-pointer"
                          >
                            Load 360
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Grid: Profile Summary & Action Buttons */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: 4 Cols - Client Profile details & Contact Card */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Client KYC & Profile Card */}
          <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-3xs space-y-5 relative">
            <div className="absolute right-3 top-3">
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                currentClient.segment === 'UHNI' ? 'bg-brand-gold/15 text-brand-gold border border-brand-gold/20' :
                currentClient.segment === 'Family Office' ? 'bg-slate-900 text-white' :
                'bg-slate-100 text-slate-700'
              }`}>
                {currentClient.segment}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-slate-900 text-[#C5A059] flex items-center justify-center font-serif text-lg font-bold">
                {currentClient.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h2 className="text-lg font-serif font-semibold text-slate-900 leading-none">{currentClient.name}</h2>
                <span className="text-[10px] text-slate-400 font-mono block mt-1">PAN: {currentClient.pan}</span>
              </div>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-slate-100 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400 font-medium">Risk Suitability Profile</span>
                <span className="font-semibold text-slate-800">{currentClient.riskProfile}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-medium">Mapped Relationship Manager</span>
                <span className="font-semibold text-slate-800">{currentClient.rm}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-medium">Family Umbrella Unit</span>
                <button 
                  onClick={() => onNavigate('family360')}
                  className="font-bold text-brand-gold hover:underline cursor-pointer"
                >
                  {currentClient.familyName}
                </button>
              </div>
            </div>

            {/* Contact details */}
            <div className="space-y-2.5 pt-3 border-t border-slate-100 text-xs">
              <div className="flex items-center gap-2 text-slate-650">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span className="truncate">{currentClient.email}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-650">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>{currentClient.phone}</span>
              </div>
            </div>

            <div className="text-[10px] text-slate-400 font-mono bg-slate-50 p-2.5 rounded text-center border border-slate-200/50">
              Account Handshake: <span className="text-emerald-600 font-bold">ACTIVE ZOHO_CRM SYNC</span>
            </div>
          </div>

          {/* Action Buttons Hub */}
          <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-3xs space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">RM Activities Dispatch</h3>
            
            <button 
              onClick={() => setActiveModal('call')}
              className="w-full flex items-center justify-between p-3 text-left bg-slate-50 hover:bg-slate-100 rounded-lg text-xs font-semibold text-slate-850 border border-slate-200/60 transition group cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-slate-500 group-hover:text-brand-gold animate-pulse" /> Log Client Call
              </span>
              <FileCheck className="w-3.5 h-3.5 text-slate-400" />
            </button>

            <button 
              onClick={() => setActiveModal('meeting')}
              className="w-full flex items-center justify-between p-3 text-left bg-slate-50 hover:bg-slate-100 rounded-lg text-xs font-semibold text-slate-855 border border-slate-200/60 transition group cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-500 group-hover:text-brand-gold" /> Schedule Meeting
              </span>
              <FileCheck className="w-3.5 h-3.5 text-slate-400" />
            </button>

            <button 
              onClick={() => setActiveModal('task')}
              className="w-full flex items-center justify-between p-3 text-left bg-slate-50 hover:bg-slate-100 rounded-lg text-xs font-semibold text-slate-855 border border-slate-200/60 transition group cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-slate-500 group-hover:text-brand-gold" /> Create CRM Task
              </span>
              <FileCheck className="w-3.5 h-3.5 text-slate-400" />
            </button>

            <div className="border-t border-slate-100 pt-2 space-y-2">
              <button 
                onClick={() => setActiveModal('redemption')}
                className="w-full flex items-center justify-between p-3 text-left bg-rose-50/50 hover:bg-rose-50 rounded-lg text-xs font-semibold text-slate-855 border border-rose-100/60 transition group cursor-pointer"
              >
                <span className="flex items-center gap-2 text-rose-800">
                  <FilePlus className="w-4 h-4 text-rose-500" /> Draft Redemption Request
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-rose-450" />
              </button>

              <button 
                onClick={() => setActiveModal('investment')}
                className="w-full flex items-center justify-between p-3 text-left bg-emerald-50/50 hover:bg-emerald-50 rounded-lg text-xs font-semibold text-slate-855 border border-emerald-100/60 transition group cursor-pointer"
              >
                <span className="flex items-center gap-2 text-emerald-800">
                  <PlusCircle className="w-4 h-4 text-emerald-500" /> Draft PMS Allocation
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-emerald-450" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: 8 Cols - Wealth summary, pending requests, activities list */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Toast notifications if active */}
          {toast && (
            <div className={`p-3 rounded-lg border flex items-center gap-2 text-xs font-bold font-sans animate-fade-in shrink-0 ${
              toast.type === 'success' ? 'bg-emerald-50 text-emerald-800 border-emerald-100' : 'bg-slate-50 text-slate-800 border-slate-200'
            }`}>
              <Check className="w-4 h-4 shrink-0 text-emerald-600" />
              <span>{toast.message}</span>
            </div>
          )}

          {/* Horizontal Tabs Header */}
          <div className="flex border-b border-slate-200 bg-white p-1 rounded-lg shadow-3xs">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex-1 py-2.5 px-3 text-xs font-bold rounded-md transition cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'overview'
                  ? 'bg-slate-900 text-white font-bold'
                  : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <FileText className="w-3.5 h-3.5" /> Overview
            </button>
            <button
              onClick={() => setActiveTab('activities')}
              className={`flex-1 py-2.5 px-3 text-xs font-bold rounded-md transition cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'activities'
                  ? 'bg-slate-900 text-white font-bold'
                  : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" /> Activities
            </button>
            <button
              onClick={() => setActiveTab('portfolio')}
              className={`flex-1 py-2.5 px-3 text-xs font-bold rounded-md transition cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'portfolio'
                  ? 'bg-slate-900 text-white font-bold'
                  : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" /> Portfolio
            </button>
            <button
              onClick={() => setActiveTab('requests')}
              className={`flex-1 py-2.5 px-3 text-xs font-bold rounded-md transition cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'requests'
                  ? 'bg-slate-900 text-white font-bold'
                  : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <RefreshCw className="w-3.5 h-3.5" /> Requests
            </button>
            <button
              onClick={() => setActiveTab('emails')}
              className={`flex-1 py-2.5 px-3 text-xs font-bold rounded-md transition cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'emails'
                  ? 'bg-slate-900 text-white font-bold'
                  : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <Mail className="w-3.5 h-3.5" /> Client Emails
              <span className={`font-mono text-[9px] px-1.5 py-0.2 rounded-full font-bold ml-1 ${
                activeTab === 'emails' ? 'bg-[#C5A059] text-slate-950' : 'bg-red-500 text-white'
              }`}>
                {clientEmails.filter(e => e.clientId === currentClient.id && e.status === 'Received').length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('cases')}
              className={`flex-1 py-2.5 px-3 text-xs font-bold rounded-md transition cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'cases'
                  ? 'bg-slate-900 text-white font-bold'
                  : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <Database className="w-3.5 h-3.5 text-brand-gold" /> Zoho Desk Cases
              <span className={`font-mono text-[9px] px-1.5 py-0.2 rounded-full font-bold ml-1 ${
                activeTab === 'cases' ? 'bg-[#C5A059] text-slate-950' : 'bg-slate-100 text-slate-500'
              }`}>
                {deskCases.filter(c => c.entityId === currentClient.id).length}
              </span>
            </button>
          </div>

          {/* Tab View: Overview */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Financial indicators summary */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2 font-serif border-b border-slate-100 pb-2">
                  <Briefcase className="w-4 h-4 text-slate-700" />
                  Portfolio Wealth Summary (Ledger Integration)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200/60">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Capital Invested</span>
                    <span className="text-lg font-serif font-bold text-slate-800">₹{totalInvested.toFixed(2)} Cr</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Current Valuation</span>
                    <span className="text-lg font-serif font-bold text-slate-900">₹{totalCurrent.toFixed(2)} Cr</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Gain / Loss Performance</span>
                    <span className="text-lg font-serif font-bold text-emerald-600 flex items-center gap-0.5">
                      +₹{(totalCurrent - totalInvested).toFixed(2)} Cr (+{totalGainPct.toFixed(1)}%)
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Pipeline and Timeline Stack */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Active Pipelines Mini */}
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2 flex items-center justify-between">
                    <span>Active Transaction Pipeline</span>
                    <span className="text-slate-800 font-mono font-bold">({clientRequests.length})</span>
                  </h4>
                  <div className="space-y-3">
                    {clientRequests.length === 0 ? (
                      <p className="text-slate-400 text-xs py-2 text-center">No active transaction pipelines recorded.</p>
                    ) : (
                      clientRequests.slice(0, 2).map(req => (
                        <div key={req.id} className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs space-y-1">
                          <div className="flex justify-between items-center text-[9px] font-mono">
                            <span className="font-bold text-slate-500">{req.id}</span>
                            <span className={`px-1 rounded font-bold uppercase ${req.type === 'Redemption' ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700'}`}>{req.type}</span>
                          </div>
                          <div className="font-bold text-slate-800 truncate">{req.product}</div>
                          <div className="flex justify-between font-mono pt-1 text-slate-600 font-bold">
                            <span>₹{req.amount.toFixed(2)} Cr</span>
                            <span className="text-[9.5px] uppercase">{req.status}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Engagement Log Timeline Mini */}
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">
                    Recent Engagement Log
                  </h4>
                  <div className="relative border-l-2 border-slate-200 pl-3 space-y-3 ml-1">
                    {clientMeetings.length === 0 && clientCalls.length === 0 ? (
                      <p className="text-xs text-slate-400">No active engagement logs found.</p>
                    ) : (
                      [...clientMeetings, ...clientCalls].slice(0, 2).map((item, idx) => (
                        <div key={idx} className="relative space-y-0.5 text-xs">
                          <div className="absolute -left-[17px] top-1 w-2 h-2 rounded-full bg-[#C5A059]"></div>
                          <div className="flex justify-between text-slate-850 font-bold">
                            <span className="truncate max-w-[120px] block">{item.subject}</span>
                            <span className="text-[9px] text-slate-400 font-mono shrink-0">{item.date}</span>
                          </div>
                          <p className="text-[10.5px] text-slate-500 line-clamp-1">{(item as any).agenda || (item as any).notes}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab View: Activities */}
          {activeTab === 'activities' && (
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2 font-serif border-b border-slate-100 pb-2">
                <Calendar className="w-4 h-4 text-brand-gold" />
                Engagement Log Timeline (Outlook Calendar, Calls & MOMs)
              </h3>

              <div className="relative border-l-2 border-slate-200 pl-4 space-y-4 ml-1">
                {clientMeetings.length === 0 && clientCalls.length === 0 ? (
                  <p className="text-xs text-slate-400 py-2">No active engagement logs found in Zoho CRM.</p>
                ) : (
                  <>
                    {/* Render meetings */}
                    {clientMeetings.map(meet => (
                      <div key={meet.id} className="relative space-y-1 text-xs">
                        <div className="absolute -left-[21px] top-1 w-2 h-2 rounded-full bg-slate-900 ring-4 ring-white"></div>
                        <div className="flex justify-between text-slate-800 font-bold">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-brand-gold" />
                            Meeting: {meet.subject}
                          </span>
                          <span className="text-[10px] text-slate-400 font-normal font-mono">{meet.date}</span>
                        </div>
                        <p className="text-slate-600">{meet.agenda || 'Discussion of portfolio yields and asset distribution.'}</p>
                        <div className="text-[10px] text-slate-400 font-mono">
                          Mode: <span className="text-slate-500 font-semibold">{meet.locationMode}</span> • Status: <span className="text-slate-500 font-semibold">{meet.status}</span>
                        </div>
                      </div>
                    ))}

                    {/* Render calls */}
                    {clientCalls.map(call => (
                      <div key={call.id} className="relative space-y-1 text-xs">
                        <div className="absolute -left-[21px] top-1 w-2 h-2 rounded-full bg-slate-500 ring-4 ring-white"></div>
                        <div className="flex justify-between text-slate-850 font-bold">
                          <span className="flex items-center gap-1">
                            <PhoneCall className="w-3.5 h-3.5 text-sky-600" />
                            Call: {call.subject}
                          </span>
                          <span className="text-[10px] text-slate-400 font-normal font-mono">{call.date}</span>
                        </div>
                        <p className="text-slate-600">{call.notes}</p>
                        <div className="text-[10px] text-slate-450 font-mono">
                          Purpose: <span className="text-slate-500 font-semibold">{call.purpose}</span> • Outcome: <span className="text-slate-500 font-semibold">{call.outcome}</span>
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </div>
            </div>
          )}

          {/* Tab View: Portfolio */}
          {activeTab === 'portfolio' && (
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2 font-serif border-b border-slate-100 pb-2">
                <Briefcase className="w-4 h-4 text-slate-700" />
                Wealth Spectrum PMS Holdings Ledger
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200/60 mb-2">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Capital Invested</span>
                  <span className="text-lg font-serif font-bold text-slate-800">₹{totalInvested.toFixed(2)} Cr</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Current Value</span>
                  <span className="text-lg font-serif font-bold text-slate-900">₹{totalCurrent.toFixed(2)} Cr</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Current Performance Gain</span>
                  <span className="text-lg font-serif font-bold text-emerald-600 font-mono">+{totalGainPct.toFixed(1)}%</span>
                </div>
              </div>

              {/* Micro Holdings grid */}
              <div className="space-y-2 pt-2">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Full Product holdings Breakdown</span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                  {portfolio.map((item, idx) => (
                    <div key={idx} className="p-4 bg-slate-50/50 border border-slate-200 rounded-xl flex flex-col justify-between space-y-2 text-xs hover:border-brand-gold transition">
                      <div className="font-bold text-slate-900 font-serif text-sm">{item.productName}</div>
                      <div className="flex justify-between font-mono text-[11px] text-slate-500 border-t border-slate-100 pt-2 mt-2">
                        <span>Invested: ₹{item.amountInvested.toFixed(2)} Cr</span>
                        <span className="font-bold text-slate-900">MV: ₹{item.currentValue.toFixed(2)} Cr</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab View: Requests */}
          {activeTab === 'requests' && (
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2 font-serif border-b border-slate-100 pb-2">
                <RefreshCw className="w-4 h-4 text-emerald-600" />
                Active Transaction Pipeline & compliance Checks
              </h3>

              <div className="space-y-3">
                {clientRequests.length === 0 ? (
                  <p className="text-slate-400 text-xs py-4 text-center">No active transaction pipelines recorded.</p>
                ) : (
                  clientRequests.map(req => (
                    <div key={req.id} className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs hover:border-emerald-200 transition">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-slate-500">{req.id}</span>
                          <span className={`px-2 py-0.5 rounded font-mono font-bold text-[9px] uppercase ${
                            req.type === 'Redemption' ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700'
                          }`}>{req.type}</span>
                        </div>
                        <div className="font-bold text-slate-800 text-sm font-serif">{req.product}</div>
                      </div>
                      <div className="flex sm:flex-col items-end gap-2 text-right">
                        <div className="font-bold font-mono text-slate-900 text-sm">₹{req.amount.toFixed(2)} Cr</div>
                        <span className="text-[10px] font-mono text-amber-600 font-bold uppercase bg-amber-50 px-1.5 py-0.5 rounded border border-amber-100">
                          {req.status}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
              
              <div className="text-[10px] text-slate-400 italic bg-stone-50 p-2.5 rounded border border-stone-150 text-center font-sans">
                Note: Transaction processing and compliance authorizations are managed via the dedicated operations desk outside of this RM Experience layer.
              </div>
            </div>
          )}

          {/* Tab View: Client Emails */}
          {activeTab === 'emails' && (
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
              
              {/* Header block with compose button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2 font-serif">
                  <Mail className="w-4 h-4 text-[#C5A059]" />
                  Outlook Client Email History ({clientEmails.filter(e => e.clientId === currentClient.id).length})
                </h3>
                <button
                  onClick={() => {
                    setClientComposeSubject('');
                    setClientComposeBody('');
                    setShowClientCompose(true);
                  }}
                  className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-brand-gold text-xs font-bold rounded-lg transition flex items-center gap-1.5 shadow-3xs cursor-pointer shrink-0"
                >
                  <PlusCircle className="w-3.5 h-3.5" /> Compose Email
                </button>
              </div>

              {/* Search and filter toolbar */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200/60 text-xs">
                {/* Search field */}
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    value={emailSearch}
                    onChange={(e) => setEmailSearch(e.target.value)}
                    placeholder="Search client email history..."
                    className="w-full bg-white border border-slate-250 rounded-md p-1.5 pl-8 text-slate-800 font-semibold focus:outline-none focus:ring-1 focus:ring-brand-gold font-sans"
                  />
                </div>

                {/* Sent / Received Filter */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase shrink-0">Type:</span>
                  <select
                    value={emailFilterStatus}
                    onChange={(e) => setEmailFilterStatus(e.target.value as any)}
                    className="w-full bg-white border border-slate-250 rounded-md p-1.5 text-slate-700 font-bold focus:outline-none focus:ring-1 focus:ring-brand-gold cursor-pointer"
                  >
                    <option value="All">All Mail</option>
                    <option value="Received">Received (Inbox)</option>
                    <option value="Sent">Sent (Outbox)</option>
                  </select>
                </div>

                {/* Date Filter */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase shrink-0">Date:</span>
                  <select
                    value={emailFilterDate}
                    onChange={(e) => setEmailFilterDate(e.target.value as any)}
                    className="w-full bg-white border border-slate-250 rounded-md p-1.5 text-slate-700 font-bold focus:outline-none focus:ring-1 focus:ring-brand-gold cursor-pointer"
                  >
                    <option value="All">All Time</option>
                    <option value="Today">Today</option>
                    <option value="7days">Last 7 Days</option>
                    <option value="30days">Last 30 Days</option>
                  </select>
                </div>
              </div>

              {/* Emails List */}
              <div className="space-y-4 pt-1">
                {clientEmails
                  .filter(em => em.clientId === currentClient.id)
                  .filter(em => {
                    const matchesSearch = em.subject.toLowerCase().includes(emailSearch.toLowerCase()) || 
                                          em.body.toLowerCase().includes(emailSearch.toLowerCase());
                    const matchesStatus = emailFilterStatus === 'All' || em.status === emailFilterStatus;
                    return matchesSearch && matchesStatus;
                  })
                  .length === 0 ? (
                    <div className="text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-200 text-slate-400 text-xs">
                      No emails match the selected filters or search queries.
                    </div>
                  ) : (
                    clientEmails
                      .filter(em => em.clientId === currentClient.id)
                      .filter(em => {
                        const matchesSearch = em.subject.toLowerCase().includes(emailSearch.toLowerCase()) || 
                                              em.body.toLowerCase().includes(emailSearch.toLowerCase());
                        const matchesStatus = emailFilterStatus === 'All' || em.status === emailFilterStatus;
                        return matchesSearch && matchesStatus;
                      })
                      .map(em => (
                        <div key={em.id} className="p-4 bg-white rounded-xl border border-slate-200 shadow-3xs hover:border-slate-350 transition relative space-y-3">
                          
                          {/* Subject Header Block */}
                          <div className="flex items-start justify-between gap-2">
                            <div className="space-y-1">
                              <h4 className="text-xs font-bold font-serif text-slate-900">{em.subject}</h4>
                              <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-400 font-mono">
                                <span>From: <strong className="text-slate-600">{em.from}</strong></span>
                                <span>•</span>
                                <span>To: <strong className="text-slate-600">{em.to}</strong></span>
                              </div>
                            </div>

                            <div className="flex flex-col items-end gap-1 shrink-0">
                              <div className="flex items-center gap-1.5">
                                {em.linkedActivityId && (
                                  <span className="bg-emerald-50 text-emerald-800 font-bold border border-emerald-100 rounded px-1.5 py-0.2 font-mono text-[8px] uppercase">
                                    Linked to CRM
                                  </span>
                                )}
                                <span className={`px-1.5 py-0.2 rounded font-mono font-bold text-[9px] uppercase border ${
                                  em.status === 'Sent' ? 'bg-indigo-50 text-indigo-700 border-indigo-100' :
                                  'bg-emerald-50 text-emerald-700 border-emerald-100'
                                }`}>{em.status}</span>
                              </div>
                              <span className="text-[10px] text-slate-400 font-mono">{em.date}</span>
                            </div>
                          </div>

                          {/* Body Text */}
                          <p className="text-xs text-slate-650 leading-relaxed font-sans bg-slate-50/50 p-3 rounded-lg border border-slate-100 whitespace-pre-wrap">
                            {em.body}
                          </p>

                          {/* Attachment Preview section */}
                          {em.hasAttachment && (
                            <div className="flex items-center justify-between bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 text-xs">
                              <div className="flex items-center gap-2 text-slate-700 font-semibold">
                                <Paperclip className="w-4 h-4 text-slate-400" />
                                <span>{em.attachmentName}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-mono text-slate-400 uppercase">PDF File (1.4MB)</span>
                                <span className="text-slate-200">|</span>
                                <button
                                  onClick={() => {
                                    alert(`Opening attachment preview for: ${em.attachmentName}\nDownloading securely via Outlook attachments...`);
                                  }}
                                  className="text-[11px] font-bold text-[#C5A059] hover:underline cursor-pointer"
                                >
                                  Preview File
                                </button>
                              </div>
                            </div>
                          )}

                          {/* Replies / CRM Actions */}
                          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-150/40">
                            <div className="flex gap-2">
                              <button
                                onClick={() => {
                                  setClientComposeSubject(`RE: ${em.subject}`);
                                  setClientComposeBody(`\n\nOn ${em.date}, ${em.from} wrote:\n> ` + em.body.split('\n').join('\n> '));
                                  setShowClientCompose(true);
                                }}
                                className="text-[11px] text-slate-500 hover:text-[#C5A059] font-bold transition flex items-center gap-1 cursor-pointer"
                              >
                                <CornerUpLeft className="w-3 h-3" /> Reply
                              </button>
                              <button
                                onClick={() => {
                                  setClientComposeSubject(`FWD: ${em.subject}`);
                                  setClientComposeBody(`\n\n---------- Forwarded message ---------\nFrom: ${em.from}\nDate: ${em.date}\nSubject: ${em.subject}\n\n` + em.body);
                                  setShowClientCompose(true);
                                }}
                                className="text-[11px] text-slate-500 hover:text-[#C5A059] font-bold transition flex items-center gap-1 cursor-pointer"
                              >
                                <ArrowRight className="w-3 h-3" /> Forward
                              </button>
                            </div>

                            {/* Link Email to CRM Activity */}
                            <button
                              onClick={() => handleLinkEmailToActivity(em.id)}
                              disabled={!!em.linkedActivityId}
                              className={`px-3 py-1 text-[10.5px] rounded font-bold transition flex items-center gap-1 cursor-pointer ${
                                em.linkedActivityId
                                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-100 cursor-not-allowed'
                                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
                              }`}
                            >
                              <Check className="w-3.5 h-3.5" />
                              {em.linkedActivityId ? 'Linked to CRM' : 'Link email to activity'}
                            </button>
                          </div>

                        </div>
                      ))
                  )}
              </div>

            </div>
          )}

          {/* Tab View: Zoho Desk Cases */}
          {activeTab === 'cases' && (
            <div className="space-y-6 animate-fade-in" id="zoho-desk-cases-view">
              
              {/* Action Bar */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                    <Database className="w-4 h-4 text-brand-gold" /> Zoho Desk Synchronization
                  </h3>
                  <p className="text-slate-500 text-[11px]">
                    Track and manage real-time technical operations, bank-KYC disputes, and trade resolution tickets.
                  </p>
                </div>

                <button
                  onClick={() => setShowCaseModal(true)}
                  className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 text-brand-gold hover:bg-slate-800 text-xs font-bold rounded-lg transition shadow-xs cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4" /> Create Zoho Desk Case
                </button>
              </div>

              {/* Cases List */}
              <div className="space-y-4">
                {deskCases.filter(c => c.entityId === currentClient.id).length === 0 ? (
                  <div className="bg-white p-8 text-center border border-slate-200 rounded-xl space-y-2">
                    <Database className="w-10 h-10 text-slate-305 mx-auto text-slate-300" />
                    <h4 className="text-xs font-bold text-slate-705 uppercase text-slate-700">No active cases</h4>
                    <p className="text-slate-505 text-xs max-w-sm mx-auto text-slate-500">
                      All support and operations tickets for {currentClient.name} are fully resolved or haven't been initiated.
                    </p>
                  </div>
                ) : (
                  deskCases
                    .filter(c => c.entityId === currentClient.id)
                    .map(c => (
                      <div key={c.id} className="p-5 bg-white rounded-xl border border-slate-200 shadow-3xs hover:border-slate-350 transition space-y-3.5">
                        
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-750 px-2 py-0.5 rounded border border-slate-200/60">
                                {c.id}
                              </span>
                              <span className={`px-2 py-0.5 rounded text-[9px] font-bold font-mono uppercase ${
                                c.priority === 'High' ? 'bg-rose-50 text-rose-700 border border-rose-100' :
                                c.priority === 'Medium' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                                'bg-slate-50 text-slate-600 border border-slate-100'
                              }`}>
                                {c.priority} Priority
                              </span>
                              <span className={`px-2 py-0.5 rounded text-[9px] font-bold font-mono uppercase ${
                                c.status === 'Resolved' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                                c.status === 'In Progress' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                                'bg-indigo-50 text-indigo-700 border border-indigo-100'
                              }`}>
                                {c.status}
                              </span>
                            </div>
                            <h4 className="font-serif font-bold text-slate-900 text-sm mt-1">{c.subject}</h4>
                          </div>

                          <div className="text-right text-[10px] font-mono text-slate-400 shrink-0">
                            <div>Raised on {c.createdAt}</div>
                            <div className="text-slate-500 font-medium mt-0.5">Channel: {c.ticketChannel}</div>
                          </div>
                        </div>

                        <p className="text-xs text-slate-650 leading-relaxed font-sans bg-slate-50 p-3 rounded-lg border border-slate-100">
                          {c.description}
                        </p>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                          <span className="text-[10px] text-slate-450 font-bold font-mono uppercase tracking-wider block">
                            Category: <span className="text-slate-700">{c.category}</span>
                          </span>

                          <div className="flex gap-2">
                            {c.status !== 'Resolved' && (
                              <button
                                onClick={() => {
                                  onAddDeskCase({
                                    ...c,
                                    status: 'Resolved'
                                  });
                                }}
                                className="px-3 py-1 bg-emerald-50 text-emerald-850 border border-emerald-100 hover:bg-emerald-100 font-bold rounded text-[10px] transition cursor-pointer"
                              >
                                Mark Resolved
                              </button>
                            )}
                            <button
                              onClick={() => {
                                alert(`Zoho Desk API Sync: Ticket ${c.id} is mapped to agent 'Siddharth Roy' at ASK Ops. Latest SLA Status: WITHIN TARGET RESPONSE TIME.`);
                              }}
                              className="px-3 py-1 bg-slate-50 text-slate-750 border border-slate-200 hover:bg-slate-100 font-bold rounded text-[10px] transition cursor-pointer"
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

      </div>

      {/* Dynamic Popups / Inline Modal Forms */}
      {activeModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-xl border border-slate-200 max-w-md w-full p-6 shadow-2xl relative space-y-4 animate-scale-up">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-serif font-bold text-slate-950 text-base flex items-center gap-2">
                {activeModal === 'call' && <><PhoneCall className="w-5 h-5 text-brand-gold" /> Log Client Call</>}
                {activeModal === 'meeting' && <><Calendar className="w-5 h-5 text-brand-gold" /> Schedule Meeting</>}
                {activeModal === 'task' && <><CheckSquare className="w-5 h-5 text-brand-gold" /> Create Relationship Task</>}
                {activeModal === 'redemption' && <><FilePlus className="w-5 h-5 text-rose-500" /> Create Redemption Request</>}
                {activeModal === 'investment' && <><PlusCircle className="w-5 h-5 text-emerald-500" /> Create Investment Request</>}
              </h3>
              <button 
                onClick={() => setActiveModal(null)}
                className="text-slate-400 hover:text-slate-600 font-bold text-lg p-1 cursor-pointer"
              >
                &times;
              </button>
            </div>

            {/* FORM 1: Logging Call */}
            {activeModal === 'call' && (
              <form onSubmit={handleCallSubmit} className="space-y-4 text-xs font-sans">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Call Subject / Topic</label>
                  <input 
                    type="text"
                    required
                    value={callForm.subject}
                    onChange={(e) => setCallForm({...callForm, subject: e.target.value})}
                    placeholder="e.g. Discuss yield rebalancing options"
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Call Direction</label>
                    <select 
                      value={callForm.callType}
                      onChange={(e) => setCallForm({...callForm, callType: e.target.value as any})}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                    >
                      <option value="Outgoing">Outgoing</option>
                      <option value="Incoming">Incoming</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Call Date</label>
                    <input 
                      type="date"
                      value={callForm.date}
                      onChange={(e) => setCallForm({...callForm, date: e.target.value})}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Discussion Notes</label>
                  <textarea 
                    rows={3}
                    placeholder="Provide a summary of the discussions conducted..."
                    value={callForm.notes}
                    onChange={(e) => setCallForm({...callForm, notes: e.target.value})}
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-lg transition"
                >
                  Log Outgoing Call in Zoho CRM
                </button>
              </form>
            )}

            {/* FORM 2: Scheduling Meeting */}
            {activeModal === 'meeting' && (
              <form onSubmit={handleMeetingSubmit} className="space-y-4 text-xs font-sans">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Meeting Subject</label>
                  <input 
                    type="text"
                    required
                    value={meetingForm.subject}
                    onChange={(e) => setMeetingForm({...meetingForm, subject: e.target.value})}
                    placeholder="e.g. Allocation advisory review"
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Meeting Mode</label>
                    <input 
                      type="text"
                      value={meetingForm.locationMode}
                      onChange={(e) => setMeetingForm({...meetingForm, locationMode: e.target.value})}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Meeting Date</label>
                    <input 
                      type="date"
                      value={meetingForm.date}
                      onChange={(e) => setMeetingForm({...meetingForm, date: e.target.value})}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 font-mono text-[11px]"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Meeting Agenda</label>
                  <input 
                    type="text"
                    value={meetingForm.agenda}
                    onChange={(e) => setMeetingForm({...meetingForm, agenda: e.target.value})}
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-lg transition"
                >
                  Schedule Outlook Meeting & Sync
                </button>
              </form>
            )}

            {/* FORM 3: Creating CRM Task */}
            {activeModal === 'task' && (
              <form onSubmit={handleTaskSubmit} className="space-y-4 text-xs font-sans">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Task Subject</label>
                  <input 
                    type="text"
                    required
                    value={taskForm.subject}
                    onChange={(e) => setTaskForm({...taskForm, subject: e.target.value})}
                    placeholder="e.g. Courier updated scheme documents"
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Priority</label>
                    <select 
                      value={taskForm.priority}
                      onChange={(e) => setTaskForm({...taskForm, priority: e.target.value as any})}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                    >
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Due Date</label>
                    <input 
                      type="date"
                      value={taskForm.dueDate}
                      onChange={(e) => setTaskForm({...taskForm, dueDate: e.target.value})}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 font-mono text-[11px]"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Task Description</label>
                  <textarea 
                    rows={3}
                    placeholder="Provide description..."
                    value={taskForm.description}
                    onChange={(e) => setTaskForm({...taskForm, description: e.target.value})}
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-lg transition"
                >
                  Create Task in Zoho CRM
                </button>
              </form>
            )}

            {/* FORM 4 & 5: Transactions (Redemption & Investment) */}
            {(activeModal === 'redemption' || activeModal === 'investment') && (
              <form onSubmit={handleRequestSubmit} className="space-y-4 text-xs font-sans">
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-1 font-mono">
                  <div className="font-bold text-slate-800">Target Client Relationship</div>
                  <div>Name: <span className="font-bold text-[#C5A059]">{currentClient.name}</span></div>
                  <div>Account: <span className="font-bold">{currentClient.familyName}</span></div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">PMS / AIF Scheme Selector</label>
                  <select 
                    value={requestForm.product}
                    onChange={(e) => setRequestForm({...requestForm, product: e.target.value})}
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 focus:outline-none"
                    required
                  >
                    <option value="">-- Choose Account Holding --</option>
                    {portfolio.map(h => (
                      <option key={h.productName} value={h.productName}>{h.productName}</option>
                    ))}
                    <option value="ASK Golden Decade Portfolio (PMS)">ASK Golden Decade Portfolio (PMS)</option>
                    <option value="ASK India Select Portfolio (PMS)">ASK India Select Portfolio (PMS)</option>
                    <option value="ASK Real Estate Fund II (AIF)">ASK Real Estate Fund II (AIF)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Capital Allocation (in Crores INR)</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      step="0.01"
                      placeholder="e.g. 1.00 for ₹1 Crore, 0.50 for ₹50 Lakhs"
                      value={requestForm.amount}
                      onChange={(e) => setRequestForm({...requestForm, amount: e.target.value, type: activeModal === 'redemption' ? 'Redemption' : 'Additional Investment'})}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 pr-16"
                      required
                    />
                    <span className="absolute right-3 top-2 font-mono font-bold text-slate-400 text-[10px]">CRORE</span>
                  </div>
                </div>

                <div className="space-y-2 bg-amber-50/50 p-2.5 rounded border border-amber-100 text-[10px] text-slate-600 leading-relaxed font-sans">
                  <div className="font-bold text-slate-800 uppercase tracking-tight">Handshake compliance notice:</div>
                  <div>Upon RM request submission, operations desk outside of this layer triggers documentation check on Azure/Zoho.</div>
                </div>

                <button 
                  type="submit" 
                  className={`w-full text-white font-bold py-2.5 rounded-lg transition ${
                    activeModal === 'redemption' ? 'bg-rose-600 hover:bg-rose-750' : 'bg-emerald-600 hover:bg-emerald-750'
                  }`}
                >
                  Log Draft {activeModal === 'redemption' ? 'Redemption' : 'Allocation'} request
                </button>
              </form>
            )}

          </div>
        </div>
      )}

      {/* Compose Client Email Modal */}
      {showClientCompose && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-xl border border-slate-200 shadow-2xl w-full max-w-lg p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#C5A059]" />
                <h3 className="font-serif font-bold text-slate-900 text-sm">Compose Email to {currentClient.name}</h3>
              </div>
              <button 
                onClick={() => setShowClientCompose(false)}
                className="text-slate-400 hover:text-slate-600 text-lg cursor-pointer font-bold"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSendClientComposeEmail} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-500 block">Recipient (To)</label>
                <input 
                  type="text" 
                  disabled
                  value={`${currentClient.name} <${currentClient.email}>`}
                  className="w-full bg-slate-100 border border-slate-200 rounded-lg p-2.5 font-semibold text-slate-500 cursor-not-allowed"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-500 block">Subject *</label>
                <input 
                  type="text" 
                  required
                  value={clientComposeSubject}
                  onChange={(e) => setClientComposeSubject(e.target.value)}
                  placeholder="e.g. ASK Portfolio Update Scenario Analysis" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-semibold text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-[#C5A059]"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-500 block">Message Body *</label>
                <textarea 
                  required
                  value={clientComposeBody}
                  onChange={(e) => setClientComposeBody(e.target.value)}
                  placeholder="Dear client,..." 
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
                    onClick={() => setShowClientCompose(false)}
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

      {/* Zoho Desk Case Creation Modal */}
      {showCaseModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-xl border border-slate-200 max-w-lg w-full p-6 shadow-2xl relative space-y-4 animate-scale-up text-xs">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-serif font-bold text-slate-950 text-base flex items-center gap-2">
                <Database className="w-5 h-5 text-brand-gold animate-pulse" /> Raise Zoho Desk Ticket
              </h3>
              <button 
                onClick={() => setShowCaseModal(false)}
                className="text-slate-400 hover:text-slate-655 font-bold text-lg p-1 cursor-pointer"
              >
                &times;
              </button>
            </div>

            <div className="bg-amber-50 p-3 rounded-lg border border-amber-100/70 text-amber-900 text-[11px] leading-relaxed">
              <strong>Zoho Desk Integration active:</strong> Raising this ticket will automatically syndicate the issue with the centralized ASK operations & back-office support desk under live SLAs.
            </div>

            <form onSubmit={handleCaseSubmit} className="space-y-4 font-sans">
              
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Associated Client</label>
                  <input 
                    type="text" 
                    disabled 
                    value={`${currentClient.name} (${currentClient.id})`}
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
                    <option value="Portfolio Query">Portfolio Query</option>
                    <option value="KYC Dispute">KYC Dispute</option>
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
                  placeholder="e.g. Discrepancy in ASK IEP PMS monthly payout credit"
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

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  LayoutDashboard, Users, Network, UserSquare, Briefcase, 
  CalendarDays, ClipboardList, TrendingUp, CheckSquare, Bell, 
  FilePieChart, ShieldAlert, Award, LogOut, CheckCircle, Database, Menu, X, ArrowUpRight, ArrowRight,
  Target, Mail, Search
} from 'lucide-react';

import { 
  Client, Family, CallRecord, MeetingRecord, TaskRecord, MOMData, WealthSpectrumHolding, InvestmentRequest, Notification, ZohoDeskCase
} from './types';

import { 
  INITIAL_CLIENTS, INITIAL_FAMILIES, INITIAL_WEALTH_SPECTRUM_PORTFOLIOS,
  INITIAL_CALLS, INITIAL_MEETINGS, INITIAL_TASKS, INITIAL_NOTIFICATIONS, INITIAL_REQUESTS, INITIAL_DESK_CASES
} from './data/mockData';

// Import subcomponents
import Dashboard from './components/Dashboard';
import Reports from './components/Reports';
import Leads from './components/Leads';
import MyClients from './components/MyClients';
import Client360 from './components/Client360';
import Family360 from './components/Family360';
import PortfolioView from './components/PortfolioView';
import ActivityManagement from './components/ActivityManagement';
import AutomaticMOM from './components/AutomaticMOM';
import Notifications from './components/Notifications';

export default function App() {
  // Mobile sidebar trigger
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Centralized State Engine
  const [clients, setClients] = useState<Client[]>(INITIAL_CLIENTS);
  const [families, setFamilies] = useState<Family[]>(INITIAL_FAMILIES);
  const [calls, setCalls] = useState<CallRecord[]>(INITIAL_CALLS);
  const [meetings, setMeetings] = useState<MeetingRecord[]>(INITIAL_MEETINGS);
  const [tasks, setTasks] = useState<TaskRecord[]>(INITIAL_TASKS);
  const [requests, setRequests] = useState<InvestmentRequest[]>(INITIAL_REQUESTS);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [portfolios, setPortfolios] = useState<Record<string, WealthSpectrumHolding[]>>(INITIAL_WEALTH_SPECTRUM_PORTFOLIOS);
  const [deskCases, setDeskCases] = useState<ZohoDeskCase[]>(INITIAL_DESK_CASES);

  // Selected entities for drilldown view states
  const [selectedClientId, setSelectedClientId] = useState<string>('CLI-101'); // Rajiv Mehta
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>('FAM-201'); // Mehta Family
  const [currentScreen, setCurrentScreen] = useState<string>('dashboard');
  const [clientTab, setClientTab] = useState<'search' | '360'>('search');
  const [dashboardTab, setDashboardTab] = useState<'workspace' | 'reports'>('workspace');
  const [selectedMeetingForMom, setSelectedMeetingForMom] = useState<MeetingRecord | null>(null);

  const handleNavigate = (screen: string) => {
    setCurrentScreen(screen);
  };

  // Trigger feedback messages
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg(null);
    }, 4000);
  };

  // State Manipulation Handlers
  const handleSelectClient = (clientId: string) => {
    setSelectedClientId(clientId);
    const client = clients.find(c => c.id === clientId);
    if (client) {
      setSelectedFamilyId(client.familyId);
    }
  };

  const handleSelectFamily = (familyId: string) => {
    setSelectedFamilyId(familyId);
    const family = families.find(f => f.id === familyId);
    if (family) {
      // Find head of family or first member to focus on client level
      const headClient = clients.find(c => c.name === family.headName);
      if (headClient) {
        setSelectedClientId(headClient.id);
      }
    }
  };

  // Add Call
  const handleAddCall = (newCall: CallRecord) => {
    setCalls(prev => [newCall, ...prev]);
    
    // Update last touchpoint date on client
    setClients(prevClients => 
      prevClients.map(c => c.id === newCall.clientId ? { ...c, lastActivityDate: newCall.date } : c)
    );

    // Append In-App Notification
    const notifId = `NOT-${700 + notifications.length + 1}`;
    setNotifications(prev => [
      {
        id: notifId,
        title: 'New Call Record Logged',
        description: `Call on "${newCall.subject}" has been committed to Zoho CRM for ${newCall.clientName}.`,
        timestamp: 'Just now',
        category: 'Activity Reminder',
        read: false,
        whatsappMessage: `Logged Call: Discussed ${newCall.purpose} with ${newCall.clientName}.`
      },
      ...prev
    ]);

    triggerToast(`Call record logged under ID ${newCall.id}`);
  };

  // Add Meeting
  const handleAddMeeting = (newMeet: MeetingRecord) => {
    setMeetings(prev => [newMeet, ...prev]);

    // Append Notification
    const notifId = `NOT-${700 + notifications.length + 1}`;
    setNotifications(prev => [
      {
        id: notifId,
        title: 'Meeting Scheduled',
        description: `Meeting "${newMeet.subject}" scheduled with ${newMeet.clientName} synced to Outlook.`,
        timestamp: 'Just now',
        category: 'Meeting Reminder',
        read: false,
        whatsappMessage: `Scheduled: Meeting with ${newMeet.clientName} on ${newMeet.date} at ${newMeet.startTime}.`
      },
      ...prev
    ]);

    triggerToast(`Meeting scheduled under ID ${newMeet.id}`);
  };

  // Add Task
  const handleAddTask = (newTask: TaskRecord) => {
    setTasks(prev => [newTask, ...prev]);

    // Append Notification
    const notifId = `NOT-${700 + notifications.length + 1}`;
    setNotifications(prev => [
      {
        id: notifId,
        title: 'New CRM Task Registered',
        description: `Task: "${newTask.subject}" registered for ${newTask.clientName} in Zoho CRM.`,
        timestamp: 'Just now',
        category: 'Task Due Reminder',
        read: false,
        whatsappMessage: `Task Alert: ${newTask.subject} is due on ${newTask.dueDate}.`
      },
      ...prev
    ]);

    triggerToast(`Relationship task registered under ID ${newTask.id}`);
  };

  // Update Call Status
  const handleUpdateCallStatus = (id: string, status: 'Completed' | 'Pending' | 'In Progress') => {
    setCalls(prev => prev.map(c => c.id === id ? { ...c, status } : c));
  };

  // Update Meeting Status
  const handleUpdateMeetingStatus = (id: string, status: 'Completed' | 'Pending' | 'In Progress') => {
    setMeetings(prev => prev.map(m => m.id === id ? { ...m, status } : m));
  };

  // Update Task Status
  const handleUpdateTaskStatus = (id: string, status: 'Open' | 'Completed') => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status } : t));
    const target = tasks.find(t => t.id === id);
    if (target && status === 'Completed') {
      triggerToast(`Task "${target.subject}" marked as completed.`);
    }
  };

  // Draft PMS / AIF Transaction Request
  const handleAddRequest = (newReq: Omit<InvestmentRequest, 'id' | 'createdAt' | 'status'>) => {
    const reqId = `REQ-${500 + requests.length + 1}`;
    const reqObj: InvestmentRequest = {
      ...newReq,
      id: reqId,
      status: 'Pending Approval',
      createdAt: new Date().toISOString().split('T')[0]
    };

    setRequests(prev => [reqObj, ...prev]);

    // Append Notification
    const notifId = `NOT-${700 + notifications.length + 1}`;
    setNotifications(prev => [
      {
        id: notifId,
        title: 'Draft Request Initialized',
        description: `Draft ${newReq.type} request of ₹${newReq.amount.toFixed(2)} Cr raised for ${newReq.clientName}.`,
        timestamp: 'Just now',
        category: 'Portfolio Alert',
        read: false,
        whatsappMessage: `Verification Initiated: draft request ${reqId} for ${newReq.amount} Cr.`
      },
      ...prev
    ]);

    triggerToast(`Draft request ${reqId} created. Syncing with operations desk.`);
  };

  // Add Zoho Desk Case
  const handleAddDeskCase = (newCase: ZohoDeskCase) => {
    setDeskCases(prev => [newCase, ...prev]);
    
    // Append In-App Notification
    const notifId = `NOT-${Date.now().toString().slice(-4)}`;
    setNotifications(prev => [
      {
        id: notifId,
        title: 'New Zoho Desk Case Registered',
        description: `Case ${newCase.id} on "${newCase.subject}" successfully registered for ${newCase.entityName}.`,
        timestamp: 'Just now',
        category: 'Task Due Reminder',
        read: false
      },
      ...prev
    ]);

    triggerToast(`Zoho Desk Case ${newCase.id} successfully dispatched to support desk.`);
  };

  // Mark notification read
  const handleMarkRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  // Mark all read
  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    triggerToast('All notifications marked as read.');
  };

  // Quick Action Routing Hub
  const handleTriggerQuickAction = (actionType: 'call' | 'meeting' | 'task' | 'mom', clientId?: string) => {
    if (clientId) {
      handleSelectClient(clientId);
    }
    
    switch (actionType) {
      case 'call':
        setCurrentScreen('activity');
        break;
      case 'meeting':
        setCurrentScreen('activity');
        break;
      case 'task':
        setCurrentScreen('activity');
        break;
      case 'mom':
        // Focus on the first pending meeting or mock a selected meeting
        const pendingMeet = meetings.find(m => m.status === 'Pending') || meetings[0];
        setSelectedMeetingForMom(pendingMeet);
        setCurrentScreen('automaticMom');
        break;
      default:
        break;
    }
  };

  const handleOpenCreateActivity = (client: Client) => {
    setSelectedClientId(client.id);
    setCurrentScreen('activity');
  };

  // Main navigation sidebar list mapping
  const navItems = [
    { id: 'dashboard', label: 'RM Dashboard', icon: LayoutDashboard, badge: 0 },
    { id: 'reports', label: 'Reports', icon: FilePieChart, badge: 0 },
    { id: 'leads', label: 'Leads / Prospects', icon: Target, badge: 0 },
    { id: 'client360', label: 'Client 360', icon: UserSquare, badge: 0 },
    { id: 'family360', label: 'Family 360', icon: Network, badge: 0 },
    { id: 'portfolio', label: 'Portfolio View', icon: Briefcase, badge: 0 },
    { id: 'activity', label: 'Activities', icon: CalendarDays, badge: tasks.filter(t => t.status === 'Open').length },
    { id: 'automaticMom', label: 'Automatic MOM Generation', icon: ClipboardList, badge: 0 },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: notifications.filter(n => !n.read).length }
  ];

  // Render Screens Dynamically
  const renderActiveScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return (
          <Dashboard 
            clients={clients}
            families={families}
            calls={calls}
            meetings={meetings}
            tasks={tasks}
            requests={requests}
            notifications={notifications}
            onNavigate={handleNavigate}
            onSelectClient={(id) => {
              handleSelectClient(id);
              setCurrentScreen('client360');
            }}
            onTriggerQuickAction={handleTriggerQuickAction}
          />
        );
      case 'reports':
        return (
          <Reports 
            clients={clients}
            families={families}
            calls={calls}
            meetings={meetings}
            tasks={tasks}
            requests={requests}
          />
        );
      case 'leads':
        return (
          <Leads 
            deskCases={deskCases}
            onAddDeskCase={handleAddDeskCase}
          />
        );
      case 'myClients':
        return (
          <MyClients 
            clients={clients}
            families={families}
            onSelectClient={(id) => {
              handleSelectClient(id);
              setCurrentScreen('client360');
            }}
            onNavigate={handleNavigate}
            onTriggerQuickAction={(actionType, clientId) => handleTriggerQuickAction(actionType, clientId)}
          />
        );
      case 'client360':
        return (
          <Client360 
            clients={clients}
            families={families}
            calls={calls}
            meetings={meetings}
            tasks={tasks}
            requests={requests}
            wealthSpectrumPortfolios={portfolios}
            selectedClientId={selectedClientId}
            deskCases={deskCases}
            onAddDeskCase={handleAddDeskCase}
            onSelectClient={handleSelectClient}
            onNavigate={handleNavigate}
            onAddCall={handleAddCall}
            onAddMeeting={handleAddMeeting}
            onAddTask={handleAddTask}
            onAddRequest={handleAddRequest}
          />
        );
      case 'family360':
        return (
          <Family360 
            families={families}
            clients={clients}
            calls={calls}
            meetings={meetings}
            tasks={tasks}
            selectedFamilyId={selectedFamilyId}
            onSelectFamily={handleSelectFamily}
            onSelectClient={(id) => {
              handleSelectClient(id);
              setCurrentScreen('client360');
            }}
            onNavigate={handleNavigate}
            onTriggerQuickAction={(actionType, clientId) => handleTriggerQuickAction(actionType, clientId)}
          />
        );
      case 'portfolio':
        return (
          <PortfolioView 
            clients={clients}
            wealthSpectrumPortfolios={portfolios}
            requests={requests}
            selectedClientId={selectedClientId}
            onSelectClient={handleSelectClient}
          />
        );
      case 'activity':
        return (
          <ActivityManagement 
            clients={clients}
            families={families}
            calls={calls}
            meetings={meetings}
            tasks={tasks}
            onAddCall={handleAddCall}
            onAddMeeting={handleAddMeeting}
            onAddTask={handleAddTask}
            onUpdateCallStatus={handleUpdateCallStatus}
            onUpdateMeetingStatus={handleUpdateMeetingStatus}
            onUpdateTaskStatus={handleUpdateTaskStatus}
            onSelectMeetingForMom={setSelectedMeetingForMom}
            onNavigate={handleNavigate}
          />
        );
      case 'automaticMom':
        return (
          <AutomaticMOM 
            initialMom={selectedMeetingForMom ? {
              id: selectedMeetingForMom.id,
              meetingTitle: selectedMeetingForMom.subject,
              clientName: selectedMeetingForMom.clientName,
              familyName: selectedMeetingForMom.familyName,
              meetingDate: selectedMeetingForMom.date,
              meetingMode: selectedMeetingForMom.locationMode,
              attendees: selectedMeetingForMom.attendees,
              discussionSummary: selectedMeetingForMom.notes || '',
              keyDecisions: selectedMeetingForMom.outcome || '',
              actionItems: [],
              owner: 'Amit Sharma',
              dueDate: '2026-06-30',
              followUpRequired: selectedMeetingForMom.followUpRequired,
              linkedTask: `Follow-up: ${selectedMeetingForMom.subject}`,
              linkedClient: selectedMeetingForMom.clientName,
              linkedFamily: selectedMeetingForMom.familyName
            } : null}
            clients={clients}
            families={families}
            onSaveMOM={(savedMom) => {
              // Update corresponding meeting state to Completed and record outcome
              setMeetings(prev => prev.map(m => m.id === savedMom.id ? { 
                ...m, 
                status: 'Completed', 
                notes: savedMom.discussionSummary, 
                outcome: savedMom.keyDecisions 
              } : m));

              // Create notification
              const notifId = `NOT-${Date.now().toString().slice(-4)}`;
              setNotifications(prev => [
                {
                  id: notifId,
                  title: 'MOM Registered & Archived',
                  description: `Minutes of Meeting for ${savedMom.clientName} committed to Zoho CRM and emailed.`,
                  timestamp: 'Just now',
                  category: 'Meeting Reminder',
                  read: false,
                  whatsappMessage: `MOM generated for meeting on ${savedMom.meetingDate} with ${savedMom.clientName}.`
                },
                ...prev
              ]);
              triggerToast('MOM successfully saved to CRM Activity History.');
              setCurrentScreen('activity');
            }}
            onAddTask={(taskSubject, clientName, familyName, dueDate, desc) => {
              const client = clients.find(c => c.name === clientName);
              const newTask: TaskRecord = {
                id: `TASK-${Date.now().toString().slice(-4)}`,
                subject: taskSubject,
                clientName,
                clientId: client ? client.id : 'CLI-101',
                familyName,
                priority: 'High',
                dueDate,
                reminder: 'Email Reminder',
                description: desc,
                status: 'Open',
                owner: 'Amit Sharma'
              };
              setTasks(prev => [newTask, ...prev]);
              triggerToast(`Created action-item follow up task: "${taskSubject}"`);
            }}
          />
        );
      case 'notifications':
        return (
          <Notifications 
            notifications={notifications}
            onMarkRead={handleMarkRead}
            onMarkAllRead={handleMarkAllRead}
          />
        );
      default:
        return (
          <Dashboard 
            clients={clients}
            families={families}
            calls={calls}
            meetings={meetings}
            tasks={tasks}
            requests={requests}
            notifications={notifications}
            onNavigate={handleNavigate}
            onSelectClient={(id) => {
              handleSelectClient(id);
              setCurrentScreen('client360');
            }}
            onTriggerQuickAction={handleTriggerQuickAction}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800" id="main-application-frame">
      
      {/* Toast Feedback Notification Banner */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 bg-slate-900 text-brand-gold px-5 py-3 rounded-xl border border-brand-gold/30 shadow-2xl z-50 flex items-center gap-2 text-xs font-semibold font-mono animate-fade-in animate-bounce">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></div>
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Global Executive Top Header Bar */}
      <header className="bg-white text-slate-800 h-16 border-b border-slate-200 px-6 flex items-center justify-between shrink-0 relative z-40 shadow-xs">
        <div className="flex items-center gap-3">
          {/* Mobile hamburger menu */}
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 hover:bg-slate-100 rounded-lg lg:hidden transition-colors cursor-pointer"
          >
            {sidebarOpen ? <X className="w-5 h-5 text-slate-600" /> : <Menu className="w-5 h-5 text-slate-600" />}
          </button>

          {/* Luxury ASK Brand Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-slate-950 text-brand-gold flex items-center justify-center font-serif font-black text-sm shadow-md border border-[#C5A059]/20">
              A
            </div>
            <div>
              <h1 className="text-sm font-serif font-bold uppercase tracking-wider text-slate-900 leading-none">ASK Wealth</h1>
              <span className="text-[9px] text-slate-400 font-mono block mt-1 tracking-tight font-semibold">EXPERIENCE LAYER PROTOTYPE</span>
            </div>
          </div>
        </div>

        {/* Sync Indicator and active user badge */}
        <div className="flex items-center gap-4">
          
          {/* Integrity handshake Pill */}
          <div className="hidden md:flex items-center gap-2 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 text-[10px] font-mono text-emerald-700 font-semibold">
            <Database className="w-3.5 h-3.5 text-emerald-600" />
            <span>ENTERPRISE_DATA_HUBS: SECURE_SYNC_OK</span>
          </div>

          {/* Active alerts count badge */}
          <button 
            onClick={() => { handleNavigate('notifications') }}
            className="p-2 bg-slate-50 hover:bg-slate-100 rounded-lg relative border border-slate-200 transition-colors cursor-pointer"
          >
            <Bell className="w-4 h-4 text-slate-600" />
            {notifications.filter(n => !n.read).length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#C5A059] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {notifications.filter(n => !n.read).length}
              </span>
            )}
          </button>

          {/* RM Profile detail */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-slate-900 border border-[#C5A059]/30 flex items-center justify-center text-xs font-bold text-brand-gold font-mono shadow-sm">
              AS
            </div>
            <div className="hidden md:block text-left text-xs leading-none">
              <div className="font-semibold text-slate-750">Amit Sharma</div>
              <span className="text-[9px] text-slate-400 font-mono mt-0.5 block font-medium">Principal PCG Advisor</span>
            </div>
          </div>

        </div>
      </header>

      {/* Main Workspace Frame container */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* Left Vertical Navigation Drawer (Responsive) */}
        <aside className={`bg-slate-900 border-r border-slate-800 text-white w-64 p-4 shrink-0 flex flex-col justify-between absolute lg:relative inset-y-0 left-0 z-30 transform lg:transform-none transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}>
          
          <div className="space-y-6">
            <span className="text-[10px] font-bold uppercase text-slate-500 block tracking-widest pl-2">
              Relationship Workspace
            </span>

            {/* Nav list */}
            <nav className="space-y-1">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                const isActive = currentScreen === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      handleNavigate(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-all duration-200 group cursor-pointer ${
                      isActive 
                        ? 'bg-[#C5A059]/15 text-brand-gold shadow-xs border border-brand-gold/25' 
                        : 'text-slate-400 hover:bg-white/5 hover:text-slate-100'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <IconComponent className={`w-4 h-4 ${isActive ? 'text-brand-gold' : 'text-slate-400 group-hover:text-slate-100'}`} />
                      {item.label}
                    </span>
                    {item.badge > 0 && (
                      <span className={`text-[10px] font-bold font-mono px-2 py-0.2 rounded-full ${
                        isActive ? 'bg-[#C5A059] text-slate-900' : 'bg-white/10 text-slate-300 border border-white/5'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Sidebar Bottom parameters */}
          <div className="pt-4 border-t border-slate-800 space-y-3">
            <div className="p-3 bg-white/5 rounded-xl border border-slate-800 text-[10px] text-slate-400 space-y-1">
              <div className="font-bold text-brand-gold font-serif flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-brand-gold animate-bounce" /> Experience Workspace
              </div>
              <div>ASK Wealth PCG • Refined Ver</div>
              <div className="font-mono text-[9px] text-[#C5A059] font-semibold uppercase tracking-wider block pt-1">
                ZOHO_CRM INTEGRITY: ACTIVE
              </div>
            </div>

            <button 
              onClick={() => {
                handleNavigate('dashboard');
                triggerToast('Workspace reset to main dashboard view.');
              }}
              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-bold text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition cursor-pointer"
            >
              <LogOut className="w-4 h-4 text-slate-400 group-hover:text-white" /> Return to Dashboard
            </button>
          </div>

        </aside>

        {/* Overlay background for mobile sidebar */}
        {sidebarOpen && (
          <div 
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-20 lg:hidden"
          ></div>
        )}

        {/* Main Content Pane area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          
          {/* Active Screen Renderer */}
          {renderActiveScreen()}

        </main>

      </div>
    </div>
  );
}

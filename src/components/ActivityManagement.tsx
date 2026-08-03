/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  PhoneCall, Calendar, CheckSquare, Search, SlidersHorizontal, 
  Plus, PlayCircle, Eye, CheckCircle, Database, Clock, 
  MapPin, User, FileText, Check, AlertCircle, Trash2 
} from 'lucide-react';
import { Client, Family, CallRecord, MeetingRecord, TaskRecord } from '../types';

interface ActivityManagementProps {
  clients: Client[];
  families: Family[];
  calls: CallRecord[];
  meetings: MeetingRecord[];
  tasks: TaskRecord[];
  onAddCall: (call: CallRecord) => void;
  onAddMeeting: (meet: MeetingRecord) => void;
  onAddTask: (task: TaskRecord) => void;
  onUpdateCallStatus: (id: string, status: 'Completed' | 'Pending' | 'In Progress') => void;
  onUpdateMeetingStatus: (id: string, status: 'Completed' | 'Pending' | 'In Progress') => void;
  onUpdateTaskStatus: (id: string, status: 'Open' | 'Completed') => void;
  onSelectMeetingForMom: (meet: MeetingRecord) => void;
  onNavigate: (screen: string) => void;
}

export default function ActivityManagement({
  clients,
  families,
  calls,
  meetings,
  tasks,
  onAddCall,
  onAddMeeting,
  onAddTask,
  onUpdateCallStatus,
  onUpdateMeetingStatus,
  onUpdateTaskStatus,
  onSelectMeetingForMom,
  onNavigate
}: ActivityManagementProps) {

  // Tabs: 'calls' | 'meetings' | 'tasks'
  const [currentTab, setCurrentTab] = useState<'calls' | 'meetings' | 'tasks'>('meetings');

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  // Modal overlays
  const [activeModal, setActiveModal] = useState<'call' | 'meeting' | 'task' | null>(null);

  // Form states
  const [callForm, setCallForm] = useState({
    subject: '',
    clientId: 'CLI-101',
    callType: 'Outgoing' as 'Incoming' | 'Outgoing',
    date: '2026-06-25',
    time: '10:00 AM',
    duration: '15 mins',
    purpose: 'Portfolio Review Follow-up',
    notes: '',
    outcome: '',
    nextFollowUpDate: '2026-06-30',
    status: 'Completed' as any
  });

  const [meetingForm, setMeetingForm] = useState({
    subject: '',
    clientId: 'CLI-101',
    date: '2026-06-25',
    startTime: '11:00 AM',
    endTime: '12:00 PM',
    locationMode: 'Teams Online',
    attendees: 'Amit Sharma',
    agenda: 'Quarterly Rebalancing Strategy',
    notes: '',
    outcome: '',
    followUpRequired: true,
    followUpDate: '2026-07-02',
    status: 'Pending' as any
  });

  const [taskForm, setTaskForm] = useState({
    subject: '',
    clientId: 'CLI-101',
    priority: 'High' as 'High' | 'Medium' | 'Low',
    dueDate: '2026-06-29',
    reminder: 'Email Reminder',
    description: '',
    status: 'Open' as any,
    owner: 'Amit Sharma'
  });

  // Notifications Toast helper
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 4000);
  };

  // Submit handlers
  const handleCallSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!callForm.subject.trim()) return;

    const clientSelected = clients.find(c => c.id === callForm.clientId);
    if (!clientSelected) return;

    const newCall: CallRecord = {
      id: `CALL-${Date.now().toString().slice(-4)}`,
      subject: callForm.subject,
      clientId: clientSelected.id,
      clientName: clientSelected.name,
      familyName: clientSelected.familyName,
      callType: callForm.callType,
      date: callForm.date,
      time: callForm.time,
      duration: callForm.duration,
      purpose: callForm.purpose,
      notes: callForm.notes || 'No call notes logged.',
      outcome: callForm.outcome || 'No outcome documented yet.',
      nextFollowUpDate: callForm.nextFollowUpDate,
      status: callForm.status
    };

    onAddCall(newCall);
    setActiveModal(null);
    showToast(`Call record "${newCall.subject}" logged successfully to CRM.`);
    
    // reset
    setCallForm({
      subject: '',
      clientId: 'CLI-101',
      callType: 'Outgoing',
      date: '2026-06-25',
      time: '10:00 AM',
      duration: '15 mins',
      purpose: 'Portfolio Review Follow-up',
      notes: '',
      outcome: '',
      nextFollowUpDate: '2026-06-30',
      status: 'Completed'
    });
  };

  const handleMeetingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!meetingForm.subject.trim()) return;

    const clientSelected = clients.find(c => c.id === meetingForm.clientId);
    if (!clientSelected) return;

    const newMeet: MeetingRecord = {
      id: `MEET-${Date.now().toString().slice(-4)}`,
      subject: meetingForm.subject,
      clientId: clientSelected.id,
      clientName: clientSelected.name,
      familyName: clientSelected.familyName,
      date: meetingForm.date,
      startTime: meetingForm.startTime,
      endTime: meetingForm.endTime,
      locationMode: meetingForm.locationMode,
      attendees: meetingForm.attendees,
      agenda: meetingForm.agenda,
      notes: meetingForm.notes || 'No meeting notes logged.',
      outcome: meetingForm.outcome || 'Awaiting outcome.',
      followUpRequired: meetingForm.followUpRequired,
      followUpDate: meetingForm.followUpDate,
      status: meetingForm.status
    };

    onAddMeeting(newMeet);
    setActiveModal(null);
    showToast(`Meeting "${newMeet.subject}" scheduled successfully.`);

    // reset
    setMeetingForm({
      subject: '',
      clientId: 'CLI-101',
      date: '2026-06-25',
      startTime: '11:00 AM',
      endTime: '12:00 PM',
      locationMode: 'Teams Online',
      attendees: 'Amit Sharma',
      agenda: 'Quarterly Rebalancing Strategy',
      notes: '',
      outcome: '',
      followUpRequired: true,
      followUpDate: '2026-07-02',
      status: 'Pending'
    });
  };

  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskForm.subject.trim()) return;

    const clientSelected = clients.find(c => c.id === taskForm.clientId);
    if (!clientSelected) return;

    const newTask: TaskRecord = {
      id: `TASK-${Date.now().toString().slice(-4)}`,
      subject: taskForm.subject,
      clientId: clientSelected.id,
      clientName: clientSelected.name,
      familyName: clientSelected.familyName,
      priority: taskForm.priority,
      dueDate: taskForm.dueDate,
      reminder: taskForm.reminder,
      description: taskForm.description || 'No description logged.',
      status: 'Open',
      owner: taskForm.owner
    };

    onAddTask(newTask);
    setActiveModal(null);
    showToast(`Task "${newTask.subject}" registered successfully.`);

    // reset
    setTaskForm({
      subject: '',
      clientId: 'CLI-101',
      priority: 'High',
      dueDate: '2026-06-29',
      reminder: 'Email Reminder',
      description: '',
      status: 'Open',
      owner: 'Amit Sharma'
    });
  };

  const triggerGenerateMOM = (meet: MeetingRecord) => {
    onSelectMeetingForMom(meet);
    onNavigate('automaticMom');
  };

  return (
    <div className="space-y-6" id="activity-workspace-panel">
      {toastMsg && (
        <div className="fixed top-4 right-4 bg-slate-900 text-brand-gold border border-brand-gold/30 px-4 py-3 rounded-xl shadow-2xl z-50 flex items-center gap-2 text-xs font-semibold animate-bounce">
          <Check className="w-4 h-4 text-emerald-500" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif text-slate-900 font-semibold tracking-tight">Activities Hub</h1>
          <p className="text-slate-500 text-xs mt-0.5">
            Unified workspace mapping all RM Calls, Meetings, and Tasks synced from Outlook and Zoho CRM databases.
          </p>
        </div>

        {/* Buttons to schedule/add depending on current tab */}
        <div>
          {currentTab === 'calls' && (
            <button 
              onClick={() => setActiveModal('call')}
              className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-brand-gold font-bold rounded-lg text-xs transition shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Log Call Record
            </button>
          )}
          {currentTab === 'meetings' && (
            <button 
              onClick={() => setActiveModal('meeting')}
              className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-brand-gold font-bold rounded-lg text-xs transition shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Create / Schedule Meeting
            </button>
          )}
          {currentTab === 'tasks' && (
            <button 
              onClick={() => setActiveModal('task')}
              className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-brand-gold font-bold rounded-lg text-xs transition shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Create Relationship Task
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 gap-6 text-xs font-sans">
        <button 
          onClick={() => { setCurrentTab('meetings'); setSearchTerm(''); }}
          className={`pb-2.5 font-bold border-b-2 transition flex items-center gap-2 cursor-pointer ${
            currentTab === 'meetings' ? 'border-brand-gold text-slate-900 font-bold' : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <Calendar className="w-4 h-4" /> Meetings ({meetings.length})
        </button>
        <button 
          onClick={() => { setCurrentTab('calls'); setSearchTerm(''); }}
          className={`pb-2.5 font-bold border-b-2 transition flex items-center gap-2 cursor-pointer ${
            currentTab === 'calls' ? 'border-brand-gold text-slate-900 font-bold' : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <PhoneCall className="w-4 h-4" /> Calls ({calls.length})
        </button>
        <button 
          onClick={() => { setCurrentTab('tasks'); setSearchTerm(''); }}
          className={`pb-2.5 font-bold border-b-2 transition flex items-center gap-2 cursor-pointer ${
            currentTab === 'tasks' ? 'border-brand-gold text-slate-900 font-bold' : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <CheckSquare className="w-4 h-4" /> Tasks ({tasks.length})
        </button>
      </div>

      {/* Table search & filter bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-3xs flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 text-xs">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder={`Search ${currentTab} by client name or subject...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-brand-gold focus:bg-white text-xs"
          />
        </div>

        <div className="flex gap-2 text-xs">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 font-semibold"
          >
            <option value="All">All Statuses</option>
            {currentTab === 'tasks' ? (
              <>
                <option value="Open">Open</option>
                <option value="Completed">Completed</option>
              </>
            ) : (
              <>
                <option value="Completed">Completed</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
              </>
            )}
          </select>
        </div>
      </div>

      {/* Main Container Lists */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        
        {/* TAB 1: CALLS */}
        {currentTab === 'calls' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3 px-5">Call Subject</th>
                  <th className="py-3 px-5">Client Name</th>
                  <th className="py-3 px-5">Family Unit</th>
                  <th className="py-3 px-5">Type</th>
                  <th className="py-3 px-5">Date & Time</th>
                  <th className="py-3 px-5">Duration</th>
                  <th className="py-3 px-5">Purpose</th>
                  <th className="py-3 px-5">Outcome</th>
                  <th className="py-3 px-5 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {calls
                  .filter(c => {
                    const matchSearch = c.clientName.toLowerCase().includes(searchTerm.toLowerCase()) || c.subject.toLowerCase().includes(searchTerm.toLowerCase());
                    const matchStatus = filterStatus === 'All' || c.status === filterStatus;
                    return matchSearch && matchStatus;
                  })
                  .map(call => (
                    <tr key={call.id} className="hover:bg-slate-50/50 transition">
                      <td className="py-4 px-5 font-bold text-slate-950 font-serif">{call.subject}</td>
                      <td className="py-4 px-5 font-semibold text-slate-800">{call.clientName}</td>
                      <td className="py-4 px-5 text-slate-500">{call.familyName}</td>
                      <td className="py-4 px-5">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                          call.callType === 'Incoming' ? 'bg-sky-50 text-sky-700 border border-sky-100' : 'bg-purple-50 text-purple-700 border border-purple-100'
                        }`}>
                          {call.callType}
                        </span>
                      </td>
                      <td className="py-4 px-5 font-mono text-slate-600">
                        {call.date} <span className="text-slate-400">@</span> {call.time}
                      </td>
                      <td className="py-4 px-5 font-mono text-slate-500">{call.duration}</td>
                      <td className="py-4 px-5 font-medium">{call.purpose}</td>
                      <td className="py-4 px-5 truncate max-w-xs text-slate-500" title={call.outcome}>{call.outcome}</td>
                      <td className="py-4 px-5 text-center">
                        <select
                          value={call.status}
                          onChange={(e) => onUpdateCallStatus(call.id, e.target.value as any)}
                          className={`px-2 py-1 bg-slate-100 border border-slate-200 rounded text-[10px] font-bold ${
                            call.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                            call.status === 'In Progress' ? 'bg-amber-50 text-amber-700 border-amber-100' : 'text-slate-600'
                          }`}
                        >
                          <option value="Completed">Completed</option>
                          <option value="Pending">Pending</option>
                          <option value="In Progress">In Progress</option>
                        </select>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 2: MEETINGS */}
        {currentTab === 'meetings' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3 px-5">Meeting Subject</th>
                  <th className="py-3 px-5">Client Focus</th>
                  <th className="py-3 px-5">Family Unit</th>
                  <th className="py-3 px-5">Date & Time</th>
                  <th className="py-3 px-5">Mode / Location</th>
                  <th className="py-3 px-5">Attendees</th>
                  <th className="py-3 px-5">Agenda</th>
                  <th className="py-3 px-5 text-center">Status</th>
                  <th className="py-3 px-5 text-right pr-6">Minutes Document</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {meetings
                  .filter(m => {
                    const matchSearch = m.clientName.toLowerCase().includes(searchTerm.toLowerCase()) || m.subject.toLowerCase().includes(searchTerm.toLowerCase());
                    const matchStatus = filterStatus === 'All' || m.status === filterStatus;
                    return matchSearch && matchStatus;
                  })
                  .map(meet => (
                    <tr key={meet.id} className="hover:bg-slate-50/50 transition">
                      <td className="py-4 px-5 font-bold text-slate-950 font-serif">{meet.subject}</td>
                      <td className="py-4 px-5 font-semibold text-slate-850">{meet.clientName}</td>
                      <td className="py-4 px-5 text-slate-500">{meet.familyName}</td>
                      <td className="py-4 px-5 font-mono text-slate-600 whitespace-nowrap">
                        {meet.date} <span className="text-slate-400">@</span> {meet.startTime}
                      </td>
                      <td className="py-4 px-5 font-medium whitespace-nowrap">
                        <span className="bg-slate-100 px-2 py-0.5 rounded font-mono text-[10px] text-slate-700">{meet.locationMode}</span>
                      </td>
                      <td className="py-4 px-5 truncate max-w-xs text-slate-400" title={meet.attendees}>{meet.attendees}</td>
                      <td className="py-4 px-5 font-medium text-slate-700">{meet.agenda}</td>
                      <td className="py-4 px-5 text-center">
                        <select
                          value={meet.status}
                          onChange={(e) => onUpdateMeetingStatus(meet.id, e.target.value as any)}
                          className={`px-2 py-1 bg-slate-100 border border-slate-200 rounded text-[10px] font-bold ${
                            meet.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                            meet.status === 'In Progress' ? 'bg-amber-50 text-amber-700 border-amber-100' : 'text-slate-600'
                          }`}
                        >
                          <option value="Completed">Completed</option>
                          <option value="Pending">Pending</option>
                          <option value="In Progress">In Progress</option>
                        </select>
                      </td>
                      <td className="py-4 px-5 text-right pr-6 whitespace-nowrap">
                        <button 
                          onClick={() => triggerGenerateMOM(meet)}
                          className="flex items-center gap-1 bg-stone-900 hover:bg-stone-850 text-brand-gold border border-stone-850 hover:border-[#C5A059] px-2.5 py-1 rounded text-[10px] font-bold font-mono tracking-tight uppercase transition cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" /> Generate MOM
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 3: TASKS */}
        {currentTab === 'tasks' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3 px-5">Task Subject</th>
                  <th className="py-3 px-5">Related Client</th>
                  <th className="py-3 px-5">Family Unit</th>
                  <th className="py-3 px-5">Priority</th>
                  <th className="py-3 px-5">Due Date</th>
                  <th className="py-3 px-5">Reminder</th>
                  <th className="py-3 px-5">Description</th>
                  <th className="py-3 px-5">Owner</th>
                  <th className="py-3 px-5 text-center">Mark Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {tasks
                  .filter(t => {
                    const matchSearch = t.clientName.toLowerCase().includes(searchTerm.toLowerCase()) || t.subject.toLowerCase().includes(searchTerm.toLowerCase());
                    const matchStatus = filterStatus === 'All' || t.status === filterStatus;
                    return matchSearch && matchStatus;
                  })
                  .map(task => (
                    <tr key={task.id} className="hover:bg-slate-50/50 transition">
                      <td className="py-4 px-5 font-bold text-slate-900 font-serif">{task.subject}</td>
                      <td className="py-4 px-5 font-semibold text-slate-800">{task.clientName}</td>
                      <td className="py-4 px-5 text-slate-500">{task.familyName}</td>
                      <td className="py-4 px-5">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                          task.priority === 'High' ? 'bg-rose-50 text-rose-700 border border-rose-100' :
                          task.priority === 'Medium' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                          'bg-slate-100 text-slate-500 border border-slate-200'
                        }`}>
                          {task.priority}
                        </span>
                      </td>
                      <td className="py-4 px-5 font-mono text-slate-600 whitespace-nowrap">{task.dueDate}</td>
                      <td className="py-4 px-5 font-mono text-slate-400">{task.reminder}</td>
                      <td className="py-4 px-5 truncate max-w-xs text-slate-500" title={task.description}>{task.description}</td>
                      <td className="py-4 px-5 font-semibold text-slate-700">{task.owner}</td>
                      <td className="py-4 px-5 text-center">
                        <button
                          onClick={() => onUpdateTaskStatus(task.id, task.status === 'Completed' ? 'Open' : 'Completed')}
                          className={`px-3 py-1 rounded text-[10px] font-bold font-mono uppercase tracking-tight transition cursor-pointer ${
                            task.status === 'Completed'
                              ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {task.status === 'Completed' ? '✓ Completed' : 'Open'}
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Sync Indicator */}
        <div className="bg-slate-50 px-5 py-3 border-t border-slate-200 text-[10px] text-slate-400 font-mono text-center flex items-center justify-center gap-1">
          <Database className="w-3.5 h-3.5" /> SECURE HANDSHAKE: OUTLOOK SYNC COMPLIANT • RE-INDEXED EVERY 15 MINUTES
        </div>
      </div>

      {/* Popups / Inline Modal Forms */}
      {activeModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-xl border border-slate-200 max-w-md w-full p-6 shadow-2xl relative space-y-4 animate-scale-up">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-serif font-bold text-slate-950 text-base flex items-center gap-2">
                {activeModal === 'call' && <><PhoneCall className="w-5 h-5 text-brand-gold" /> Log Outgoing CRM Call</>}
                {activeModal === 'meeting' && <><Calendar className="w-5 h-5 text-brand-gold" /> Schedule Client Meeting</>}
                {activeModal === 'task' && <><CheckSquare className="w-5 h-5 text-brand-gold" /> Create Relationship Task</>}
              </h3>
              <button 
                onClick={() => setActiveModal(null)}
                className="text-slate-400 hover:text-slate-600 font-bold text-lg p-1"
              >
                &times;
              </button>
            </div>

            {/* FORM 1: LOG CALL */}
            {activeModal === 'call' && (
              <form onSubmit={handleCallSubmit} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Call Subject / Title</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Allocation advisory discussion"
                    value={callForm.subject}
                    onChange={(e) => setCallForm({...callForm, subject: e.target.value})}
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Client Unit</label>
                    <select
                      value={callForm.clientId}
                      onChange={(e) => setCallForm({...callForm, clientId: e.target.value})}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-850"
                    >
                      {clients.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Call Direction</label>
                    <select
                      value={callForm.callType}
                      onChange={(e) => setCallForm({...callForm, callType: e.target.value as any})}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                    >
                      <option value="Outgoing">Outgoing</option>
                      <option value="Incoming">Incoming</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="space-y-1 col-span-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Call Purpose</label>
                    <input 
                      type="text"
                      value={callForm.purpose}
                      onChange={(e) => setCallForm({...callForm, purpose: e.target.value})}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Duration</label>
                    <input 
                      type="text"
                      value={callForm.duration}
                      onChange={(e) => setCallForm({...callForm, duration: e.target.value})}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Call Discussion Outcomes</label>
                  <textarea 
                    rows={2}
                    placeholder="Provide what was discussed during the call..."
                    value={callForm.outcome}
                    onChange={(e) => setCallForm({...callForm, outcome: e.target.value})}
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-slate-900 hover:bg-slate-850 text-white font-bold py-2.5 rounded-lg transition"
                >
                  Commit Call Record to Zoho CRM
                </button>
              </form>
            )}

            {/* FORM 2: SCHEDULE MEETING */}
            {activeModal === 'meeting' && (
              <form onSubmit={handleMeetingSubmit} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Meeting Subject / Subject</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Allocation review discussion"
                    value={meetingForm.subject}
                    onChange={(e) => setMeetingForm({...meetingForm, subject: e.target.value})}
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Client Focus</label>
                    <select
                      value={meetingForm.clientId}
                      onChange={(e) => setMeetingForm({...meetingForm, clientId: e.target.value})}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-850"
                    >
                      {clients.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Meeting Mode</label>
                    <input 
                      type="text"
                      value={meetingForm.locationMode}
                      onChange={(e) => setMeetingForm({...meetingForm, locationMode: e.target.value})}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Attendees</label>
                    <input 
                      type="text"
                      value={meetingForm.attendees}
                      onChange={(e) => setMeetingForm({...meetingForm, attendees: e.target.value})}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Agenda</label>
                    <input 
                      type="text"
                      value={meetingForm.agenda}
                      onChange={(e) => setMeetingForm({...meetingForm, agenda: e.target.value})}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Meeting Date</label>
                    <input 
                      type="date"
                      value={meetingForm.date}
                      onChange={(e) => setMeetingForm({...meetingForm, date: e.target.value})}
                      className="w-full px-2 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 font-mono text-[11px]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Start Time</label>
                    <input 
                      type="text"
                      value={meetingForm.startTime}
                      onChange={(e) => setMeetingForm({...meetingForm, startTime: e.target.value})}
                      className="w-full px-2 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">End Time</label>
                    <input 
                      type="text"
                      value={meetingForm.endTime}
                      onChange={(e) => setMeetingForm({...meetingForm, endTime: e.target.value})}
                      className="w-full px-2 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-slate-900 hover:bg-slate-850 text-white font-bold py-2.5 rounded-lg transition"
                >
                  Schedule Outlook Meeting
                </button>
              </form>
            )}

            {/* FORM 3: CREATE RELATIONSHIP TASK */}
            {activeModal === 'task' && (
              <form onSubmit={handleTaskSubmit} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Task Subject</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Share latest yield prospectus"
                    value={taskForm.subject}
                    onChange={(e) => setTaskForm({...taskForm, subject: e.target.value})}
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Client Linkage</label>
                    <select
                      value={taskForm.clientId}
                      onChange={(e) => setTaskForm({...taskForm, clientId: e.target.value})}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-850"
                    >
                      {clients.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Priority Importance</label>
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
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Due Date</label>
                    <input 
                      type="date"
                      value={taskForm.dueDate}
                      onChange={(e) => setTaskForm({...taskForm, dueDate: e.target.value})}
                      className="w-full px-2 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 font-mono text-[11px]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Reminder Mode</label>
                    <input 
                      type="text"
                      value={taskForm.reminder}
                      onChange={(e) => setTaskForm({...taskForm, reminder: e.target.value})}
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Task Description</label>
                  <textarea 
                    rows={3}
                    placeholder="Detail task requirements..."
                    value={taskForm.description}
                    onChange={(e) => setTaskForm({...taskForm, description: e.target.value})}
                    className="w-full px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-slate-900 hover:bg-slate-850 text-white font-bold py-2.5 rounded-lg transition"
                >
                  Create Task inside Zoho CRM
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

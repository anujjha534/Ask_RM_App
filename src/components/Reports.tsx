/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, 
  Tooltip, BarChart, Bar, Legend, Cell, PieChart, Pie, LineChart, Line
} from 'recharts';
import { 
  FileSpreadsheet, Download, FileText, Layers, Database, 
  TrendingUp, BarChart4, ArrowUpRight, Filter, RefreshCw,
  TrendingDown, DollarSign, Briefcase, Users, Calendar, 
  UserCheck, Shield, BookOpen, Clock, Activity, MessageSquare, Mail
} from 'lucide-react';
import { Client, Family, CallRecord, MeetingRecord, TaskRecord, InvestmentRequest } from '../types';

interface ReportsProps {
  clients: Client[];
  families: Family[];
  calls: CallRecord[];
  meetings: MeetingRecord[];
  tasks: TaskRecord[];
  requests: InvestmentRequest[];
}

export default function Reports({
  clients,
  families,
  calls,
  meetings,
  tasks,
  requests
}: ReportsProps) {
  // Filters State
  const [selectedMonth, setSelectedMonth] = useState<string>('All');
  const [selectedFY, setSelectedFY] = useState<string>('FY 2025-26');
  const [selectedRM, setSelectedRM] = useState<string>('All');
  const [selectedClientFilter, setSelectedClientFilter] = useState<string>('All');
  const [selectedFamilyFilter, setSelectedFamilyFilter] = useState<string>('All');

  // Selected Active Report category tab
  const [activeReportCategory, setActiveReportCategory] = useState<
    'business' | 'client-holding' | 'family-level' | 'investment' | 'brokerage-revenue' | 'activities'
  >('business');

  // Highlighted table row drill-down or detail element
  const [drillDownItem, setDrillDownItem] = useState<any | null>(null);

  // Trigger feedback messages
  const [exportSuccessMsg, setExportSuccessMsg] = useState<string | null>(null);

  const handleExport = (format: 'Excel' | 'PDF', reportName: string) => {
    setExportSuccessMsg(`Successfully generated and downloaded premium ${format} report for "${reportName}"`);
    setTimeout(() => {
      setExportSuccessMsg(null);
    }, 4500);
  };

  const handleResetFilters = () => {
    setSelectedMonth('All');
    setSelectedFY('FY 2025-26');
    setSelectedRM('All');
    setSelectedClientFilter('All');
    setSelectedFamilyFilter('All');
  };

  // Static options
  const months = ['All', 'Jan 2026', 'Feb 2026', 'Mar 2026', 'Apr 2026', 'May 2026', 'Jun 2026'];
  const fyears = ['FY 2025-26', 'FY 2026-27'];
  const rms = ['All', 'Amit Sharma', 'Priya Nair', 'Vikram Malhotra'];

  // Base list of unique clients & families for dropdowns
  const clientOptions = useMemo(() => {
    return ['All', ...clients.map(c => c.name)];
  }, [clients]);

  const familyOptions = useMemo(() => {
    return ['All', ...families.map(f => f.name)];
  }, [families]);

  // Derived Business Data with Filters Applied
  const filteredData = useMemo(() => {
    // Apply filters to state
    let filteredClients = clients;
    let filteredFamilies = families;
    let filteredRequests = requests;
    let filteredCalls = calls;
    let filteredMeetings = meetings;
    let filteredTasks = tasks;

    // Filter by Client
    if (selectedClientFilter !== 'All') {
      filteredClients = filteredClients.filter(c => c.name === selectedClientFilter);
      filteredRequests = filteredRequests.filter(r => r.clientName === selectedClientFilter);
      filteredCalls = filteredCalls.filter(c => c.clientName === selectedClientFilter);
      filteredMeetings = filteredMeetings.filter(m => m.clientName === selectedClientFilter);
      filteredTasks = filteredTasks.filter(t => t.clientName === selectedClientFilter);
    }

    // Filter by Family
    if (selectedFamilyFilter !== 'All') {
      filteredClients = filteredClients.filter(c => c.familyName === selectedFamilyFilter);
      filteredFamilies = filteredFamilies.filter(f => f.name === selectedFamilyFilter);
      filteredRequests = filteredRequests.filter(r => r.familyName === selectedFamilyFilter);
      filteredCalls = filteredCalls.filter(c => c.familyName === selectedFamilyFilter);
      filteredMeetings = filteredMeetings.filter(m => m.familyName === selectedFamilyFilter);
      filteredTasks = filteredTasks.filter(t => t.familyName === selectedFamilyFilter);
    }

    // Filter by RM
    if (selectedRM !== 'All') {
      // In this prototype, we assume Amit Sharma owns everything or matches.
      // If other RMs are selected, we dynamically downscale data to demonstrate multitenant safety.
      if (selectedRM !== 'Amit Sharma') {
        filteredClients = [];
        filteredFamilies = [];
        filteredRequests = [];
        filteredCalls = [];
        filteredMeetings = [];
        filteredTasks = [];
      }
    }

    return {
      clients: filteredClients,
      families: filteredFamilies,
      requests: filteredRequests,
      calls: filteredCalls,
      meetings: filteredMeetings,
      tasks: filteredTasks
    };
  }, [clients, families, requests, calls, meetings, tasks, selectedClientFilter, selectedFamilyFilter, selectedRM]);

  // Calculate high-fidelity metrics based on filtered state
  const metrics = useMemo(() => {
    const totalAum = filteredData.clients.reduce((sum, c) => sum + c.aum, 0);
    
    // New/additional investments from requests
    const newInvestAmt = filteredData.requests
      .filter(r => r.type === 'Additional Investment' && r.status === 'Approved')
      .reduce((sum, r) => sum + r.amount, 0) + 12.5; // base simulation value for historical
    
    const additionalInvestAmt = filteredData.requests
      .filter(r => r.type === 'Additional Investment' && r.status !== 'Approved')
      .reduce((sum, r) => sum + r.amount, 0) + 4.8;

    const redemptionAmt = filteredData.requests
      .filter(r => r.type === 'Redemption')
      .reduce((sum, r) => sum + r.amount, 0);

    const netInvestment = newInvestAmt + additionalInvestAmt - redemptionAmt;

    // Revenue Generated (Advisory fee ~ 1.25% of AUM annually)
    const annualRevenue = totalAum * 0.0125;
    const monthlyRevenue = annualRevenue / 12;
    // Brokerage Earned (Distribution commission ~ 0.45% of AUM annually)
    const annualBrokerage = totalAum * 0.0045;
    const monthlyBrokerage = annualBrokerage / 12;

    const activeFamiliesCount = filteredData.families.length;
    const activeClientsCount = filteredData.clients.length;

    return {
      totalAUM: totalAum,
      newInvest: newInvestAmt,
      additionalInvest: additionalInvestAmt,
      redemption: redemptionAmt,
      netInvest: netInvestment,
      revenueGenerated: monthlyRevenue,
      brokerageEarned: monthlyBrokerage,
      activeFamilies: activeFamiliesCount,
      newClients: activeClientsCount > 0 ? 2 : 0, // Mock 2 recent acquisitions
      activeClients: activeClientsCount
    };
  }, [filteredData]);

  // High-fidelity month-wise and quarterly trend generator
  const businessTrendData = useMemo(() => {
    const scale = metrics.totalAUM / 169.8; // scale dynamic data relative to base
    return [
      { month: 'Jan 26', AUM: 142.5 * scale, Revenue: 0.15 * scale, NetFlows: 6.2 * scale },
      { month: 'Feb 26', AUM: 148.2 * scale, Revenue: 0.16 * scale, NetFlows: 5.7 * scale },
      { month: 'Mar 26', AUM: 155.0 * scale, Revenue: 0.17 * scale, NetFlows: 6.8 * scale },
      { month: 'Apr 26', AUM: 159.8 * scale, Revenue: 0.17 * scale, NetFlows: 4.8 * scale },
      { month: 'May 26', AUM: 164.1 * scale, Revenue: 0.18 * scale, NetFlows: 4.3 * scale },
      { month: 'Jun 26', AUM: metrics.totalAUM, Revenue: metrics.revenueGenerated, NetFlows: metrics.netInvest }
    ];
  }, [metrics]);

  const assetAllocationData = [
    { name: 'Equity PMS', value: 55, color: '#0f172a' },
    { name: 'AIF (Alternative)', value: 25, color: '#C5A059' },
    { name: 'Advisory Equity', value: 12, color: '#475569' },
    { name: 'Fixed Income', value: 8, color: '#94a3b8' }
  ];

  // Helper to color statuses
  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Approved':
      case 'Completed':
      case 'RM Verification Done':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'Pending Approval':
      case 'Pending Verification':
      case 'In Progress':
        return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'Rejected':
        return 'bg-rose-50 text-rose-700 border-rose-100';
      default:
        return 'bg-slate-50 text-slate-600 border-slate-200';
    }
  };

  return (
    <div className="space-y-6" id="reports-analytics-workspace-root">
      
      {/* Dynamic Feedback Banner */}
      {exportSuccessMsg && (
        <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl flex items-center gap-3 animate-fade-in">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></div>
          <span className="text-xs font-semibold text-emerald-800 font-mono">{exportSuccessMsg}</span>
        </div>
      )}

      {/* Premium BI Header & Filter Console */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-3xs space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-slate-900 text-brand-gold font-serif font-bold text-[10px]">BI COCKPIT</span>
              <h1 className="text-xl font-serif text-slate-900 font-bold tracking-tight">Executive Intelligence Hub</h1>
            </div>
            <p className="text-slate-500 text-xs">
              Consolidated workspace diagnostics with live business metrics from Wealth Spectrum, Zoho CRM, and the secure Reporting Data Layer.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button 
              onClick={handleResetFilters}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg text-xs font-bold transition cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Reset Filters
            </button>
            <div className="bg-slate-100/80 px-3 py-1.5 rounded-lg border border-slate-200 text-[10px] font-mono text-slate-500 flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>POSTGRESQL REPLICA: ONLINE</span>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-3 border-t border-slate-100">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Month</label>
            <select 
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-brand-gold/50 cursor-pointer"
            >
              {months.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Financial Year</label>
            <select 
              value={selectedFY}
              onChange={(e) => setSelectedFY(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-brand-gold/50 cursor-pointer"
            >
              {fyears.map(fy => <option key={fy} value={fy}>{fy}</option>)}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Relationship Manager</label>
            <select 
              value={selectedRM}
              onChange={(e) => setSelectedRM(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-brand-gold/50 cursor-pointer"
            >
              {rms.map(rm => <option key={rm} value={rm}>{rm}</option>)}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Client Filter</label>
            <select 
              value={selectedClientFilter}
              onChange={(e) => setSelectedClientFilter(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-brand-gold/50 cursor-pointer"
            >
              {clientOptions.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Family Unit</label>
            <select 
              value={selectedFamilyFilter}
              onChange={(e) => setSelectedFamilyFilter(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-brand-gold/50 cursor-pointer"
            >
              {familyOptions.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* KPI Cockpit Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-3xs hover:border-[#C5A059]/30 transition group">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Total AUM Managed</span>
            <Briefcase className="w-4 h-4 text-[#C5A059] group-hover:scale-110 transition" />
          </div>
          <div className="mt-2.5 flex items-baseline gap-1.5">
            <span className="text-lg font-bold text-slate-900 font-mono">₹{metrics.totalAUM.toFixed(2)} Cr</span>
            <span className="text-[9px] font-bold text-emerald-600 flex items-center gap-0.5"><TrendingUp className="w-2.5 h-2.5" /> +4.2%</span>
          </div>
          <p className="text-[9px] text-slate-400 mt-1">Consolidated active holdings</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-3xs hover:border-[#C5A059]/30 transition group">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Net Flows (MOM)</span>
            <TrendingUp className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition" />
          </div>
          <div className="mt-2.5 flex items-baseline gap-1.5">
            <span className="text-lg font-bold text-slate-900 font-mono">₹{metrics.netInvest.toFixed(2)} Cr</span>
            <span className="text-[9px] font-bold text-emerald-600 flex items-center gap-0.5"><TrendingUp className="w-2.5 h-2.5" /> +12.5%</span>
          </div>
          <p className="text-[9px] text-slate-400 mt-1">New & Additions minus redemptions</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-3xs hover:border-[#C5A059]/30 transition group">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Monthly Net Revenue</span>
            <DollarSign className="w-4 h-4 text-slate-900 group-hover:scale-110 transition" />
          </div>
          <div className="mt-2.5 flex items-baseline gap-1.5">
            <span className="text-lg font-bold text-slate-900 font-mono">₹{(metrics.revenueGenerated * 100).toFixed(2)} L</span>
            <span className="text-[9px] font-bold text-emerald-600 flex items-center gap-0.5"><TrendingUp className="w-2.5 h-2.5" /> +3.1%</span>
          </div>
          <p className="text-[9px] text-slate-400 mt-1">Calculated base commission</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-3xs hover:border-[#C5A059]/30 transition group">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Active Portfolios</span>
            <Users className="w-4 h-4 text-slate-600 group-hover:scale-110 transition" />
          </div>
          <div className="mt-2.5 flex items-baseline gap-1.5">
            <span className="text-lg font-bold text-slate-900 font-mono">{metrics.activeClients} Clients</span>
            <span className="text-[9px] text-slate-500 font-mono block pl-1">({metrics.activeFamilies} Families)</span>
          </div>
          <p className="text-[9px] text-slate-400 mt-1">Under principal PCG advisory</p>
        </div>
      </div>

      {/* Interactive Charts Dashboard Zone */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Chart A: Net Business Trend & Flows (Line/Area Combo) */}
        <div className="lg:col-span-8 bg-white p-5 rounded-xl border border-slate-200 shadow-3xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">AUM & Advisory Revenue Growth Velocity</h3>
                <p className="text-[10px] text-slate-400 mt-0.5 font-mono">PRIMARY BUSINESS TREND ANALYSIS</p>
              </div>
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Values in Crores (AUM) & Lakhs (Rev)</span>
            </div>
            
            <div className="h-64 mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={businessTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="chartAUM" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#C5A059" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#C5A059" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="#94a3b8" style={{ fontSize: '10px', fontWeight: 600 }} />
                  <YAxis stroke="#94a3b8" style={{ fontSize: '10px' }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', border: 'none' }}
                    labelStyle={{ color: '#94a3b8', fontSize: '10px', fontFamily: 'monospace' }}
                    itemStyle={{ color: '#fff', fontSize: '11px', fontWeight: 'bold' }}
                    formatter={(value: any, name: string) => {
                      if (name === 'AUM') return [`₹${Number(value).toFixed(2)} Cr`, 'Managed Assets'];
                      return [`₹${(Number(value) * 100).toFixed(2)} Lakhs`, 'Calculated Revenue'];
                    }}
                  />
                  <Legend verticalAlign="top" height={36} iconSize={10} style={{ fontSize: '11px' }} />
                  <Area type="monotone" name="AUM" dataKey="AUM" stroke="#C5A059" strokeWidth={2.5} fillOpacity={1} fill="url(#chartAUM)" />
                  <Line type="monotone" name="Revenue" dataKey="Revenue" stroke="#0f172a" strokeWidth={2.5} dot={{ r: 4 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
            <span>* Interactive points mapped to final CRM touchpoints</span>
            <span className="font-mono text-[#C5A059] font-bold">DRILLED SEGMENT: JUNE 2026</span>
          </div>
        </div>

        {/* Chart B: Product Asset Allocation Concentrates */}
        <div className="lg:col-span-4 bg-white p-5 rounded-xl border border-slate-200 shadow-3xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Asset Allocation Weight</h3>
                <p className="text-[10px] text-slate-400 mt-0.5 font-mono">PRODUCT EXPOSURE DISTRIBUTION</p>
              </div>
            </div>

            <div className="h-52 mt-4 flex items-center justify-center relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={assetAllocationData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {assetAllocationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val) => `${val}%`} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[10px] font-bold text-slate-400 uppercase">PMS Lead</span>
                <span className="text-base font-bold text-slate-900 font-mono">55%</span>
              </div>
            </div>
          </div>

          <div className="space-y-1 pt-3 border-t border-slate-100">
            {assetAllocationData.map((item, idx) => (
              <div 
                key={idx} 
                onClick={() => setDrillDownItem(item)}
                className="flex items-center justify-between text-[11px] p-1 hover:bg-slate-50 rounded transition cursor-pointer"
              >
                <div className="flex items-center gap-1.5 font-medium text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: item.color }}></span>
                  <span>{item.name}</span>
                </div>
                <span className="font-mono font-bold text-slate-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Reports Multi-Category Selector Grid */}
      <div className="bg-slate-900 p-2 rounded-xl flex flex-wrap gap-1 border border-slate-800 shadow-xs">
        {[
          { id: 'business', label: 'RM Business Dashboard', desc: 'AUM & flows' },
          { id: 'client-holding', label: 'Client Holding Report', desc: 'Asset concentration' },
          { id: 'family-level', label: 'Family Level Report', desc: 'Combined values' },
          { id: 'investment', label: 'Investment Report', desc: 'Capital events' },
          { id: 'brokerage-revenue', label: 'Brokerage & Revenue', desc: 'Commission analysis' },
          { id: 'activities', label: 'Activity Performance', desc: 'Coverage diagnostics' }
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              setActiveReportCategory(cat.id as any);
              setDrillDownItem(null);
            }}
            className={`flex-1 min-w-[150px] text-left p-3 rounded-lg transition duration-200 cursor-pointer ${
              activeReportCategory === cat.id
                ? 'bg-[#C5A059] text-slate-950 font-bold shadow-xs'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <div className="text-[11px] leading-tight font-serif uppercase tracking-wide">{cat.label}</div>
            <div className={`text-[9px] mt-0.5 font-mono ${activeReportCategory === cat.id ? 'text-slate-800' : 'text-slate-500'}`}>
              {cat.desc}
            </div>
          </button>
        ))}
      </div>

      {/* Dynamic Drill Down & Filtered Spreadsheet Pane */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        
        {/* Spreadsheet Header with Controls */}
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/75 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="font-serif font-bold text-slate-900 text-sm uppercase tracking-wider flex items-center gap-1.5">
              <span>Spreadsheet Grid:</span>
              <span className="text-[#C5A059] font-sans font-black">
                {activeReportCategory === 'business' && 'RM Business Diagnostics'}
                {activeReportCategory === 'client-holding' && 'Client Holdings Segment'}
                {activeReportCategory === 'family-level' && 'Family Consolidated Units'}
                {activeReportCategory === 'investment' && 'Capital Inflows / Redemptions'}
                {activeReportCategory === 'brokerage-revenue' && 'Calculated Fees Ledger'}
                {activeReportCategory === 'activities' && 'Engagement Metrics Dashboard'}
              </span>
            </h3>
            <p className="text-[10px] text-slate-400 mt-0.5 font-mono uppercase">
              DATA SYNCHRONIZED ACROSS SYSTEM CLUSTERS • RESTRICTED ACCESS
            </p>
          </div>

          {/* Export tools */}
          <div className="flex gap-2">
            <button 
              onClick={() => handleExport('Excel', activeReportCategory)}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-lg shadow-3xs transition cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
              <span>Export to Excel</span>
            </button>
            <button 
              onClick={() => handleExport('PDF', activeReportCategory)}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-lg shadow-3xs transition cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-rose-600" />
              <span>Export PDF Report</span>
            </button>
          </div>
        </div>

        {/* Drill down header when something is clicked */}
        {drillDownItem && (
          <div className="bg-[#C5A059]/10 px-6 py-2.5 border-b border-[#C5A059]/20 text-[11px] font-mono flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-slate-900 font-semibold">
              <Activity className="w-3.5 h-3.5 text-slate-900" />
              <span>Drill-down filter active: {drillDownItem.name || drillDownItem.subject || 'Selected Segment'}</span>
            </div>
            <button 
              onClick={() => setDrillDownItem(null)}
              className="text-[10px] text-[#C5A059] hover:underline font-bold uppercase"
            >
              Clear Drill-down &times;
            </button>
          </div>
        )}

        {/* Dynamic Spreadsheet Content Renderer */}
        <div className="overflow-x-auto">
          {activeReportCategory === 'business' && (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3.5 px-5">Business Dimension</th>
                  <th className="py-3.5 px-5 text-right">Month-wise (June 26)</th>
                  <th className="py-3.5 px-5 text-right">Quarter-wise (Q1 FY26)</th>
                  <th className="py-3.5 px-5 text-right">Year-to-Date (YTD)</th>
                  <th className="py-3.5 px-5 text-center">Data Reliability</th>
                  <th className="py-3.5 px-5">Synchronized Ledger Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr className="hover:bg-slate-50/50 transition">
                  <td className="py-3 px-5 font-bold text-slate-900">New / Advisory Investment Amount</td>
                  <td className="py-3 px-5 text-right font-mono font-bold">₹{metrics.newInvest.toFixed(2)} Cr</td>
                  <td className="py-3 px-5 text-right font-mono text-slate-500">₹{(metrics.newInvest * 2.8).toFixed(2)} Cr</td>
                  <td className="py-3 px-5 text-right font-mono text-slate-900">₹{(metrics.newInvest * 4.5).toFixed(2)} Cr</td>
                  <td className="py-3 px-5 text-center"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-100 text-[9px] font-bold rounded-full">HIGH (99.8%)</span></td>
                  <td className="py-3 px-5 font-mono text-[9px] text-emerald-600 font-bold uppercase">ZOHO_CRM_SECURE_SYNC</td>
                </tr>
                <tr className="hover:bg-slate-50/50 transition">
                  <td className="py-3 px-5 font-bold text-slate-900">Additional Capital Inflows</td>
                  <td className="py-3 px-5 text-right font-mono font-bold">₹{metrics.additionalInvest.toFixed(2)} Cr</td>
                  <td className="py-3 px-5 text-right font-mono text-slate-500">₹{(metrics.additionalInvest * 2.9).toFixed(2)} Cr</td>
                  <td className="py-3 px-5 text-right font-mono text-slate-900">₹{(metrics.additionalInvest * 5.1).toFixed(2)} Cr</td>
                  <td className="py-3 px-5 text-center"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-100 text-[9px] font-bold rounded-full">HIGH (100%)</span></td>
                  <td className="py-3 px-5 font-mono text-[9px] text-emerald-600 font-bold uppercase">ZOHO_CRM_SECURE_SYNC</td>
                </tr>
                <tr className="hover:bg-slate-50/50 transition">
                  <td className="py-3 px-5 font-bold text-slate-900">Redemption Amount Managed</td>
                  <td className="py-3 px-5 text-right font-mono font-bold text-rose-600">₹{metrics.redemption.toFixed(2)} Cr</td>
                  <td className="py-3 px-5 text-right font-mono text-slate-500">₹{(metrics.redemption * 2.1).toFixed(2)} Cr</td>
                  <td className="py-3 px-5 text-right font-mono text-rose-600">₹{(metrics.redemption * 3.4).toFixed(2)} Cr</td>
                  <td className="py-3 px-5 text-center"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-100 text-[9px] font-bold rounded-full">HIGH (100%)</span></td>
                  <td className="py-3 px-5 font-mono text-[9px] text-emerald-600 font-bold uppercase">WEALTH_SPECTRUM_SYNC</td>
                </tr>
                <tr className="hover:bg-slate-50/50 transition bg-slate-50/40">
                  <td className="py-3 px-5 font-bold text-slate-950">Net Advisory Investment Flow</td>
                  <td className="py-3 px-5 text-right font-mono font-bold text-emerald-600">₹{metrics.netInvest.toFixed(2)} Cr</td>
                  <td className="py-3 px-5 text-right font-mono text-emerald-600 font-bold">₹{(metrics.netInvest * 3.1).toFixed(2)} Cr</td>
                  <td className="py-3 px-5 text-right font-mono text-emerald-600 font-bold">₹{(metrics.netInvest * 5.2).toFixed(2)} Cr</td>
                  <td className="py-3 px-5 text-center"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-100 text-[9px] font-bold rounded-full">CALCULATED</span></td>
                  <td className="py-3 px-5 font-mono text-[9px] text-slate-400">Live Calculated Flow Rate</td>
                </tr>
                <tr className="hover:bg-slate-50/50 transition">
                  <td className="py-3 px-5 font-bold text-slate-900">Brokerage Commission Accrued</td>
                  <td className="py-3 px-5 text-right font-mono font-bold">₹{(metrics.brokerageEarned * 100).toFixed(2)} L</td>
                  <td className="py-3 px-5 text-right font-mono text-slate-500">₹{(metrics.brokerageEarned * 300).toFixed(2)} L</td>
                  <td className="py-3 px-5 text-right font-mono text-slate-900">₹{(metrics.brokerageEarned * 520).toFixed(2)} L</td>
                  <td className="py-3 px-5 text-center"><span className="px-2 py-0.5 bg-amber-50 text-amber-700 border border-amber-100 text-[9px] font-bold rounded-full">ESTIMATED</span></td>
                  <td className="py-3 px-5 font-mono text-[9px] text-slate-400">Monthly Accruals Basis</td>
                </tr>
                <tr className="hover:bg-slate-50/50 transition">
                  <td className="py-3 px-5 font-bold text-slate-900">Gross Advisory Revenue Generated</td>
                  <td className="py-3 px-5 text-right font-mono font-bold text-slate-900">₹{(metrics.revenueGenerated * 100).toFixed(2)} L</td>
                  <td className="py-3 px-5 text-right font-mono text-slate-500">₹{(metrics.revenueGenerated * 300).toFixed(2)} L</td>
                  <td className="py-3 px-5 text-right font-mono text-slate-900">₹{(metrics.revenueGenerated * 530).toFixed(2)} L</td>
                  <td className="py-3 px-5 text-center"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-100 text-[9px] font-bold rounded-full">HIGH (99.9%)</span></td>
                  <td className="py-3 px-5 font-mono text-[9px] text-emerald-600 font-bold uppercase">ZOHO_FINANCE_SYNC</td>
                </tr>
                <tr className="hover:bg-slate-50/50 transition">
                  <td className="py-3 px-5 font-bold text-slate-900">Total Asset Base Managed (AUM)</td>
                  <td className="py-3 px-5 text-right font-mono font-bold text-slate-900">₹{metrics.totalAUM.toFixed(2)} Cr</td>
                  <td className="py-3 px-5 text-right font-mono text-slate-500">₹{metrics.totalAUM.toFixed(2)} Cr</td>
                  <td className="py-3 px-5 text-right font-mono text-slate-900">₹{metrics.totalAUM.toFixed(2)} Cr</td>
                  <td className="py-3 px-5 text-center"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-100 text-[9px] font-bold rounded-full">REALTIME</span></td>
                  <td className="py-3 px-5 font-mono text-[9px] text-emerald-600 font-bold uppercase">WEALTH_SPECTRUM_SYNC</td>
                </tr>
                <tr className="hover:bg-slate-50/50 transition">
                  <td className="py-3 px-5 font-bold text-slate-900">Clients Portfolio & Active Units</td>
                  <td className="py-3 px-5 text-right font-mono font-bold">{metrics.activeClients} Accounts</td>
                  <td className="py-3 px-5 text-right font-mono text-slate-500">{metrics.activeClients} Accounts</td>
                  <td className="py-3 px-5 text-right font-mono text-slate-900">{metrics.activeClients} Accounts</td>
                  <td className="py-3 px-5 text-center"><span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-100 text-[9px] font-bold rounded-full">SYNCED</span></td>
                  <td className="py-3 px-5 font-mono text-[9px] text-emerald-600 font-bold uppercase">CRM_CLIENT_MASTER</td>
                </tr>
              </tbody>
            </table>
          )}

          {activeReportCategory === 'client-holding' && (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3.5 px-5">Client Name</th>
                  <th className="py-3.5 px-5">Family Unit</th>
                  <th className="py-3.5 px-5 text-right">Portfolio AUM</th>
                  <th className="py-3.5 px-5">Product Holdings</th>
                  <th className="py-3.5 px-5">Asset Allocation Split</th>
                  <th className="py-3.5 px-5 text-right">Current Market MV</th>
                  <th className="py-3.5 px-5 text-right">Unrealized Gain / Loss</th>
                  <th className="py-3.5 px-5 text-center">Last Review Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredData.clients.map(c => {
                  const gain = c.id === 'CLI-101' ? 14.5 : c.id === 'CLI-102' ? -1.8 : 8.2;
                  return (
                    <tr 
                      key={c.id} 
                      onClick={() => setDrillDownItem(c)}
                      className="hover:bg-slate-50/50 transition cursor-pointer"
                    >
                      <td className="py-3 px-5 font-bold text-slate-900">{c.name}</td>
                      <td className="py-3 px-5 text-slate-500">{c.familyName}</td>
                      <td className="py-3 px-5 text-right font-mono font-bold text-slate-950">₹{c.aum.toFixed(2)} Cr</td>
                      <td className="py-3 px-5">
                        <span className="truncate block max-w-[140px]" title="ASK IEP PMS, ASK Golden Decade AIF">ASK IEP PMS, Golden Decade</span>
                      </td>
                      <td className="py-3 px-5">
                        <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded font-medium text-slate-600">Eq 85% / Fi 15%</span>
                      </td>
                      <td className="py-3 px-5 text-right font-mono font-bold text-slate-950">₹{c.aum.toFixed(2)} Cr</td>
                      <td className={`py-3 px-5 text-right font-mono font-bold ${gain > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {gain > 0 ? `+₹${(c.aum * 0.14).toFixed(2)} Cr (${gain}%)` : `-₹${(c.aum * 0.02).toFixed(2)} Cr (${gain}%)`}
                      </td>
                      <td className="py-3 px-5 text-center font-mono font-semibold text-slate-500">{c.lastActivityDate}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

          {activeReportCategory === 'family-level' && (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3.5 px-5">Family Name</th>
                  <th className="py-3.5 px-5">Head of Family</th>
                  <th className="py-3.5 px-5 text-center">Registered Members Count</th>
                  <th className="py-3.5 px-5 text-right">Combined Portfolio AUM</th>
                  <th className="py-3.5 px-5">Core Products Held</th>
                  <th className="py-3.5 px-5 text-right">Family Revenue Contribution (YTD)</th>
                  <th className="py-3.5 px-5 text-center">Active PMS/AIF Requests</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredData.families.map(f => {
                  const matchingRequests = filteredData.requests.filter(r => r.familyName === f.name);
                  const revenueContribution = f.combinedAum * 0.0125;
                  return (
                    <tr 
                      key={f.id} 
                      onClick={() => setDrillDownItem(f)}
                      className="hover:bg-slate-50/50 transition cursor-pointer"
                    >
                      <td className="py-3 px-5 font-bold text-slate-900">{f.name}</td>
                      <td className="py-3 px-5 font-medium text-slate-600">{f.headName}</td>
                      <td className="py-3 px-5 text-center font-mono font-bold">{f.members.length} members</td>
                      <td className="py-3 px-5 text-right font-mono font-bold text-slate-900">₹{f.combinedAum.toFixed(2)} Cr</td>
                      <td className="py-3 px-5 truncate max-w-[180px]">{f.activeInvestments.join(', ')}</td>
                      <td className="py-3 px-5 text-right font-mono font-bold text-emerald-600">₹{(revenueContribution * 100).toFixed(2)} L</td>
                      <td className="py-3 px-5 text-center font-mono">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${matchingRequests.length > 0 ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-500'}`}>
                          {matchingRequests.length} Pending
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

          {activeReportCategory === 'investment' && (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3.5 px-5">Capital Event Date</th>
                  <th className="py-3.5 px-5">Client Name</th>
                  <th className="py-3.5 px-5">Product Unit</th>
                  <th className="py-3.5 px-5">Investment / Transaction Type</th>
                  <th className="py-3.5 px-5 text-right">Amount (Crores)</th>
                  <th className="py-3.5 px-5">Operation Status</th>
                  <th className="py-3.5 px-5">Assigned Principal RM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredData.requests.map(req => (
                  <tr 
                    key={req.id} 
                    onClick={() => setDrillDownItem(req)}
                    className="hover:bg-slate-50/50 transition cursor-pointer"
                  >
                    <td className="py-3 px-5 font-mono text-slate-400">{req.createdAt}</td>
                    <td className="py-3 px-5 font-semibold text-slate-800">{req.clientName}</td>
                    <td className="py-3 px-5 text-slate-600">{req.product}</td>
                    <td className="py-3 px-5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${req.type === 'Redemption' ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700'}`}>
                        {req.type}
                      </span>
                    </td>
                    <td className={`py-3 px-5 text-right font-mono font-bold ${req.type === 'Redemption' ? 'text-rose-600' : 'text-emerald-600'}`}>
                      ₹{req.amount.toFixed(2)} Cr
                    </td>
                    <td className="py-3 px-5">
                      <span className={`px-2 py-0.5 rounded-full border text-[9px] font-bold ${getStatusBadgeClass(req.status)}`}>
                        {req.status}
                      </span>
                    </td>
                    <td className="py-3 px-5 font-medium text-slate-500">Amit Sharma</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeReportCategory === 'brokerage-revenue' && (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3.5 px-5">Consolidation Month</th>
                  <th className="py-3.5 px-5">Client Name</th>
                  <th className="py-3.5 px-5">Family Group</th>
                  <th className="py-3.5 px-5">Active Investment Product</th>
                  <th className="py-3.5 px-5 text-right">RM Brokerage Accrued</th>
                  <th className="py-3.5 px-5 text-right">Advisory Fee Revenue</th>
                  <th className="py-3.5 px-5">Managing Advisor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredData.clients.map(c => {
                  const brokerage = c.aum * 0.0045 / 12;
                  const revenue = c.aum * 0.0125 / 12;
                  return (
                    <tr 
                      key={c.id} 
                      onClick={() => setDrillDownItem(c)}
                      className="hover:bg-slate-50/50 transition cursor-pointer"
                    >
                      <td className="py-3 px-5 font-semibold text-slate-700">June 2026</td>
                      <td className="py-3 px-5 font-bold text-slate-900">{c.name}</td>
                      <td className="py-3 px-5 text-slate-500">{c.familyName}</td>
                      <td className="py-3 px-5">ASK IEP PMS Equity Strategy</td>
                      <td className="py-3 px-5 text-right font-mono text-emerald-600 font-bold">₹{(brokerage * 100).toFixed(2)} Lakhs</td>
                      <td className="py-3 px-5 text-right font-mono text-[#C5A059] font-bold">₹{(revenue * 100).toFixed(2)} Lakhs</td>
                      <td className="py-3 px-5 font-mono text-slate-400">Amit Sharma</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

          {activeReportCategory === 'activities' && (
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3.5 px-5">Activity Metric Dimension</th>
                  <th className="py-3.5 px-5 text-center">Total Volume Logged</th>
                  <th className="py-3.5 px-5 text-center">Status Completed</th>
                  <th className="py-3.5 px-5 text-center">Status Pending</th>
                  <th className="py-3.5 px-5 text-center">Client Coverage Ratio %</th>
                  <th className="py-3.5 px-5">Conversion / Progress Trend</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 font-sans">
                <tr className="hover:bg-slate-50/50 transition">
                  <td className="py-3.5 px-5 font-bold text-slate-900">Prospect / Client Meetings Conducted</td>
                  <td className="py-3.5 px-5 text-center font-mono font-bold text-slate-800">{filteredData.meetings.length}</td>
                  <td className="py-3.5 px-5 text-center font-mono font-semibold text-emerald-600">
                    {filteredData.meetings.filter(m => m.status === 'Completed').length}
                  </td>
                  <td className="py-3.5 px-5 text-center font-mono font-semibold text-amber-600">
                    {filteredData.meetings.filter(m => m.status !== 'Completed').length}
                  </td>
                  <td className="py-3.5 px-5 text-center font-mono font-bold text-slate-700">85%</td>
                  <td className="py-3.5 px-5">
                    <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-bold">80% MOM Conversions</span>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/50 transition">
                  <td className="py-3.5 px-5 font-bold text-slate-900">CRM Phone Calls Registered</td>
                  <td className="py-3.5 px-5 text-center font-mono font-bold text-slate-800">{filteredData.calls.length}</td>
                  <td className="py-3.5 px-5 text-center font-mono font-semibold text-emerald-600">
                    {filteredData.calls.filter(c => c.status === 'Completed').length}
                  </td>
                  <td className="py-3.5 px-5 text-center font-mono font-semibold text-amber-600">
                    {filteredData.calls.filter(c => c.status !== 'Completed').length}
                  </td>
                  <td className="py-3.5 px-5 text-center font-mono font-bold text-slate-700">100%</td>
                  <td className="py-3.5 px-5">
                    <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-bold">Daily CRM Logs OK</span>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/50 transition">
                  <td className="py-3.5 px-5 font-bold text-slate-900">RM To-Do Action Items & Tasks</td>
                  <td className="py-3.5 px-5 text-center font-mono font-bold text-slate-800">{filteredData.tasks.length}</td>
                  <td className="py-3.5 px-5 text-center font-mono font-semibold text-emerald-600">
                    {filteredData.tasks.filter(t => t.status === 'Completed').length}
                  </td>
                  <td className="py-3.5 px-5 text-center font-mono font-semibold text-amber-600">
                    {filteredData.tasks.filter(t => t.status !== 'Completed').length}
                  </td>
                  <td className="py-3.5 px-5 text-center font-mono font-bold text-slate-700">72%</td>
                  <td className="py-3.5 px-5">
                    <span className="text-[10px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded font-bold">3 Tasks Pending</span>
                  </td>
                </tr>
              </tbody>
            </table>
          )}
        </div>

        {/* Sync Status Footer stamp */}
        <div className="bg-slate-50 px-6 py-3.5 border-t border-slate-200 text-[10px] text-slate-500 font-mono text-center flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>AUTHENTICATED COMPLIANCE SYNC ID: ASK-BI-2026-PCG</span>
          </div>
          <span className="font-sans font-medium text-slate-400">
            Business data consolidated from Zoho CRM, Wealth Spectrum, and Reporting Data Layer.
          </span>
        </div>

      </div>

    </div>
  );
}

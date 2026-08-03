/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Search, SlidersHorizontal, UserPlus, PhoneCall, Calendar, 
  CheckSquare, ChevronRight, Eye, Briefcase, Filter, X 
} from 'lucide-react';
import { Client, Family } from '../types';

interface MyClientsProps {
  clients: Client[];
  families: Family[];
  onSelectClient: (id: string) => void;
  onNavigate: (screen: string) => void;
  onTriggerQuickAction: (actionType: 'call' | 'meeting' | 'task', clientId: string) => void;
}

export default function MyClients({
  clients,
  families,
  onSelectClient,
  onNavigate,
  onTriggerQuickAction
}: MyClientsProps) {
  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [familySearchTerm, setFamilySearchTerm] = useState('');
  const [selectedSegment, setSelectedSegment] = useState<string>('All');
  const [selectedAumRange, setSelectedAumRange] = useState<string>('All');
  const [selectedProductHolding, setSelectedProductHolding] = useState<string>('All');
  const [selectedActivity, setSelectedActivity] = useState<string>('All');
  const [selectedPriority, setSelectedPriority] = useState<string>('All');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // Filter Logic
  const filteredClients = clients.filter(client => {
    // Search Term
    if (searchTerm && !client.name.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    // Family Search
    if (familySearchTerm && !client.familyName.toLowerCase().includes(familySearchTerm.toLowerCase())) {
      return false;
    }
    // Segment Filter
    if (selectedSegment !== 'All' && client.segment !== selectedSegment) {
      return false;
    }
    // Priority Filter
    if (selectedPriority !== 'All' && client.priority !== selectedPriority) {
      return false;
    }
    // AUM Range Filter
    if (selectedAumRange !== 'All') {
      if (selectedAumRange === 'Under 20Cr' && client.aum >= 20) return false;
      if (selectedAumRange === '20Cr - 40Cr' && (client.aum < 20 || client.aum > 40)) return false;
      if (selectedAumRange === 'Over 40Cr' && client.aum <= 40) return false;
    }
    // Product Holding Filter - (Simulated based on client specific schemas)
    if (selectedProductHolding !== 'All') {
      if (selectedProductHolding === 'PMS' && client.segment === 'HNI' && client.id === 'CLI-103') return false; // simulated holding filter
    }
    // Last Activity Date Filter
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

  const handleOpenClient360 = (id: string) => {
    onSelectClient(id);
    onNavigate('client360');
  };

  const handleViewPortfolio = (id: string) => {
    onSelectClient(id);
    onNavigate('portfolio');
  };

  return (
    <div className="space-y-6" id="client-search-container">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif text-slate-900 font-semibold tracking-tight">Client Search</h1>
          <p className="text-slate-500 text-xs mt-0.5">
            Query and manage client metadata directly sourced from Zoho CRM and Wealth Spectrum databases.
          </p>
        </div>
      </div>

      {/* Filter and Search Panel */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Main Name Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by Client Name (e.g. Rajiv Mehta)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-lg text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-brand-gold focus:bg-white transition shadow-2xs"
            />
          </div>

          {/* Family Search */}
          <div className="relative w-full lg:w-64">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by Family Name..."
              value={familySearchTerm}
              onChange={(e) => setFamilySearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-lg text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-brand-gold focus:bg-white transition shadow-2xs"
            />
          </div>

          {/* Primary Quick Filters */}
          <div className="flex gap-2">
            <button 
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 border rounded-lg text-xs font-bold transition shadow-3xs cursor-pointer ${
                showAdvancedFilters || selectedSegment !== 'All' || selectedPriority !== 'All'
                  ? 'bg-slate-900 border-slate-900 text-brand-gold'
                  : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>
            {(searchTerm || familySearchTerm || selectedSegment !== 'All' || selectedAumRange !== 'All' || selectedProductHolding !== 'All' || selectedActivity !== 'All' || selectedPriority !== 'All') && (
              <button 
                onClick={resetFilters}
                className="flex items-center gap-1.5 px-3 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-500 font-semibold text-xs rounded-lg shadow-3xs cursor-pointer"
              >
                <X className="w-3.5 h-3.5" /> Clear
              </button>
            )}
          </div>
        </div>

        {/* Advanced Filters Expandable Grid */}
        {showAdvancedFilters && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 pt-4 border-t border-slate-100 animate-slide-down text-xs">
            {/* Segment */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Segment</label>
              <select 
                value={selectedSegment}
                onChange={(e) => setSelectedSegment(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-medium text-slate-800"
              >
                <option value="All">All Segments</option>
                <option value="HNI">HNI</option>
                <option value="UHNI">UHNI</option>
                <option value="Family Office">Family Office</option>
              </select>
            </div>

            {/* AUM Range */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">AUM Range</label>
              <select 
                value={selectedAumRange}
                onChange={(e) => setSelectedAumRange(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-medium text-slate-800"
              >
                <option value="All">All AUM Ranges</option>
                <option value="Under 20Cr">Under ₹20 Cr</option>
                <option value="20Cr - 40Cr">₹20 Cr - ₹40 Cr</option>
                <option value="Over 40Cr">Over ₹40 Cr</option>
              </select>
            </div>

            {/* Product Holding */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Product Holding</label>
              <select 
                value={selectedProductHolding}
                onChange={(e) => setSelectedProductHolding(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-medium text-slate-800"
              >
                <option value="All">All PMS/AIFs</option>
                <option value="PMS">Portfolio Management (PMS)</option>
                <option value="AIF">Alternative Investments (AIF)</option>
                <option value="Mutual Funds">Mutual Funds</option>
              </select>
            </div>

            {/* Last Activity */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Last Activity</label>
              <select 
                value={selectedActivity}
                onChange={(e) => setSelectedActivity(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-medium text-slate-800"
              >
                <option value="All">All Activities</option>
                <option value="Within 7 Days">Within 7 Days</option>
                <option value="7 - 14 Days">7 - 14 Days</option>
                <option value="Over 14 Days">Over 14 Days</option>
              </select>
            </div>

            {/* Priority */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Priority Segment</label>
              <select 
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-medium text-slate-800"
              >
                <option value="All">All Priorities</option>
                <option value="High">High Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="Low">Low Priority</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Main Results Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-5">Client Name</th>
                <th className="py-3.5 px-5">Family Unit</th>
                <th className="py-3.5 px-5">Segment</th>
                <th className="py-3.5 px-5 text-right">AUM Value</th>
                <th className="py-3.5 px-5 text-right">Portfolio Value</th>
                <th className="py-3.5 px-5">Last Activity</th>
                <th className="py-3.5 px-5 text-center">Pending Tasks</th>
                <th className="py-3.5 px-5">Next Meeting</th>
                <th className="py-3.5 px-5 text-right pr-6">Servicing Controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredClients.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-slate-400">
                    No client records match the selected filter parameters.
                  </td>
                </tr>
              ) : (
                filteredClients.map(client => (
                  <tr key={client.id} className="hover:bg-slate-50/50 transition">
                    {/* Name */}
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-slate-900 text-brand-gold flex items-center justify-center text-[10px] font-bold font-serif shadow-xs">
                          {client.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <button 
                            onClick={() => handleOpenClient360(client.id)}
                            className="font-serif font-bold text-slate-900 hover:text-brand-gold hover:underline text-left cursor-pointer"
                          >
                            {client.name}
                          </button>
                          <div className="text-[9px] text-slate-400 font-mono mt-0.5">{client.id} | PAN: {client.pan}</div>
                        </div>
                      </div>
                    </td>

                    {/* Family */}
                    <td className="py-4 px-5 font-semibold text-slate-600">{client.familyName}</td>

                    {/* Segment */}
                    <td className="py-4 px-5">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                        client.segment === 'UHNI' ? 'bg-brand-gold/15 text-brand-gold border border-brand-gold/10' :
                        client.segment === 'Family Office' ? 'bg-slate-950 text-white' :
                        'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}>
                        {client.segment}
                      </span>
                    </td>

                    {/* AUM */}
                    <td className="py-4 px-5 text-right font-mono font-bold text-slate-800">
                      ₹{client.aum.toFixed(2)} Cr
                    </td>

                    {/* Portfolio Value */}
                    <td className="py-4 px-5 text-right font-mono font-semibold text-slate-700">
                      ₹{client.portfolioValue.toFixed(2)} Cr
                    </td>

                    {/* Last Activity */}
                    <td className="py-4 px-5 font-mono text-slate-500">{client.lastActivityDate}</td>

                    {/* Pending Tasks */}
                    <td className="py-4 px-5 text-center">
                      <span className={`inline-block w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center font-mono ${
                        client.pendingTaskCount > 0 ? 'bg-rose-100 text-rose-700 font-black' : 'bg-slate-100 text-slate-400'
                      }`}>
                        {client.pendingTaskCount}
                      </span>
                    </td>

                    {/* Next Meeting */}
                    <td className="py-4 px-5 font-mono text-slate-500 font-semibold text-brand-gold">
                      {client.nextMeetingDate || '--'}
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-5 text-right pr-6">
                      <div className="flex items-center justify-end gap-1.5">
                        <button 
                          onClick={() => handleOpenClient360(client.id)}
                          title="Open Client 360 Workspace"
                          className="p-1.5 bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 rounded transition cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => handleViewPortfolio(client.id)}
                          title="View Portfolio Details"
                          className="p-1.5 bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 rounded transition cursor-pointer"
                        >
                          <Briefcase className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-px h-4 bg-slate-200 mx-1"></span>
                        <button 
                          onClick={() => onTriggerQuickAction('call', client.id)}
                          title="Log Outgoing Call"
                          className="p-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded transition cursor-pointer"
                        >
                          <PhoneCall className="w-3.5 h-3.5 text-slate-500" />
                        </button>
                        <button 
                          onClick={() => onTriggerQuickAction('meeting', client.id)}
                          title="Schedule Meeting"
                          className="p-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded transition cursor-pointer"
                        >
                          <Calendar className="w-3.5 h-3.5 text-slate-500" />
                        </button>
                        <button 
                          onClick={() => onTriggerQuickAction('task', client.id)}
                          title="Assign Pending Task"
                          className="p-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded transition cursor-pointer"
                        >
                          <CheckSquare className="w-3.5 h-3.5 text-slate-500" />
                        </button>
                      </div>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Sync Status Footer */}
        <div className="bg-slate-50 px-5 py-3.5 border-t border-slate-200 text-[10px] text-slate-400 font-mono flex items-center gap-1.5 justify-center">
          <SlidersHorizontal className="w-3.5 h-3.5" /> LIVE CONNECTION TO ZOHO_CRM ARCHIVE • RE-STAMPED AUTOMATICALLY EVERY 15 MINUTES
        </div>
      </div>
    </div>
  );
}

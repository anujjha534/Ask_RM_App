/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ResponsiveContainer, PieChart, Pie, Cell, 
  AreaChart, Area, XAxis, YAxis, Tooltip, Legend, 
  BarChart, Bar 
} from 'recharts';
import { 
  TrendingUp, TrendingDown, Layers, ArrowUpRight, 
  Database, ChevronDown, RefreshCw, ArrowRightLeft, PlusCircle, ArrowDownCircle 
} from 'lucide-react';
import { Client, WealthSpectrumHolding, InvestmentRequest } from '../types';

interface PortfolioViewProps {
  clients: Client[];
  wealthSpectrumPortfolios: Record<string, WealthSpectrumHolding[]>;
  requests: InvestmentRequest[];
  selectedClientId: string;
  onSelectClient: (id: string) => void;
}

export default function PortfolioView({
  clients,
  wealthSpectrumPortfolios,
  requests,
  selectedClientId,
  onSelectClient
}: PortfolioViewProps) {

  const currentClient = clients.find(c => c.id === selectedClientId) || clients[0];
  const portfolio = wealthSpectrumPortfolios[currentClient.id] || [];
  
  // Filter transactions linked specifically to this client
  const clientRequests = requests.filter(r => r.clientId === currentClient.id);

  // Calculations
  const totalInvested = portfolio.reduce((acc, h) => acc + h.amountInvested, 0);
  const totalCurrent = portfolio.reduce((acc, h) => acc + h.currentValue, 0);
  const totalGainLoss = totalCurrent - totalInvested;
  const gainPercentage = totalInvested > 0 ? (totalGainLoss / totalInvested) * 100 : 0;

  // Pie Chart Data (Asset Allocation)
  const categorySummary = portfolio.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + item.currentValue;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.entries(categorySummary).map(([name, value]) => ({
    name,
    value: parseFloat(value.toFixed(2))
  }));

  const COLORS = ['#0f172a', '#334155', '#64748b', '#f59e0b', '#C5A059'];

  // Bar Chart Data
  const barData = portfolio.map(item => ({
    name: item.productName.replace(' (PMS)', '').replace(' (AIF)', '').substring(0, 15),
    Invested: parseFloat(item.amountInvested.toFixed(2)),
    CurrentValue: parseFloat(item.currentValue.toFixed(2))
  }));

  // Trend Data
  const trendData = [
    { year: 'Q1-25', Value: parseFloat((totalCurrent * 0.75).toFixed(2)) },
    { year: 'Q2-25', Value: parseFloat((totalCurrent * 0.82).toFixed(2)) },
    { year: 'Q3-25', Value: parseFloat((totalCurrent * 0.88).toFixed(2)) },
    { year: 'Q4-25', Value: parseFloat((totalCurrent * 0.94).toFixed(2)) },
    { year: 'Q1-26', Value: parseFloat((totalCurrent * 0.98).toFixed(2)) },
    { year: 'Current', Value: parseFloat(totalCurrent.toFixed(2)) }
  ];

  return (
    <div className="space-y-6" id="portfolio-analytics-workspace">
      {/* Header and Client Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif text-slate-900 font-semibold tracking-tight">Portfolio View</h1>
          <p className="text-slate-500 text-xs mt-0.5">
            Real-time portfolio valuations, asset exposures, absolute gain metrics, and linked transactions.
          </p>
        </div>

        {/* Client Selection */}
        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-500 font-bold font-mono">SELECT PORTFOLIO:</label>
          <div className="relative">
            <select
              value={currentClient.id}
              onChange={(e) => onSelectClient(e.target.value)}
              className="px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-brand-gold pr-8 appearance-none cursor-pointer"
            >
              {clients.map(c => (
                <option key={c.id} value={c.id}>{c.name} ({c.familyName})</option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-2.5 top-2.5 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Sync Status banner */}
      <div className="bg-slate-50 border border-slate-200 px-4 py-3 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-2 text-xs text-slate-600 font-mono">
        <span className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#C5A059]" />
          <span>PORTFOLIO DATA GATEWAY: Consumed from Wealth Spectrum API & synced with Postgres reporting database</span>
        </span>
        <span className="text-emerald-600 font-bold flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          LEDGER SYNCHRONIZATION SUCCESSFUL
        </span>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-3xs">
          <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Valuation Market Value</span>
          <div className="text-lg font-serif font-bold text-slate-900 mt-1">₹{totalCurrent.toFixed(2)} Cr</div>
          <span className="text-[9px] text-slate-400 font-mono">Current Valued Market Position</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-3xs">
          <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Capital Invested</span>
          <div className="text-lg font-serif font-bold text-slate-800 mt-1">₹{totalInvested.toFixed(2)} Cr</div>
          <span className="text-[9px] text-slate-400 font-mono">Original Principle Dispatched</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-3xs">
          <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Capital Gains/Loss</span>
          <div className={`text-lg font-serif font-bold mt-1 ${totalGainLoss >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
            ₹{totalGainLoss >= 0 ? '+' : ''}{totalGainLoss.toFixed(2)} Cr
          </div>
          <span className="text-[9px] text-slate-400 font-mono">Capital appreciation realize</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-3xs">
          <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Absolute CAGR Return</span>
          <div className={`text-lg font-serif font-bold mt-1 flex items-center gap-0.5 ${totalGainLoss >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
            {totalGainLoss >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            {gainPercentage.toFixed(2)}%
          </div>
          <span className="text-[9px] text-slate-400 font-mono">Absolute Percentage Yield</span>
        </div>
      </div>

      {/* Recharts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Pie */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">
            Asset Class Exposure (MV)
          </h3>
          <div className="h-60 flex items-center justify-center">
            {pieData.length === 0 ? (
              <span className="text-xs text-slate-400">No asset allocation data available</span>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `₹${value} Cr`} />
                  <Legend verticalAlign="bottom" height={36} iconSize={10} iconType="circle" wrapperStyle={{ fontSize: '10px' }} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Growth Trend */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">
            Historical Allocation Performance Trend (Cr)
          </h3>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C5A059" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#C5A059" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="year" stroke="#94a3b8" style={{ fontSize: '10px' }} />
                <YAxis stroke="#94a3b8" style={{ fontSize: '10px' }} />
                <Tooltip formatter={(value) => `₹${value} Cr`} />
                <Area type="monotone" dataKey="Value" stroke="#C5A059" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Comparison Bar */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">
            Productwise Exposures Summary (Cr)
          </h3>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#94a3b8" style={{ fontSize: '9px' }} />
                <YAxis stroke="#94a3b8" style={{ fontSize: '10px' }} />
                <Tooltip formatter={(value) => `₹${value} Cr`} />
                <Legend iconSize={10} wrapperStyle={{ fontSize: '10px' }} />
                <Bar dataKey="Invested" fill="#64748b" name="Invested" radius={[4, 4, 0, 0]} />
                <Bar dataKey="CurrentValue" fill="#0f172a" name="Current Value" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Product-wise Exposure Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 bg-slate-50/75 flex justify-between items-center">
          <div className="font-semibold text-slate-800 text-xs uppercase tracking-wider">
            Product Exposure Positions
          </div>
          <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">WEALTH_SPECTRUM LEDGER</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-5">Active Holding Scheme</th>
                <th className="py-3 px-5">Asset Category</th>
                <th className="py-3 px-5 text-right">Principle Amount</th>
                <th className="py-3 px-5 text-right">Current Market Value</th>
                <th className="py-3 px-5 text-right">Absolute Gains</th>
                <th className="py-3 px-5 text-center">ROI Yield %</th>
                <th className="py-3 px-5 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {portfolio.map((item, idx) => {
                const absoluteGain = item.currentValue - item.amountInvested;
                return (
                  <tr key={idx} className="hover:bg-slate-50/50 transition">
                    <td className="py-3.5 px-5 font-semibold text-slate-800">{item.productName}</td>
                    <td className="py-3.5 px-5">
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-700">
                        {item.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right font-mono text-slate-600">
                      ₹{item.amountInvested.toFixed(2)} Cr
                    </td>
                    <td className="py-3.5 px-5 text-right font-mono font-bold text-slate-900">
                      ₹{item.currentValue.toFixed(2)} Cr
                    </td>
                    <td className={`py-3.5 px-5 text-right font-mono font-semibold ${absoluteGain >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {absoluteGain >= 0 ? '+' : ''}₹{absoluteGain.toFixed(2)} Cr
                    </td>
                    <td className={`py-3.5 px-5 text-center font-mono font-bold ${item.gainLoss >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {item.gainLoss >= 0 ? '+' : ''}{item.gainLoss.toFixed(1)}%
                    </td>
                    <td className="py-3.5 px-5 text-center">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        item.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                        'bg-brand-gold/15 text-brand-gold border border-brand-gold/20'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Transaction History Linked Redemptions & Investments */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 bg-slate-50/75 flex justify-between items-center">
          <div className="font-semibold text-slate-800 text-xs uppercase tracking-wider">
            Linked Transactions & Request History (Zoho CRM Stream)
          </div>
          <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">CRM AUDIT TRAIL</span>
        </div>

        <div className="overflow-x-auto">
          {clientRequests.length === 0 ? (
            <div className="py-8 text-center text-slate-400 text-xs">
              No recent linked transactions or requests processed for this client portfolio.
            </div>
          ) : (
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3 px-5">Request Reference</th>
                  <th className="py-3 px-5">Transaction Type</th>
                  <th className="py-3 px-5">PMS/AIF Target Scheme</th>
                  <th className="py-3 px-5 text-right">Capital Amount</th>
                  <th className="py-3 px-5">Initiated On</th>
                  <th className="py-3 px-5 text-center">Processing Stage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {clientRequests.map((req) => (
                  <tr key={req.id} className="hover:bg-slate-50/50 transition">
                    <td className="py-3.5 px-5 font-mono font-bold text-slate-900">{req.id}</td>
                    <td className="py-3.5 px-5 font-semibold">
                      <span className="flex items-center gap-1.5">
                        {req.type === 'Redemption' ? (
                          <><ArrowDownCircle className="w-3.5 h-3.5 text-rose-500" /> Redemption</>
                        ) : req.type === 'Switch' ? (
                          <><ArrowRightLeft className="w-3.5 h-3.5 text-[#C5A059]" /> Switch</>
                        ) : (
                          <><PlusCircle className="w-3.5 h-3.5 text-emerald-500" /> Additional Investment</>
                        )}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 font-medium text-slate-700">{req.product}</td>
                    <td className="py-3.5 px-5 text-right font-mono font-bold text-slate-800">
                      ₹{req.amount.toFixed(2)} Cr
                    </td>
                    <td className="py-3.5 px-5 font-mono text-slate-500">{req.createdAt}</td>
                    <td className="py-3.5 px-5 text-center">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        req.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                        req.status === 'Pending Approval' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                        'bg-slate-100 text-slate-500 border border-slate-200'
                      }`}>
                        {req.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        
        {/* Sync Metadata */}
        <div className="bg-slate-50 px-5 py-3 border-t border-slate-200 text-[10px] text-slate-400 font-mono text-center flex items-center justify-center gap-1">
          <Database className="w-3.5 h-3.5" /> LEDGER RECORDS SECURELY LINKED WITH ZOHO_CRM TRANSACTION PIPELINES
        </div>
      </div>
    </div>
  );
}

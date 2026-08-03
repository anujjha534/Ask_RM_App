/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Bell, Mail, MessageCircle, AlertCircle, RefreshCw, 
  Layers, Database, ArrowRight, UserCheck, MessageSquare, 
  CheckCheck, Inbox, ArrowUpRight, TrendingUp 
} from 'lucide-react';
import { Notification } from '../types';

interface NotificationsProps {
  notifications: Notification[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
}

export default function Notifications({
  notifications,
  onMarkRead,
  onMarkAllRead
}: NotificationsProps) {

  const [activeFilter, setActiveFilter] = useState<string>('All');

  const categories = ['All', 'Investment alert', 'Activity Reminder', 'System Status Update', 'WhatsApp Feed'];

  const filteredNotifications = notifications.filter(item => {
    if (activeFilter === 'All') return true;
    return item.category === activeFilter;
  });

  const getIcon = (cat: string) => {
    switch (cat) {
      case 'Investment alert':
        return <TrendingUp className="w-4 h-4 text-emerald-500" />;
      case 'Activity Reminder':
        return <Bell className="w-4 h-4 text-brand-gold" />;
      case 'WhatsApp Feed':
        return <MessageCircle className="w-4 h-4 text-emerald-600" />;
      case 'System Status Update':
        return <Layers className="w-4 h-4 text-slate-500" />;
      default:
        return <Bell className="w-4 h-4 text-[#C5A059]" />;
    }
  };

  return (
    <div className="space-y-6" id="notifications-workspace">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif text-slate-900 font-semibold tracking-tight">Notifications</h1>
          <p className="text-slate-500 text-xs mt-0.5">
            Synchronized system alerts reporting live updates from Outlook, WhatsApp, and Zoho CRM.
          </p>
        </div>

        <button 
          onClick={onMarkAllRead}
          className="text-xs text-brand-gold hover:text-brand-gold/80 font-bold flex items-center gap-1.5 border border-slate-200 bg-white px-3.5 py-1.5 rounded-lg shadow-sm transition hover:bg-slate-50 cursor-pointer"
        >
          <CheckCheck className="w-4 h-4 text-emerald-600" /> Acknowledge All Alerts
        </button>
      </div>

      {/* Sync Status Banner */}
      <div className="bg-slate-50 border border-slate-200 px-4 py-3 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-2 text-xs text-slate-600 font-mono">
        <span className="flex items-center gap-2">
          <Database className="w-4 h-4 text-[#C5A059]" />
          <span>ALERT SIGNAL STREAM: Connected with Zoho CRM triggers, Twilio/Gupshup WhatsApp nodes, and Exchange Server</span>
        </span>
        <span className="text-emerald-600 font-bold flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          STREAM OPERATIONAL
        </span>
      </div>

      {/* Categories Bar */}
      <div className="flex flex-wrap gap-2 text-xs font-sans">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`px-3 py-1.5 rounded-lg border font-bold transition cursor-pointer ${
              activeFilter === cat ? 'bg-slate-900 text-brand-gold border-slate-900 shadow-xs' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat === 'All' ? 'All Alerts' : cat}
          </button>
        ))}
      </div>

      {/* Notification Cards */}
      <div className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <div className="bg-white py-12 rounded-xl border border-slate-200 text-center text-slate-400 font-medium text-xs">
            No active alerts are currently logged in this category.
          </div>
        ) : (
          filteredNotifications.map((notif) => {
            return (
              <div 
                key={notif.id}
                className={`p-4 bg-white rounded-xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  notif.read ? 'border-slate-200 opacity-65' : 'border-slate-900 ring-1 ring-slate-950 shadow-xs'
                }`}
              >
                
                {/* Information block */}
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-slate-100 rounded-lg mt-0.5 shrink-0">
                    {getIcon(notif.category)}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-100 px-1.5 py-0.2 rounded uppercase">
                        {notif.category}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono font-medium">{notif.timestamp}</span>
                    </div>
                    <h4 className="font-semibold text-slate-900 text-xs">{notif.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{notif.description}</p>
                  </div>
                </div>

                {/* Omni channels status indicators */}
                <div className="flex items-center gap-6 shrink-0 md:border-l border-slate-200 md:pl-6 text-[10px] font-mono">
                  
                  {/* Channels visual indicators */}
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[9px] font-bold text-slate-400 block uppercase">Synchronized Channels:</span>
                    <div className="flex gap-2">
                      <span className="px-2 py-0.5 rounded flex items-center gap-1 font-bold bg-slate-900 text-white border border-slate-900">
                        In-App
                      </span>
                      
                      <span className="px-2 py-0.5 rounded flex items-center gap-1 font-bold bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/10">
                        <Mail className="w-3 h-3" /> Outlook
                      </span>

                      <span className={`px-2 py-0.5 rounded flex items-center gap-1 font-bold border ${
                        notif.whatsappMessage ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-slate-50 text-slate-400 border-slate-200'
                      }`}>
                        <MessageCircle className="w-3 h-3" /> WhatsApp
                      </span>
                    </div>
                  </div>

                  {/* Mark read button */}
                  {!notif.read && (
                    <button 
                      onClick={() => onMarkRead(notif.id)}
                      className="text-xs font-bold font-mono text-slate-950 hover:text-brand-gold hover:underline border border-slate-200 rounded bg-slate-50 px-2.5 py-1 cursor-pointer transition"
                    >
                      Acknowledge
                    </button>
                  )}
                  {notif.read && (
                    <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1 font-mono uppercase">
                      ✓ Logged
                    </span>
                  )}

                </div>

              </div>
            );
          })
        )}
      </div>

    </div>
  );
}

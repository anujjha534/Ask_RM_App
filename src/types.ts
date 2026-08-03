/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Client {
  id: string;
  name: string;
  pan: string;
  segment: 'HNI' | 'UHNI' | 'Family Office';
  riskProfile: 'Conservative' | 'Moderate' | 'Balanced' | 'Growth' | 'Aggressive';
  rm: string;
  email: string;
  phone: string;
  familyId: string;
  familyName: string;
  aum: number; // in Crores INR
  lastActivityDate: string;
  status: 'Active' | 'Inactive';
  portfolioValue: number; // current value in Crores
  pendingTaskCount: number;
  nextMeetingDate?: string;
  priority: 'High' | 'Medium' | 'Low';
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  role: string;
  email: string;
  phone: string;
  pan: string;
  aum: number; // in Crores INR
}

export interface Family {
  id: string;
  name: string;
  headName: string;
  members: FamilyMember[];
  combinedAum: number; // in Crores INR
  holdingsDistribution: { name: string; value: number }[];
  activeInvestments: string[];
}

export interface CallRecord {
  id: string;
  subject: string;
  clientName: string;
  clientId: string;
  familyName: string;
  callType: 'Incoming' | 'Outgoing';
  date: string;
  time: string;
  duration: string;
  purpose: string;
  notes: string;
  outcome: string;
  nextFollowUpDate: string;
  status: 'Completed' | 'Pending' | 'In Progress';
}

export interface MeetingRecord {
  id: string;
  subject: string;
  clientName: string;
  clientId: string;
  familyName: string;
  date: string;
  startTime: string;
  endTime: string;
  locationMode: string;
  attendees: string;
  agenda: string;
  notes: string;
  outcome: string;
  followUpRequired: boolean;
  followUpDate: string;
  status: 'Completed' | 'Pending' | 'In Progress';
}

export interface TaskRecord {
  id: string;
  subject: string;
  clientName: string;
  clientId: string;
  familyName: string;
  priority: 'High' | 'Medium' | 'Low';
  dueDate: string;
  reminder: string;
  description: string;
  status: 'Open' | 'Completed';
  owner: string;
}

export interface MOMData {
  id: string;
  meetingTitle: string;
  clientName: string;
  familyName: string;
  meetingDate: string;
  meetingMode: string;
  attendees: string;
  discussionSummary: string;
  keyDecisions: string;
  actionItems: string[];
  owner: string;
  dueDate: string;
  followUpRequired: boolean;
  linkedTask: string;
  linkedClient: string;
  linkedFamily: string;
}

export interface WealthSpectrumHolding {
  productName: string;
  amountInvested: number; // in Crores INR
  currentValue: number; // in Crores INR
  gainLoss: number; // Percentage
  status: 'Active' | 'Matured' | 'Pending Allocation';
  category: 'PMS' | 'AIF' | 'Mutual Funds' | 'Structured Products' | 'REITs';
}

export interface InvestmentRequest {
  id: string; // REQ-XXXX
  clientId: string;
  clientName: string;
  familyName: string;
  type: 'Redemption' | 'Additional Investment' | 'Switch';
  product: string;
  amount: number; // in Crores INR
  status: 'Pending Approval' | 'Approved' | 'Rejected' | 'Completed';
  createdAt: string;
}

export interface Notification {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  category: 'Meeting Reminder' | 'Call Follow-up Reminder' | 'Task Due Reminder' | 'Portfolio Alert' | 'Birthday / Anniversary Reminder' | 'Investment Request Update' | 'Redemption Request Update' | 'WhatsApp Notification Log';
  read: boolean;
  whatsappMessage?: string;
}

export interface ZohoDeskCase {
  id: string;
  entityId: string;
  entityName: string;
  entityType: 'Client' | 'Prospect';
  subject: string;
  category: 'Portfolio Query' | 'Compliance & KYC' | 'Redemption / Switch' | 'Taxation Query' | 'Technical Support' | 'Other';
  priority: 'High' | 'Medium' | 'Low';
  description: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  createdAt: string;
  ticketChannel: 'Web Portal' | 'Email' | 'RM Dispatch';
}


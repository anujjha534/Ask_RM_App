/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Client, Family, CallRecord, MeetingRecord, TaskRecord, MOMData, WealthSpectrumHolding, InvestmentRequest, Notification, ZohoDeskCase } from '../types';

export const INITIAL_CLIENTS: Client[] = [
  {
    id: 'CLI-101',
    name: 'Rajiv Mehta',
    pan: 'BCXPM1245D',
    segment: 'UHNI',
    riskProfile: 'Growth',
    rm: 'Amit Sharma',
    email: 'rajiv.mehta@mehtagroup.com',
    phone: '+91 98200 12345',
    familyId: 'FAM-201',
    familyName: 'Mehta Family',
    aum: 42.50, // in Crores
    lastActivityDate: '2026-06-12',
    status: 'Active',
    portfolioValue: 42.50,
    pendingTaskCount: 1,
    nextMeetingDate: '2026-06-25',
    priority: 'High'
  },
  {
    id: 'CLI-102',
    name: 'Ananya Shah',
    pan: 'ADSPL9876E',
    segment: 'HNI',
    riskProfile: 'Balanced',
    rm: 'Amit Sharma',
    email: 'ananya.shah@shahinfra.in',
    phone: '+91 98110 54321',
    familyId: 'FAM-202',
    familyName: 'Shah Family',
    aum: 28.20,
    lastActivityDate: '2026-06-18',
    status: 'Active',
    portfolioValue: 28.20,
    pendingTaskCount: 0,
    nextMeetingDate: '2026-06-28',
    priority: 'Medium'
  },
  {
    id: 'CLI-103',
    name: 'Karan Doshi',
    pan: 'KPDOS4321F',
    segment: 'HNI',
    riskProfile: 'Aggressive',
    rm: 'Amit Sharma',
    email: 'karan@doshicapital.com',
    phone: '+91 98300 87654',
    familyId: 'FAM-203',
    familyName: 'Doshi Family',
    aum: 15.80,
    lastActivityDate: '2026-06-22',
    status: 'Active',
    portfolioValue: 15.80,
    pendingTaskCount: 2,
    nextMeetingDate: '2026-07-02',
    priority: 'High'
  },
  {
    id: 'CLI-104',
    name: 'Priya Agarwal',
    pan: 'PRAGA5521A',
    segment: 'UHNI',
    riskProfile: 'Conservative',
    rm: 'Amit Sharma',
    email: 'priya@agarwalmetals.co.in',
    phone: '+91 98220 99887',
    familyId: 'FAM-204',
    familyName: 'Agarwal Family',
    aum: 31.10,
    lastActivityDate: '2026-06-20',
    status: 'Active',
    portfolioValue: 31.10,
    pendingTaskCount: 1,
    nextMeetingDate: '2026-06-29',
    priority: 'High'
  },
  {
    id: 'CLI-105',
    name: 'Nikhil Jain',
    pan: 'NKJAI3329C',
    segment: 'Family Office',
    riskProfile: 'Moderate',
    rm: 'Amit Sharma',
    email: 'nikhil.jain@jainfo.com',
    phone: '+91 98112 33445',
    familyId: 'FAM-205',
    familyName: 'Jain Family',
    aum: 52.00,
    lastActivityDate: '2026-06-23',
    status: 'Active',
    portfolioValue: 52.00,
    pendingTaskCount: 0,
    nextMeetingDate: '2026-07-05',
    priority: 'Medium'
  }
];

export const INITIAL_FAMILIES: Family[] = [
  {
    id: 'FAM-201',
    name: 'Mehta Family',
    headName: 'Rajiv Mehta',
    combinedAum: 68.90,
    members: [
      {
        id: 'CLI-101',
        name: 'Rajiv Mehta',
        relation: 'Self / Head of Family',
        role: 'Chairman & MD, Mehta Group',
        email: 'rajiv.mehta@mehtagroup.com',
        phone: '+91 98200 12345',
        pan: 'BCXPM1245D',
        aum: 42.50
      },
      {
        id: 'MEM-201B',
        name: 'Neha Mehta',
        relation: 'Spouse',
        role: 'Director, Mehta Foundation',
        email: 'neha.mehta@mehtagroup.com',
        phone: '+91 98200 12346',
        pan: 'NEMPM9941X',
        aum: 18.40
      },
      {
        id: 'MEM-201C',
        name: 'Aryan Mehta',
        relation: 'Son',
        role: 'Student (Wharton School)',
        email: 'aryan.mehta@mehtagroup.com',
        phone: '+91 98200 12347',
        pan: 'ARYPM5523K',
        aum: 8.00
      }
    ],
    holdingsDistribution: [
      { name: 'PMS (Portfolio Management)', value: 45 },
      { name: 'AIF (Alternative Investment)', value: 30 },
      { name: 'Mutual Funds', value: 15 },
      { name: 'Structured Products', value: 10 }
    ],
    activeInvestments: ['ASK Golden Decade Portfolio', 'ASK Real Estate Special Situations Fund II', 'ASK Growth Portfolio']
  },
  {
    id: 'FAM-202',
    name: 'Shah Family',
    headName: 'Ananya Shah',
    combinedAum: 44.50,
    members: [
      {
        id: 'CLI-102',
        name: 'Ananya Shah',
        relation: 'Self / Head of Family',
        role: 'Founder, Shah Infra Projects',
        email: 'ananya.shah@shahinfra.in',
        phone: '+91 98110 54321',
        pan: 'ADSPL9876E',
        aum: 28.20
      },
      {
        id: 'MEM-202B',
        name: 'Rajesh Shah',
        relation: 'Spouse',
        role: 'MD, Shah Logistics',
        email: 'rajesh.shah@shahinfra.in',
        phone: '+91 98110 54322',
        pan: 'RAJPM2145A',
        aum: 16.30
      }
    ],
    holdingsDistribution: [
      { name: 'PMS (Portfolio Management)', value: 55 },
      { name: 'AIF (Alternative Investment)', value: 25 },
      { name: 'Mutual Funds', value: 20 }
    ],
    activeInvestments: ['ASK India Select Portfolio', 'ASK Emerging Opportunities Fund']
  },
  {
    id: 'FAM-203',
    name: 'Doshi Family',
    headName: 'Karan Doshi',
    combinedAum: 21.30,
    members: [
      {
        id: 'CLI-103',
        name: 'Karan Doshi',
        relation: 'Self / Head of Family',
        role: 'Partner, Doshi Capital Associates',
        email: 'karan@doshicapital.com',
        phone: '+91 98300 87654',
        pan: 'KPDOS4321F',
        aum: 15.80
      },
      {
        id: 'MEM-203B',
        name: 'Sunita Doshi',
        relation: 'Mother',
        role: 'Retired Trustee',
        email: 'sunita.doshi@doshicapital.com',
        phone: '+91 98300 87655',
        pan: 'SUNDO9988C',
        aum: 5.50
      }
    ],
    holdingsDistribution: [
      { name: 'PMS (Portfolio Management)', value: 40 },
      { name: 'Mutual Funds', value: 40 },
      { name: 'REITs / Structured', value: 20 }
    ],
    activeInvestments: ['ASK Golden Decade Portfolio']
  },
  {
    id: 'FAM-204',
    name: 'Agarwal Family',
    headName: 'Priya Agarwal',
    combinedAum: 51.10,
    members: [
      {
        id: 'CLI-104',
        name: 'Priya Agarwal',
        relation: 'Self / Head of Family',
        role: 'Director, Agarwal Metals Group',
        email: 'priya@agarwalmetals.co.in',
        phone: '+91 98220 99887',
        pan: 'PRAGA5521A',
        aum: 31.10
      },
      {
        id: 'MEM-204B',
        name: 'Rahul Agarwal',
        relation: 'Brother',
        role: 'Joint Director, Agarwal Metals Group',
        email: 'rahul@agarwalmetals.co.in',
        phone: '+91 98220 99888',
        pan: 'RAHAG1124H',
        aum: 20.00
      }
    ],
    holdingsDistribution: [
      { name: 'PMS (Portfolio Management)', value: 50 },
      { name: 'AIF (Alternative Investment)', value: 35 },
      { name: 'Mutual Funds', value: 15 }
    ],
    activeInvestments: ['ASK Growth Portfolio', 'ASK India Select Portfolio', 'ASK Real Estate Special Situations Fund II']
  },
  {
    id: 'FAM-205',
    name: 'Jain Family',
    headName: 'Nikhil Jain',
    combinedAum: 82.00,
    members: [
      {
        id: 'CLI-105',
        name: 'Nikhil Jain',
        relation: 'Self / Head of Family',
        role: 'Managing Partner, Jain Family Office',
        email: 'nikhil.jain@jainfo.com',
        phone: '+91 98112 33445',
        pan: 'NKJAI3329C',
        aum: 52.00
      },
      {
        id: 'MEM-205B',
        name: 'Sanjay Jain',
        relation: 'Father',
        role: 'Chairman, Jain Corp',
        email: 'sanjay.jain@jainfo.com',
        phone: '+91 98112 33446',
        pan: 'SANJA9987A',
        aum: 30.00
      }
    ],
    holdingsDistribution: [
      { name: 'PMS (Portfolio Management)', value: 35 },
      { name: 'AIF (Alternative Investment)', value: 45 },
      { name: 'Structured Products', value: 15 },
      { name: 'REITs / Direct Equity', value: 5 }
    ],
    activeInvestments: ['ASK India Select Portfolio', 'ASK Golden Decade Portfolio', 'ASK Alternative Opportunities Fund III']
  }
];

export const INITIAL_WEALTH_SPECTRUM_PORTFOLIOS: Record<string, WealthSpectrumHolding[]> = {
  'CLI-101': [
    { productName: 'ASK Golden Decade Portfolio (PMS)', amountInvested: 15.00, currentValue: 18.50, gainLoss: 23.3, status: 'Active', category: 'PMS' },
    { productName: 'ASK Real Estate Special Situations Fund II (AIF)', amountInvested: 10.00, currentValue: 11.20, gainLoss: 12.0, status: 'Active', category: 'AIF' },
    { productName: 'ASK Growth Portfolio (PMS)', amountInvested: 8.00, currentValue: 9.80, gainLoss: 22.5, status: 'Active', category: 'PMS' },
    { productName: 'Kotak Bluechip Mutual Fund', amountInvested: 3.00, currentValue: 3.00, gainLoss: 0.0, status: 'Active', category: 'Mutual Funds' }
  ],
  'CLI-102': [
    { productName: 'ASK India Select Portfolio (PMS)', amountInvested: 12.00, currentValue: 15.40, gainLoss: 28.3, status: 'Active', category: 'PMS' },
    { productName: 'ASK Emerging Opportunities Fund (AIF)', amountInvested: 8.00, currentValue: 9.20, gainLoss: 15.0, status: 'Active', category: 'AIF' },
    { productName: 'SBI Focused Equity Mutual Fund', amountInvested: 3.00, currentValue: 3.60, gainLoss: 20.0, status: 'Active', category: 'Mutual Funds' }
  ],
  'CLI-103': [
    { productName: 'ASK Golden Decade Portfolio (PMS)', amountInvested: 8.00, currentValue: 10.20, gainLoss: 27.5, status: 'Active', category: 'PMS' },
    { productName: 'ICICI Prudential Bluechip Fund', amountInvested: 4.00, currentValue: 5.60, gainLoss: 40.0, status: 'Active', category: 'Mutual Funds' }
  ],
  'CLI-104': [
    { productName: 'ASK Growth Portfolio (PMS)', amountInvested: 12.00, currentValue: 14.50, gainLoss: 20.8, status: 'Active', category: 'PMS' },
    { productName: 'ASK Real Estate Special Situations Fund II (AIF)', amountInvested: 8.00, currentValue: 8.80, gainLoss: 10.0, status: 'Active', category: 'AIF' },
    { productName: 'HDFC Mid-Cap Opportunities Fund', amountInvested: 5.00, currentValue: 7.80, gainLoss: 56.0, status: 'Active', category: 'Mutual Funds' }
  ],
  'CLI-105': [
    { productName: 'ASK India Select Portfolio (PMS)', amountInvested: 18.00, currentValue: 22.10, gainLoss: 22.7, status: 'Active', category: 'PMS' },
    { productName: 'ASK Golden Decade Portfolio (PMS)', amountInvested: 12.00, currentValue: 14.90, gainLoss: 24.1, status: 'Active', category: 'PMS' },
    { productName: 'ASK Alternative Opportunities Fund III (AIF)', amountInvested: 15.00, currentValue: 15.00, gainLoss: 0.0, status: 'Pending Allocation', category: 'AIF' }
  ]
};

export const INITIAL_CALLS: CallRecord[] = [
  {
    id: 'CALL-1',
    subject: 'Portfolio Review Follow-up',
    clientName: 'Rajiv Mehta',
    clientId: 'CLI-101',
    familyName: 'Mehta Family',
    callType: 'Outgoing',
    date: '2026-06-24',
    time: '11:30 AM',
    duration: '15 mins',
    purpose: 'Portfolio Review Follow-up',
    notes: 'Discussed the recent performance report of ASK Golden Decade Portfolio and requested an additional proposal details.',
    outcome: 'Client requested updated PMS performance note.',
    nextFollowUpDate: '2026-06-28',
    status: 'Completed'
  },
  {
    id: 'CALL-2',
    subject: 'Additional Allocation Discussion',
    clientName: 'Priya Agarwal',
    clientId: 'CLI-104',
    familyName: 'Agarwal Family',
    callType: 'Incoming',
    date: '2026-06-23',
    time: '04:00 PM',
    duration: '20 mins',
    purpose: 'Investment Advisory',
    notes: 'Inquired about current yields in ASK Real Estate Special Situations Fund II.',
    outcome: 'Client requested comprehensive pitch-book and tax treatment advisory.',
    nextFollowUpDate: '2026-06-27',
    status: 'In Progress'
  }
];

export const INITIAL_MEETINGS: MeetingRecord[] = [
  {
    id: 'MEET-1',
    subject: 'Portfolio Review Discussion',
    clientName: 'Rajiv Mehta',
    clientId: 'CLI-101',
    familyName: 'Mehta Family',
    date: '2026-06-12',
    startTime: '03:00 PM',
    endTime: '04:00 PM',
    locationMode: 'In-person',
    attendees: 'Rajiv Mehta, Amit Sharma',
    agenda: 'Discuss PMS performance and additional allocation.',
    notes: 'RM discussed current PMS performance, market outlook, and client interest in additional investment.',
    outcome: 'Client requested additional allocation proposal.',
    followUpRequired: true,
    followUpDate: '2026-06-18',
    status: 'Completed'
  },
  {
    id: 'MEET-2',
    subject: 'Family Office Allocation Strategy',
    clientName: 'Nikhil Jain',
    clientId: 'CLI-105',
    familyName: 'Jain Family',
    date: '2026-06-28',
    startTime: '11:00 AM',
    endTime: '12:30 PM',
    locationMode: 'Teams Online',
    attendees: 'Nikhil Jain, Sanjay Jain, Amit Sharma',
    agenda: 'Quarterly compliance and asset allocation rebalancing review.',
    notes: 'Reviewing performance charts of ASK India Select Portfolio.',
    outcome: 'Review of alternative fund documents completed. Form signing scheduled next week.',
    followUpRequired: true,
    followUpDate: '2026-07-02',
    status: 'Pending'
  }
];

export const INITIAL_TASKS: TaskRecord[] = [
  {
    id: 'TASK-1',
    subject: 'Share revised allocation proposal',
    clientName: 'Rajiv Mehta',
    clientId: 'CLI-101',
    familyName: 'Mehta Family',
    priority: 'High',
    dueDate: '2026-06-18',
    reminder: '9:00 AM Notification',
    description: 'Prepare and share the customized proposal for ₹1 Cr additional PMS allocation following our meeting discussions.',
    status: 'Open',
    owner: 'Amit Sharma'
  },
  {
    id: 'TASK-2',
    subject: 'Tax statement dispatch',
    clientName: 'Karan Doshi',
    clientId: 'CLI-103',
    familyName: 'Doshi Family',
    priority: 'Medium',
    dueDate: '2026-06-27',
    reminder: 'Email Reminder',
    description: 'Ensure tax ledger reports are retrieved from Wealth Spectrum and securely emailed for compliance filing.',
    status: 'Open',
    owner: 'Amit Sharma'
  }
];

export const INITIAL_MOMS: MOMData[] = [
  {
    id: 'MOM-1',
    meetingTitle: 'Portfolio Review Discussion',
    clientName: 'Rajiv Mehta',
    familyName: 'Mehta Family',
    meetingDate: '2026-06-12',
    meetingMode: 'In-person',
    attendees: 'Rajiv Mehta, Amit Sharma',
    discussionSummary: 'RM discussed current PMS performance, market outlook, and client interest in additional investment.',
    keyDecisions: 'Client requested a revised allocation proposal for ₹1 Cr additional investment.',
    actionItems: [
      'Share revised allocation proposal',
      'Share latest portfolio statement',
      'Schedule follow-up meeting'
    ],
    owner: 'Amit Sharma',
    dueDate: '2026-06-18',
    followUpRequired: true,
    linkedTask: 'Share revised allocation proposal',
    linkedClient: 'Rajiv Mehta',
    linkedFamily: 'Mehta Family'
  }
];

export const INITIAL_REQUESTS: InvestmentRequest[] = [
  {
    id: 'REQ-501',
    clientId: 'CLI-101',
    clientName: 'Rajiv Mehta',
    familyName: 'Mehta Family',
    type: 'Additional Investment',
    product: 'ASK India Select Portfolio',
    amount: 1.00,
    status: 'Pending Approval',
    createdAt: '2026-06-14'
  },
  {
    id: 'REQ-502',
    clientId: 'CLI-101',
    clientName: 'Rajiv Mehta',
    familyName: 'Mehta Family',
    type: 'Redemption',
    product: 'ASK Growth Portfolio (PMS)',
    amount: 0.50,
    status: 'Completed',
    createdAt: '2026-06-15'
  },
  {
    id: 'REQ-503',
    clientId: 'CLI-102',
    clientName: 'Ananya Shah',
    familyName: 'Shah Family',
    type: 'Switch',
    product: 'SBI Focused Equity to ASK Golden Decade',
    amount: 0.75,
    status: 'Pending Approval',
    createdAt: '2026-06-19'
  },
  {
    id: 'REQ-504',
    clientId: 'CLI-104',
    clientName: 'Priya Agarwal',
    familyName: 'Agarwal Family',
    type: 'Additional Investment',
    product: 'ASK Real Estate Fund II',
    amount: 2.00,
    status: 'Completed',
    createdAt: '2026-06-10'
  }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'NOT-701',
    title: 'Upcoming Client Meeting Reminder',
    description: 'Scheduled portfolio review follow-up with Rajiv Mehta tomorrow at 3:00 PM.',
    timestamp: '1 hour ago',
    category: 'Meeting Reminder',
    read: false,
    whatsappMessage: 'Reminder: Portfolio Review Meeting with Rajiv Mehta is scheduled for tomorrow at 3:00 PM.'
  },
  {
    id: 'NOT-702',
    title: 'Task Due: Allocation Proposal',
    description: 'Task: "Share revised allocation proposal" for Rajiv Mehta is due tomorrow.',
    timestamp: '4 hours ago',
    category: 'Task Due Reminder',
    read: false,
    whatsappMessage: 'Alert: Task due on 2026-06-18: Share revised allocation proposal for Mehta family.'
  },
  {
    id: 'NOT-703',
    title: 'Portfolio Alert: Ask India Select',
    description: 'Rajiv Mehta portfolio has crossed ₹42 Cr AUM threshold following positive allocation gain.',
    timestamp: '1 day ago',
    category: 'Portfolio Alert',
    read: true,
    whatsappMessage: 'AUM Alert: Rajiv Mehta portfolio valuation crossed threshold. Current MV: 42.50 Cr.'
  },
  {
    id: 'NOT-704',
    title: 'WhatsApp Notification: Rajiv Mehta',
    description: 'Rajiv Mehta texted on Gupshup: "Send across the draft application forms by Friday morning."',
    timestamp: '2 days ago',
    category: 'WhatsApp Notification Log',
    read: true,
    whatsappMessage: 'Gupshup Outgoing Sync: Rajiv Mehta requested draft application forms. Outlook follow-up trigger created.'
  }
];

export const INITIAL_DESK_CASES: ZohoDeskCase[] = [
  {
    id: 'CASE-801',
    entityId: 'CLI-101',
    entityName: 'Rajiv Mehta',
    entityType: 'Client',
    subject: 'Redirection of Dividend payouts to HDFC account',
    category: 'Portfolio Query',
    priority: 'High',
    description: 'Client requested dividend credits to be routed to his new HDFC bank account instead of the existing ICICI account. Handover mandate received via email and validated.',
    status: 'In Progress',
    createdAt: '2026-06-25',
    ticketChannel: 'Email'
  },
  {
    id: 'CASE-802',
    entityId: 'CLI-103',
    entityName: 'Karan Doshi',
    entityType: 'Client',
    subject: 'Tax statement for FY 2025-26 missing digital stamp',
    category: 'Taxation Query',
    priority: 'Medium',
    description: 'Karan requested an urgent digital stamped copy of his PMS capital gains tax report for local audit file. Operations team has been notified.',
    status: 'Open',
    createdAt: '2026-06-24',
    ticketChannel: 'Web Portal'
  },
  {
    id: 'CASE-803',
    entityId: 'LD-401',
    entityName: 'Gaurav Burman',
    entityType: 'Prospect',
    subject: 'AIF Onboarding digital KYC link signature issue',
    category: 'Compliance & KYC',
    priority: 'High',
    description: 'Prospect reported that the e-Sign link for ASK Golden Decade AIF subscription agreement is throwing a timeout error. Resending a fresh tokenized DocuSign link.',
    status: 'Open',
    createdAt: '2026-06-24',
    ticketChannel: 'RM Dispatch'
  }
];


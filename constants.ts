import React from 'react';
import { Client, EmailThread, KnowledgeDocument } from './types';

export const MOCK_CLIENTS_INITIAL: Client[] = [
  {
    id: 'cli_001',
    name: 'TechNova Solutions',
    industry: 'Software',
    status: 'Active',
    lastContact: '2023-10-25',
    accountManager: 'Alex Doe',
    revenue: 150000
  },
  {
    id: 'cli_002',
    name: 'GreenLeaf Energy',
    industry: 'Renewables',
    status: 'Lead',
    lastContact: '2023-10-28',
    accountManager: 'Sarah Smith',
    revenue: 0
  }
];

export const MOCK_EMAILS_INITIAL: EmailThread[] = [
  {
    id: 'em_001',
    subject: 'RE: Proposal Review',
    sender: 'ceo@technovasolutions.com',
    date: '2023-10-25',
    snippet: "We liked the initial draft, but the budget for the cloud migration seems high. Can we discuss alternatives?",
    sentiment: 'Neutral'
  },
  {
    id: 'em_002',
    subject: 'Intro Meeting Follow-up',
    sender: 'contact@greenleaf.com',
    date: '2023-10-28',
    snippet: "Thanks for the meeting. We are excited to move forward with the pilot project next month.",
    sentiment: 'Positive'
  }
];

export const MOCK_KNOWLEDGE_INITIAL: KnowledgeDocument[] = [
  {
    id: 'doc_001',
    clientId: 'cli_001',
    title: 'Q3 Strategy Meeting Transcript',
    type: 'TEXT',
    content: "During the meeting, TechNova emphasized a need for speed over cost. However, recent emails suggest budget constraints.",
    dateUploaded: '2023-09-15'
  },
  {
    id: 'doc_002',
    clientId: 'cli_001',
    title: 'Standard Service Agreement',
    type: 'PDF',
    content: "Standard terms: Net 30 payment. 12 month contract minimum for enterprise tier.",
    dateUploaded: '2023-01-10'
  }
];
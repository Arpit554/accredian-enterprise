import { NextResponse } from 'next/server';

export interface LeadSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  teamSize?: string;
  interestDomain?: string;
  message?: string;
  source?: string;
  submittedAt: string;
}

// In-memory lead store for development / serverless demo
const leadStore: LeadSubmission[] = [
  {
    id: 'lead-sample-1',
    name: 'Vikram Malhotra',
    email: 'vikram.m@enterprise-tech.com',
    phone: '+91 9812345678',
    company: 'Enterprise Tech Solutions',
    teamSize: '50-100',
    interestDomain: 'Data Science & AI',
    message: 'Looking to upskill our 60-member analytics team in Generative AI.',
    source: 'Sample Initial Data',
    submittedAt: new Date(Date.now() - 3600000).toISOString()
  }
];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, company, teamSize, interestDomain, message, source } = body;

    // Field validation
    if (!name || !email || !phone || !company) {
      return NextResponse.json(
        { success: false, error: 'Name, corporate email, phone, and company name are required fields.' },
        { status: 400 }
      );
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid work email address.' },
        { status: 400 }
      );
    }

    const newLead: LeadSubmission = {
      id: `lead_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name,
      email,
      phone,
      company,
      teamSize: teamSize || '25-50',
      interestDomain: interestDomain || 'Data Science & AI',
      message: message || '',
      source: source || 'Website Form',
      submittedAt: new Date().toISOString()
    };

    leadStore.unshift(newLead);

    return NextResponse.json(
      {
        success: true,
        message: 'Lead successfully captured and registered.',
        lead: newLead
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error handling lead submission:', error);
    return NextResponse.json(
      { success: false, error: 'Internal Server Error while saving lead.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
    totalCount: leadStore.length,
    leads: leadStore
  });
}

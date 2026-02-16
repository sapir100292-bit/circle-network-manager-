'use client';

import { useState } from 'react';

type Contact = {
  id: string;
  name: string;
  company?: string;
  role?: string;
  email?: string;
  phone?: string;
  tags: string[];
  notes: string;
  lastInteraction?: string;
  howWeMet?: string;
};

type MeetingPrompt = {
  attendeeName: string;
  meetingTitle: string;
  endTime: string;
};

export default function Home() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [importing, setImporting] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [meetingPrompt, setMeetingPrompt] = useState<MeetingPrompt | null>(null);
  const [meetingNotes, setMeetingNotes] = useState('');
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [calendarConnected, setCalendarConnected] = useState(false);
  const [meetingContact, setMeetingContact] = useState<Contact | null>(null);
  const [isNewContact, setIsNewContact] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    role: '',
    email: '',
    phone: '',
    tags: '',
    notes: '',
    howWeMet: '',
  });

  const simulateMeetingEnded = () => {
    const attendeeName = 'Sarah Chen';
    const existingContact = contacts.find(c => c.name === attendeeName);

    setMeetingPrompt({
      attendeeName,
      meetingTitle: '1:1 with Sarah - Robotics Discussion',
      endTime: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
    });

    if (existingContact) {
      setMeetingContact(existingContact);
      setIsNewContact(false);
    } else {
      setIsNewContact(true);
      setFormData({
        name: attendeeName,
        company: '',
        role: '',
        email: '',
        phone: '',
        tags: '',
        notes: '',
        howWeMet: 'Recent meeting',
      });
    }
  };

  const saveMeetingNotes = () => {
    if (!meetingPrompt) return;

    if (isNewContact) {
      // Save new contact with meeting notes
      if (!formData.name.trim()) return;

      const newContact: Contact = {
        id: Date.now().toString(),
        name: formData.name,
        company: formData.company,
        role: formData.role,
        email: formData.email,
        phone: formData.phone,
        tags: [...formData.tags.split(',').map(t => t.trim()).filter(Boolean), 'new contact'],
        notes: meetingNotes.trim() ? `[${new Date().toLocaleDateString()}] ${meetingNotes}` : formData.notes,
        howWeMet: formData.howWeMet,
        lastInteraction: new Date().toISOString(),
      };
      setContacts([...contacts, newContact]);
      showSuccess('New contact added to your network');
    } else {
      // Update existing contact with new notes
      if (!meetingNotes.trim()) return;

      const updatedContacts = contacts.map(c => {
        if (c.id === meetingContact?.id) {
          return {
            ...c,
            notes: c.notes ? `${c.notes}\n\n[${new Date().toLocaleDateString()}] ${meetingNotes}` : meetingNotes,
            lastInteraction: new Date().toISOString(),
          };
        }
        return c;
      });
      setContacts(updatedContacts);
      showSuccess('Memory updated');
    }

    setMeetingNotes('');
    setMeetingPrompt(null);
    setMeetingContact(null);
    setIsNewContact(false);
    resetForm();
  };

  const dismissMeetingPrompt = () => {
    setMeetingPrompt(null);
    setMeetingContact(null);
    setMeetingNotes('');
    setIsNewContact(false);
    resetForm();
  };

  const importMockContacts = async () => {
    setImporting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));

    const mockContacts: Contact[] = [
      {
        id: '1',
        name: 'Sarah Chen',
        company: 'RoboTech Innovations',
        role: 'CEO & Founder',
        email: 'sarah@robotech.io',
        phone: '+1-555-0101',
        tags: ['robotics', 'AI', 'founder', 'CEO'],
        notes: 'Met at TechCrunch Disrupt 2025. Very interested in industrial automation. Building autonomous warehouse robots.',
        howWeMet: 'TechCrunch Disrupt conference',
        lastInteraction: '2026-02-10T10:00:00Z',
      },
      {
        id: '2',
        name: 'David Martinez',
        company: 'Venture Capital Partners',
        role: 'Partner',
        email: 'david@vcpartners.com',
        phone: '+1-555-0102',
        tags: ['VC', 'investor', 'robotics', 'deep tech'],
        notes: 'Invests in robotics and deep tech. Previously backed 3 successful robotics startups. Very responsive, prefers email.',
        howWeMet: 'Introduction from Sarah Chen',
        lastInteraction: '2026-02-08T14:30:00Z',
      },
      {
        id: '3',
        name: 'Emily Thompson',
        company: 'MIT Media Lab',
        role: 'Robotics Research Lead',
        email: 'emily.t@mit.edu',
        phone: '+1-555-0103',
        tags: ['robotics', 'research', 'academia', 'AI'],
        notes: 'Leading edge research in human-robot interaction. Open to collaboration and consulting. Has access to cutting-edge robotics research.',
        howWeMet: 'LinkedIn connection',
        lastInteraction: '2026-01-25T16:00:00Z',
      },
      {
        id: '4',
        name: 'James Wilson',
        company: 'AutoManufacture Inc',
        role: 'VP of Operations',
        email: 'jwilson@automanufacture.com',
        phone: '+1-555-0104',
        tags: ['manufacturing', 'operations', 'potential customer', 'robotics'],
        notes: 'Looking to automate their production line. Budget of $2M for automation. Decision maker. Follow up in March.',
        howWeMet: 'Cold outreach on LinkedIn',
        lastInteraction: '2026-02-12T11:00:00Z',
      },
      {
        id: '5',
        name: 'Lisa Patel',
        company: 'TechStartup Accelerator',
        role: 'Program Director',
        email: 'lisa@techaccelerator.io',
        phone: '+1-555-0105',
        tags: ['accelerator', 'mentor', 'networking', 'startup'],
        notes: 'Can introduce to other founders and investors. Runs the top robotics accelerator program. Very well connected.',
        howWeMet: 'Referral from David Martinez',
        lastInteraction: '2026-02-05T09:00:00Z',
      },
      {
        id: '6',
        name: 'Michael Zhang',
        company: 'Google X',
        role: 'Senior Robotics Engineer',
        email: 'mzhang@google.com',
        phone: '+1-555-0106',
        tags: ['robotics', 'engineering', 'big tech', 'AI'],
        notes: 'Worked on several moonshot projects. Expert in perception systems and computer vision for robots. Possible technical advisor.',
        howWeMet: 'College friend',
        lastInteraction: '2026-01-30T19:00:00Z',
      },
      {
        id: '7',
        name: 'Rachel Green',
        company: 'Amazon Robotics',
        role: 'Product Manager',
        email: 'rgreen@amazon.com',
        phone: '+1-555-0107',
        tags: ['robotics', 'product', 'big tech', 'warehouse automation'],
        notes: 'Deep experience in warehouse robotics at scale. Good product thinking. Might be interested in joining a startup.',
        howWeMet: 'Former colleague',
        lastInteraction: '2026-02-14T13:00:00Z',
      },
      {
        id: '8',
        name: 'Alex Kumar',
        company: 'Stanford Robotics Lab',
        role: 'PhD Candidate',
        email: 'akumar@stanford.edu',
        phone: '+1-555-0108',
        tags: ['robotics', 'research', 'academia', 'manipulation'],
        notes: 'Working on robotic manipulation and grasping. Brilliant researcher, graduating in 6 months. Potential hire.',
        howWeMet: 'Conference networking',
        lastInteraction: '2026-01-28T15:00:00Z',
      },
    ];

    setContacts([...contacts, ...mockContacts]);
    setImporting(false);
    showSuccess('8 connections imported successfully');
  };

  const addContact = () => {
    if (!formData.name.trim()) return;

    const newContact: Contact = {
      id: Date.now().toString(),
      name: formData.name,
      company: formData.company,
      role: formData.role,
      email: formData.email,
      phone: formData.phone,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
      notes: formData.notes,
      howWeMet: formData.howWeMet,
      lastInteraction: new Date().toISOString(),
    };

    setContacts([...contacts, newContact]);
    resetForm();
    setShowAddForm(false);
    showSuccess('Contact added successfully');
  };

  const updateContact = () => {
    if (!editingContact || !formData.name.trim()) return;

    const updatedContacts = contacts.map(c => {
      if (c.id === editingContact.id) {
        return {
          ...c,
          name: formData.name,
          company: formData.company,
          role: formData.role,
          email: formData.email,
          phone: formData.phone,
          tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
          notes: formData.notes,
          howWeMet: formData.howWeMet,
        };
      }
      return c;
    });

    setContacts(updatedContacts);
    setEditingContact(null);
    setSelectedContact(null);
    resetForm();
    showSuccess('Contact updated successfully');
  };

  const startEditing = (contact: Contact) => {
    setEditingContact(contact);
    setFormData({
      name: contact.name,
      company: contact.company || '',
      role: contact.role || '',
      email: contact.email || '',
      phone: contact.phone || '',
      tags: contact.tags.join(', '),
      notes: contact.notes,
      howWeMet: contact.howWeMet || '',
    });
    setSelectedContact(null);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      company: '',
      role: '',
      email: '',
      phone: '',
      tags: '',
      notes: '',
      howWeMet: '',
    });
  };

  const showSuccess = (message: string) => {
    setSuccessMessage(message);
    setShowSuccessMessage(true);
    setTimeout(() => setShowSuccessMessage(false), 3000);
  };

  const filteredContacts = contacts.filter(contact => {
    const query = searchQuery.toLowerCase();
    return (
      contact.name.toLowerCase().includes(query) ||
      contact.company?.toLowerCase().includes(query) ||
      contact.role?.toLowerCase().includes(query) ||
      contact.tags.some(tag => tag.toLowerCase().includes(query)) ||
      contact.notes.toLowerCase().includes(query)
    );
  });

  const completeOnboarding = () => {
    setShowOnboarding(false);
  };

  if (showOnboarding) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-neutral-950 to-orange-950 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
        {/* Animated network nodes */}
        <div className="absolute inset-0 overflow-hidden opacity-30">
          <div className="absolute w-3 h-3 bg-orange-400 rounded-full top-1/4 left-1/4 connection-pulse shadow-lg shadow-orange-500/50"></div>
          <div className="absolute w-3 h-3 bg-amber-400 rounded-full top-1/3 right-1/3 connection-pulse shadow-lg shadow-amber-500/50" style={{animationDelay: '1s'}}></div>
          <div className="absolute w-3 h-3 bg-orange-500 rounded-full bottom-1/4 left-1/3 connection-pulse shadow-lg shadow-orange-500/50" style={{animationDelay: '2s'}}></div>
          <div className="absolute w-2 h-2 bg-amber-500 rounded-full top-1/2 right-1/4 connection-pulse shadow-lg shadow-amber-500/50" style={{animationDelay: '0.5s'}}></div>
          <div className="absolute w-2 h-2 bg-orange-400 rounded-full bottom-1/3 right-1/2 connection-pulse shadow-lg shadow-orange-500/50" style={{animationDelay: '1.5s'}}></div>
        </div>
        <div className="relative w-full max-w-2xl">
          <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 rounded-3xl opacity-50 blur-xl"></div>
          <div className="relative backdrop-blur-2xl bg-black/90 border border-orange-500/30 rounded-3xl shadow-2xl p-6 sm:p-10 z-10">
            {onboardingStep === 0 && (
              <div className="text-center space-y-6 sm:space-y-8">
                <div className="w-16 h-16 sm:w-20 sm:h-20 gradient-premium rounded-2xl mx-auto flex items-center justify-center shadow-lg">
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>

                <div>
                  <h1 className="text-3xl sm:text-4xl font-bold mb-2 sm:mb-3 text-white">Welcome to Circle</h1>
                  <p className="text-base sm:text-lg text-orange-200/70">Your memory agent for professional relationships</p>
                </div>

                <div className="space-y-3 sm:space-y-4 text-left">
                  <div className="flex gap-3 sm:gap-4 p-3 sm:p-4 backdrop-blur-xl bg-black/40 rounded-xl border border-orange-500/30 shadow-sm">
                    <div className="w-10 h-10 gradient-premium rounded-lg flex items-center justify-center flex-shrink-0 shadow-md">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-white mb-1 text-sm sm:text-base">Import from Gmail</h3>
                      <p className="text-xs sm:text-sm text-orange-200/60">Automatically sync your contacts</p>
                    </div>
                  </div>

                  <div className="flex gap-3 sm:gap-4 p-3 sm:p-4 backdrop-blur-xl bg-black/40 rounded-xl border border-orange-500/30 shadow-sm">
                    <div className="w-10 h-10 bg-black border border-orange-500/30 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-white mb-1 text-sm sm:text-base">Connect Calendar</h3>
                      <p className="text-xs sm:text-sm text-orange-200/60">Get prompted to log notes after meetings end</p>
                    </div>
                  </div>

                  <div className="flex gap-3 sm:gap-4 p-3 sm:p-4 backdrop-blur-xl bg-black/40 rounded-xl border border-orange-500/30 shadow-sm">
                    <div className="w-10 h-10 bg-black border border-orange-500/30 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-white mb-1 text-sm sm:text-base">Smart Search</h3>
                      <p className="text-xs sm:text-sm text-orange-200/60">Find connections by expertise or industry instantly</p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setOnboardingStep(1)}
                  className="w-full group relative overflow-hidden gradient-premium text-white py-3 sm:py-4 px-6 rounded-xl font-semibold hover:shadow-2xl hover:shadow-orange-500/50 transition text-sm sm:text-base"
                >
                  Continue
                </button>
              </div>
            )}

            {onboardingStep === 1 && (
              <div className="text-center space-y-6 sm:space-y-8">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-black border border-orange-500/30 rounded-2xl mx-auto flex items-center justify-center">
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>

                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 sm:mb-3">Connect Gmail</h2>
                  <p className="text-orange-200/70 text-sm sm:text-base">Import your contacts to get started</p>
                </div>

                <div className="backdrop-blur-xl bg-orange-500/20 border border-orange-400/40 rounded-xl p-4 sm:p-5">
                  <p className="text-xs sm:text-sm text-orange-100">
                    <strong className="font-semibold">Demo Mode:</strong> We'll load sample data for you to explore. You can connect your real Gmail account later.
                  </p>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={() => {
                      setOnboardingStep(2);
                    }}
                    className="w-full group relative overflow-hidden gradient-premium text-white py-3 sm:py-4 px-6 rounded-xl font-semibold hover:shadow-2xl hover:shadow-orange-500/50 transition text-sm sm:text-base"
                  >
                    Continue with Demo Data
                  </button>
                  <button
                    onClick={() => {
                      completeOnboarding();
                    }}
                    className="w-full backdrop-blur-xl bg-black/40 text-white py-3 sm:py-4 px-6 rounded-xl font-semibold hover:bg-orange-500/20 transition text-sm sm:text-base border border-orange-500/30"
                  >
                    Skip
                  </button>
                </div>
              </div>
            )}

            {onboardingStep === 2 && (
              <div className="text-center space-y-6 sm:space-y-8">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-black border border-orange-500/30 rounded-2xl mx-auto flex items-center justify-center">
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>

                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 sm:mb-3">Connect Calendar</h2>
                  <p className="text-orange-200/70 text-sm sm:text-base">Get automatic reminders to log meeting notes</p>
                </div>

                <div className="backdrop-blur-xl bg-black/40 border border-orange-500/30 rounded-xl p-4 sm:p-5 text-left">
                  <h3 className="font-semibold text-white mb-2 text-sm sm:text-base">How it works:</h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-orange-200/70">
                    <li className="flex gap-2">
                      <span className="text-orange-500 font-semibold">•</span>
                      <span>After each calendar meeting, you'll get a prompt to add notes</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-orange-500 font-semibold">•</span>
                      <span>Quickly log key takeaways while context is fresh</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-orange-500 font-semibold">•</span>
                      <span>Build a searchable history of your interactions</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={() => {
                      setCalendarConnected(true);
                      completeOnboarding();
                      importMockContacts();
                    }}
                    className="w-full group relative overflow-hidden gradient-premium text-white py-3 sm:py-4 px-6 rounded-xl font-semibold hover:shadow-2xl hover:shadow-orange-500/50 transition text-sm sm:text-base"
                  >
                    Enable Calendar Integration (Demo)
                  </button>
                  <button
                    onClick={() => {
                      completeOnboarding();
                      importMockContacts();
                    }}
                    className="w-full backdrop-blur-xl bg-black/40 text-white py-3 sm:py-4 px-6 rounded-xl font-semibold hover:bg-orange-500/20 transition text-sm sm:text-base border border-orange-500/30"
                  >
                    Skip for Now
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-neutral-950 to-orange-950 relative overflow-hidden">
      {/* Animated Neural Network Background */}
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff6b00" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#ffaa00" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          <line x1="10%" y1="20%" x2="30%" y2="40%" stroke="url(#lineGradient)" strokeWidth="1" className="connection-line">
            <animate attributeName="stroke-opacity" values="0.3;0.8;0.3" dur="3s" repeatCount="indefinite" />
          </line>
          <line x1="30%" y1="40%" x2="60%" y2="30%" stroke="url(#lineGradient)" strokeWidth="1" className="connection-line">
            <animate attributeName="stroke-opacity" values="0.3;0.8;0.3" dur="4s" repeatCount="indefinite" begin="0.5s" />
          </line>
          <line x1="60%" y1="30%" x2="80%" y2="50%" stroke="url(#lineGradient)" strokeWidth="1" className="connection-line">
            <animate attributeName="stroke-opacity" values="0.3;0.8;0.3" dur="3.5s" repeatCount="indefinite" begin="1s" />
          </line>
          <line x1="20%" y1="60%" x2="40%" y2="80%" stroke="url(#lineGradient)" strokeWidth="1" className="connection-line">
            <animate attributeName="stroke-opacity" values="0.3;0.8;0.3" dur="4.5s" repeatCount="indefinite" begin="0.2s" />
          </line>
          <line x1="70%" y1="70%" x2="85%" y2="85%" stroke="url(#lineGradient)" strokeWidth="1" className="connection-line">
            <animate attributeName="stroke-opacity" values="0.3;0.8;0.3" dur="3.8s" repeatCount="indefinite" begin="1.5s" />
          </line>
          <circle cx="10%" cy="20%" r="4" fill="#ff6b00" className="network-pulse" />
          <circle cx="30%" cy="40%" r="4" fill="#ff8800" className="network-pulse" style={{animationDelay: '0.5s'}} />
          <circle cx="60%" cy="30%" r="4" fill="#ffaa00" className="network-pulse" style={{animationDelay: '1s'}} />
          <circle cx="80%" cy="50%" r="4" fill="#ff6b00" className="network-pulse" style={{animationDelay: '1.5s'}} />
          <circle cx="20%" cy="60%" r="4" fill="#ff8800" className="network-pulse" style={{animationDelay: '0.3s'}} />
          <circle cx="40%" cy="80%" r="4" fill="#ffaa00" className="network-pulse" style={{animationDelay: '0.8s'}} />
          <circle cx="70%" cy="70%" r="4" fill="#ff6b00" className="network-pulse" style={{animationDelay: '1.2s'}} />
          <circle cx="85%" cy="85%" r="4" fill="#ff8800" className="network-pulse" style={{animationDelay: '1.8s'}} />
        </svg>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-1 h-1 bg-orange-400 rounded-full top-[20%] left-[15%] animate-float" style={{animationDelay: '0s'}}></div>
        <div className="absolute w-1 h-1 bg-amber-400 rounded-full top-[40%] left-[70%] animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute w-1 h-1 bg-orange-500 rounded-full top-[60%] left-[30%] animate-float" style={{animationDelay: '4s'}}></div>
        <div className="absolute w-1 h-1 bg-amber-500 rounded-full top-[80%] left-[80%] animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute w-1 h-1 bg-orange-400 rounded-full top-[30%] left-[50%] animate-float" style={{animationDelay: '3s'}}></div>
      </div>

      {/* Header with Glassmorphism */}
      <div className="backdrop-blur-2xl bg-black/30 border-b border-orange-500/20 sticky top-0 z-40 shadow-2xl shadow-orange-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="relative">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500 via-amber-500 to-orange-600 animate-gradient"></div>
                  <div className="absolute inset-[2px] bg-black rounded-2xl"></div>
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 text-orange-500 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-white via-orange-100 to-amber-100 bg-clip-text text-transparent">Circle</h1>
                <p className="text-xs sm:text-sm text-orange-200/60">{contacts.length} connections in your network</p>
              </div>
            </div>
            {/* Settings Menu Button */}
            <button className="w-10 h-10 backdrop-blur-xl bg-white/5 hover:bg-orange-500/20 border border-orange-500/30 rounded-xl flex items-center justify-center transition-all duration-300">
              <svg className="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Meeting Prompt Modal */}
      {meetingPrompt && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="relative w-full max-w-2xl">
            <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 rounded-3xl opacity-50 blur-xl"></div>
            <div className="relative backdrop-blur-2xl bg-black/90 border border-orange-500/30 w-full rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
              {/* Back/Close buttons */}
              <button
                onClick={dismissMeetingPrompt}
                className="absolute top-6 right-6 w-10 h-10 backdrop-blur-xl bg-black/40 hover:bg-orange-500/20 border border-orange-500/30 rounded-xl flex items-center justify-center transition z-10"
              >
                <span className="text-2xl text-orange-400 font-light">×</span>
              </button>

              <div className="mb-6">
                <div className="flex items-start gap-4 mb-4 pr-12">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500 via-amber-500 to-orange-600 animate-gradient"></div>
                    <div className="absolute inset-[2px] bg-black rounded-2xl"></div>
                    <svg className="w-7 h-7 text-orange-500 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-orange-400 uppercase tracking-wider mb-1.5">
                      Your Memory Agent
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-1.5">
                      {isNewContact ? 'New connection detected' : 'Let me remember that for you'}
                    </h3>
                    <p className="text-orange-200/70 text-sm font-medium">
                      {meetingPrompt.meetingTitle} • Ended {meetingPrompt.endTime}
                    </p>
                  </div>
                </div>

                {isNewContact ? (
                  <div className="backdrop-blur-xl bg-orange-500/20 border border-orange-400/40 rounded-xl p-4 text-sm text-orange-100">
                    <strong className="font-bold">New contact detected.</strong> Add them to your network while the context is fresh.
                  </div>
                ) : (
                  <>
                    <div className="backdrop-blur-xl bg-black/40 border border-orange-500/30 rounded-xl p-5 mb-4">
                    <div className="flex items-start gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-bold text-white">{meetingContact?.name}</h4>
                          <span className="text-xs backdrop-blur-xl bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 px-2.5 py-1 rounded-lg font-bold">In your network</span>
                        </div>
                        {meetingContact?.company && (
                          <p className="text-sm text-orange-200/70 mb-3 font-medium">{meetingContact.role} at {meetingContact.company}</p>
                        )}
                        {meetingContact?.tags && meetingContact.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {meetingContact.tags.map((tag, idx) => (
                              <span key={idx} className="px-2.5 py-1 backdrop-blur-xl bg-gradient-to-r from-orange-500/20 to-amber-500/20 border border-orange-400/30 text-orange-100 text-xs rounded-lg font-semibold">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                        {meetingContact?.notes && (
                          <div className="mt-4 pt-4 border-t border-orange-500/20">
                            <p className="text-xs font-bold text-orange-400 uppercase tracking-wider mb-2">Previous memories</p>
                            <p className="text-sm text-orange-200/80 line-clamp-2 leading-relaxed">{meetingContact.notes}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

              <div className="space-y-4 mb-6">
                {isNewContact ? (
                  <>
                    <input
                      type="text"
                      placeholder="Name *"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl backdrop-blur-xl bg-black/40 border border-orange-500/30 text-white placeholder-orange-200/50 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm font-medium"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Company"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl backdrop-blur-xl bg-black/40 border border-orange-500/30 text-white placeholder-orange-200/50 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm font-medium"
                      />
                      <input
                        type="text"
                        placeholder="Role / Title"
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl backdrop-blur-xl bg-black/40 border border-orange-500/30 text-white placeholder-orange-200/50 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm font-medium"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Tags (e.g. robotics, investor, AI)"
                      value={formData.tags}
                      onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl backdrop-blur-xl bg-black/40 border border-orange-500/30 text-white placeholder-orange-200/50 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm font-medium"
                    />
                  </>
                ) : null}

                <div>
                  <label className="block text-sm font-bold text-white mb-2.5">
                    {isNewContact ? 'What happened in this meeting?' : 'What should I remember from this meeting?'}
                  </label>
                  <textarea
                    placeholder={isNewContact ? "Key discussion points, decisions, or next steps..." : "New insights, decisions, action items, or anything worth remembering..."}
                    value={meetingNotes}
                    onChange={(e) => setMeetingNotes(e.target.value)}
                    rows={isNewContact ? 3 : 4}
                    className="w-full px-4 py-3.5 rounded-xl backdrop-blur-xl bg-black/40 border border-orange-500/30 text-white placeholder-orange-200/50 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none text-sm font-medium"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={saveMeetingNotes}
                  disabled={isNewContact ? !formData.name.trim() : !meetingNotes.trim()}
                  className="flex-1 group relative overflow-hidden backdrop-blur-xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 py-4 px-4 rounded-xl font-bold hover:shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed border border-orange-500/30"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative z-10 text-white">{isNewContact ? 'Save to Memory' : 'Remember This'}</span>
                </button>
                <button
                  onClick={dismissMeetingPrompt}
                  className="backdrop-blur-xl bg-black/40 text-white py-4 px-4 rounded-xl font-bold hover:bg-orange-500/20 transition-all duration-300 border border-orange-500/30"
                >
                  Skip
                </button>
              </div>

              <button
                onClick={dismissMeetingPrompt}
                className="w-full mt-4 text-sm text-orange-200/60 hover:text-orange-200 py-2 font-medium transition-colors"
              >
                Stop reminding me about this person
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-5 sm:space-y-6 relative z-10">
        {/* Success Message */}
        {showSuccessMessage && (
          <div className="backdrop-blur-xl bg-orange-500/10 border border-orange-500/30 text-orange-300 px-5 py-4 rounded-2xl flex items-center gap-3 text-sm shadow-xl animate-slide-down">
            <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center">
              <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="font-semibold">{successMessage}</span>
          </div>
        )}

        {/* Search Bar with Glassmorphism */}
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 rounded-2xl opacity-20 group-hover:opacity-40 blur transition duration-500"></div>
          <div className="relative backdrop-blur-xl bg-black/40 border border-orange-500/30 rounded-2xl overflow-hidden shadow-2xl shadow-orange-500/10">
            <svg className="absolute left-4 sm:left-5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search your network..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 sm:pl-14 pr-5 py-4 sm:py-5 bg-transparent text-white placeholder-orange-200/50 focus:outline-none text-sm sm:text-base font-medium"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {contacts.length === 0 && (
            <button
              onClick={importMockContacts}
              disabled={importing}
              className="group relative overflow-hidden backdrop-blur-xl bg-gradient-to-r from-orange-500/90 via-amber-500/90 to-orange-600/90 py-4 sm:py-5 rounded-2xl font-semibold hover:shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 text-sm sm:text-base border border-orange-500/30"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              {importing ? (
                <>
                  <svg className="animate-spin h-5 w-5 relative z-10 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span className="relative z-10 text-white">Importing...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5 relative z-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  <span className="relative z-10 text-white">Import from Gmail (Demo)</span>
                </>
              )}
            </button>
          )}
          {contacts.length > 0 && calendarConnected && !meetingPrompt && (
            <button
              onClick={simulateMeetingEnded}
              className="group relative overflow-hidden backdrop-blur-xl bg-gradient-to-r from-orange-500/90 via-amber-500/90 to-orange-600/90 py-4 sm:py-5 rounded-2xl font-semibold hover:shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 flex items-center justify-center gap-3 text-sm sm:text-base border border-orange-500/30"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <svg className="w-5 h-5 relative z-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="relative z-10 text-white">Simulate Meeting Ended</span>
            </button>
          )}
          <button
            onClick={() => setShowAddForm(true)}
            className="backdrop-blur-xl bg-black/40 text-white py-4 sm:py-5 rounded-2xl font-semibold hover:bg-orange-500/20 transition-all duration-300 border border-orange-500/30 text-sm sm:text-base hover:shadow-xl hover:shadow-orange-500/20"
          >
            + Add Contact
          </button>
        </div>

        {/* Contact List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 pb-20">
          {filteredContacts.length === 0 ? (
            <div className="col-span-full text-center py-16 sm:py-24">
              <div className="relative inline-block mb-6">
                <div className="w-20 h-20 rounded-3xl mx-auto flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 via-amber-500/20 to-orange-600/20 backdrop-blur-xl"></div>
                  <div className="absolute inset-[2px] bg-black/50 backdrop-blur-xl rounded-3xl"></div>
                  <svg className="w-10 h-10 text-orange-400 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
              </div>
              <p className="text-lg sm:text-xl font-semibold text-white mb-2">No connections yet</p>
              <p className="text-sm text-orange-200/60">Import from Gmail or add manually to start building your network</p>
            </div>
          ) : (
            filteredContacts.map((contact, idx) => (
              <div
                key={contact.id}
                onClick={() => setSelectedContact(contact)}
                className="group relative cursor-pointer animate-fade-in"
                style={{animationDelay: `${idx * 50}ms`}}
              >
                {/* Gradient border effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 rounded-2xl opacity-0 group-hover:opacity-100 blur transition duration-500"></div>

                {/* Card content */}
                <div className="relative backdrop-blur-xl bg-black/40 border border-orange-500/30 rounded-2xl p-5 shadow-xl hover:shadow-2xl hover:shadow-orange-500/30 transition-all duration-300 hover:-translate-y-1">
                  {/* Connection pulse indicator */}
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full shadow-lg shadow-orange-500/50 animate-pulse-slow"></div>

                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-white truncate text-base sm:text-lg mb-1">{contact.name}</h3>
                      {contact.company && (
                        <p className="text-orange-200/70 text-xs sm:text-sm truncate font-medium">{contact.role} at {contact.company}</p>
                      )}
                    </div>
                    <div className="w-8 h-8 rounded-xl backdrop-blur-xl bg-black/40 flex items-center justify-center group-hover:bg-orange-500/20 transition-colors border border-orange-500/30">
                      <svg className="w-4 h-4 text-orange-400 group-hover:text-orange-300 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>

                  {contact.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {contact.tags.slice(0, 3).map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 backdrop-blur-xl bg-gradient-to-r from-orange-500/20 to-amber-500/20 border border-orange-400/30 text-orange-100 text-xs rounded-lg font-semibold"
                        >
                          {tag}
                        </span>
                      ))}
                      {contact.tags.length > 3 && (
                        <span className="px-2.5 py-1 backdrop-blur-xl bg-black/40 border border-orange-500/30 text-amber-200 text-xs rounded-lg font-semibold">
                          +{contact.tags.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Add/Edit Contact Modal */}
      {(showAddForm || editingContact) && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-end sm:items-center justify-center z-50 p-4 animate-fade-in">
          <div className="relative w-full max-w-lg">
            <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 rounded-3xl opacity-50 blur-xl"></div>
            <div className="relative backdrop-blur-2xl bg-black/90 border border-orange-500/30 w-full rounded-t-3xl sm:rounded-3xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  {editingContact ? 'Edit Contact' : 'Add New Connection'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingContact(null);
                    resetForm();
                  }}
                  className="w-10 h-10 backdrop-blur-xl bg-black/40 hover:bg-orange-500/20 border border-orange-500/30 rounded-xl flex items-center justify-center transition"
                >
                  <span className="text-2xl text-orange-400 font-light">×</span>
                </button>
              </div>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Name *"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl backdrop-blur-xl bg-black/40 border border-orange-500/30 text-white placeholder-orange-200/50 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm font-medium"
                />
                <input
                  type="text"
                  placeholder="Company"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl backdrop-blur-xl bg-black/40 border border-orange-500/30 text-white placeholder-orange-200/50 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm font-medium"
                />
                <input
                  type="text"
                  placeholder="Role / Title"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl backdrop-blur-xl bg-black/40 border border-orange-500/30 text-white placeholder-orange-200/50 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm font-medium"
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl backdrop-blur-xl bg-black/40 border border-orange-500/30 text-white placeholder-orange-200/50 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm font-medium"
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl backdrop-blur-xl bg-black/40 border border-orange-500/30 text-white placeholder-orange-200/50 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm font-medium"
                />
                <input
                  type="text"
                  placeholder="Tags (comma separated, e.g. robotics, AI, investor)"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl backdrop-blur-xl bg-black/40 border border-orange-500/30 text-white placeholder-orange-200/50 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm font-medium"
                />
                <input
                  type="text"
                  placeholder="How did you meet?"
                  value={formData.howWeMet}
                  onChange={(e) => setFormData({ ...formData, howWeMet: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl backdrop-blur-xl bg-black/40 border border-orange-500/30 text-white placeholder-orange-200/50 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm font-medium"
                />
                <textarea
                  placeholder="Notes about this person"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3.5 rounded-xl backdrop-blur-xl bg-black/40 border border-orange-500/30 text-white placeholder-orange-200/50 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none text-sm font-medium"
                />

                <button
                  onClick={editingContact ? updateContact : addContact}
                  className="w-full group relative overflow-hidden backdrop-blur-xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 py-4 rounded-xl font-bold hover:shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 mt-6 border border-orange-500/30"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative z-10 text-white">{editingContact ? 'Update Contact' : 'Add to Network'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Detail Modal */}
      {selectedContact && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-end sm:items-center justify-center z-50 p-4 animate-fade-in">
          <div className="relative w-full max-w-lg">
            <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 rounded-3xl opacity-50 blur-xl"></div>
            <div className="relative backdrop-blur-2xl bg-black/90 border border-orange-500/30 w-full rounded-t-3xl sm:rounded-3xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-start mb-6">
                <div className="flex-1 min-w-0">
                  <h2 className="text-2xl font-bold text-white mb-1.5">{selectedContact.name}</h2>
                  {selectedContact.company && (
                    <p className="text-orange-200/70 text-sm sm:text-base font-medium">{selectedContact.role} at {selectedContact.company}</p>
                  )}
                </div>
                <button
                  onClick={() => setSelectedContact(null)}
                  className="w-10 h-10 backdrop-blur-xl bg-black/40 hover:bg-orange-500/20 border border-orange-500/30 rounded-xl flex items-center justify-center transition ml-3"
                >
                  <span className="text-2xl text-orange-400 font-light">×</span>
                </button>
              </div>

              <div className="space-y-4">
                {selectedContact.email && (
                  <div className="flex gap-3 p-4 backdrop-blur-xl bg-black/40 rounded-xl border border-orange-500/30">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-amber-500"></div>
                      <svg className="w-5 h-5 text-white relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-orange-400 uppercase tracking-wider mb-1.5">Email</p>
                      <p className="font-semibold text-white text-sm break-all">{selectedContact.email}</p>
                    </div>
                  </div>
                )}

                {selectedContact.phone && (
                  <div className="flex gap-3 p-4 backdrop-blur-xl bg-black/40 rounded-xl border border-orange-500/30">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-amber-500"></div>
                      <svg className="w-5 h-5 text-white relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-orange-400 uppercase tracking-wider mb-1.5">Phone</p>
                      <p className="font-semibold text-white text-sm">{selectedContact.phone}</p>
                    </div>
                  </div>
                )}

                {selectedContact.howWeMet && (
                  <div className="flex gap-3 p-4 backdrop-blur-xl bg-black/40 rounded-xl border border-orange-500/30">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-amber-500"></div>
                      <svg className="w-5 h-5 text-white relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-orange-400 uppercase tracking-wider mb-1.5">How You Met</p>
                      <p className="font-semibold text-white text-sm">{selectedContact.howWeMet}</p>
                    </div>
                  </div>
                )}

                {selectedContact.tags.length > 0 && (
                  <div>
                    <p className="text-xs font-bold text-orange-400 uppercase tracking-wider mb-3">Tags</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedContact.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-3.5 py-1.5 backdrop-blur-xl bg-gradient-to-r from-orange-500/20 to-amber-500/20 border border-orange-400/30 text-orange-100 rounded-xl font-bold text-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selectedContact.notes && (
                  <div>
                    <p className="text-xs font-bold text-orange-400 uppercase tracking-wider mb-3">Memory</p>
                    <div className="backdrop-blur-xl bg-black/40 rounded-xl p-5 border border-orange-500/30">
                      <p className="text-white text-sm whitespace-pre-wrap leading-relaxed">{selectedContact.notes}</p>
                    </div>
                  </div>
                )}

                <button
                  onClick={() => startEditing(selectedContact)}
                  className="w-full group relative overflow-hidden backdrop-blur-xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 py-4 rounded-xl font-bold hover:shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 mt-6 border border-orange-500/30"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-600 via-amber-600 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative z-10 text-white">Edit Connection</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

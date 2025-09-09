"use client"

import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  FaUserCircle,
  FaHome,
  FaChartLine,
  FaEnvelope,
  FaSearch,
  FaCog,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaGoogle,
  FaLinkedin,
} from 'react-icons/fa';

// Mock data to simulate API calls
const mockLeadsData = [
  { id: 1, name: 'John Doe', company: 'Acme Corp', status: 'New Lead', source: 'Website', email: 'john.doe@acmecorp.com', phone: '555-1234' },
  { id: 2, name: 'Jane Smith', company: 'Globex Inc', status: 'Contacted', source: 'Referral', email: 'jane.smith@globexinc.com', phone: '555-5678' },
  { id: 3, name: 'Peter Jones', company: 'Initech Solutions', status: 'Qualified', source: 'Cold Call', email: 'peter.jones@initech.com', phone: '555-9012' },
  { id: 4, name: 'Mary Williams', company: 'MegaCorp', status: 'New Lead', source: 'Website', email: 'mary.williams@megacorp.com', phone: '555-3456' },
  { id: 5, name: 'Michael Brown', company: 'Cyberdyne Systems', status: 'Contacted', source: 'LinkedIn', email: 'michael.brown@cyberdyne.net', phone: '555-7890' },
  { id: 6, name: 'Lisa Davis', company: 'Stark Industries', status: 'Qualified', source: 'Website', email: 'lisa.davis@stark.com', phone: '555-1122' },
  { id: 7, name: 'David Wilson', company: 'Wayne Enterprises', status: 'New Lead', source: 'Referral', email: 'david.wilson@wayne.com', phone: '555-3344' },
  { id: 8, name: 'Sarah Miller', company: 'Umbrella Corp', status: 'New Lead', source: 'Cold Call', email: 'sarah.miller@umbrella.com', phone: '555-5566' },
  { id: 9, name: 'James Taylor', company: 'Tyrell Corporation', status: 'Contacted', source: 'LinkedIn', email: 'james.taylor@tyrell.com', phone: '555-7788' },
  { id: 10, name: 'Patricia Moore', company: 'Weyland-Yutani', status: 'Qualified', source: 'Website', email: 'patricia.moore@weyland.com', phone: '555-9900' },
];

const mockSideSheetData = {
  1: { notes: 'Follow up on Friday.', activities: ['Called John', 'Sent email'] },
  2: { notes: 'Needs a custom quote.', activities: ['Met with Jane', 'Sent proposal'] },
  3: { notes: 'Ready for a demo.', activities: ['Scheduled demo'] },
};

// Main App Component
const App = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSideSheetOpen, setIsSideSheetOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);
  const [leads, setLeads] = useState(mockLeadsData);
  const [loadingMore, setLoadingMore] = useState(false);
  const observer = useRef(null);
  const lastElementRef = useCallback(node => {
    if (loadingMore) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        // Simulate infinite scrolling
        fetchMoreLeads();
      }
    });
    if (node) observer.current.observe(node);
  }, [loadingMore]);

  // Simulate data fetching
  const fetchMoreLeads = () => {
    setLoadingMore(true);
    setTimeout(() => {
      const newLeads = Array.from({ length: 5 }, (_, i) => ({
        id: leads.length + i + 1,
        name: `New Lead ${leads.length + i + 1}`,
        company: `New Co. ${leads.length + i + 1}`,
        status: 'New Lead',
        source: 'Auto-load',
      }));
      setLeads(prevLeads => [...prevLeads, ...newLeads]);
      setLoadingMore(false);
    }, 1000);
  };

  const openSideSheet = (lead) => {
    setSelectedLead({ ...lead, details: mockSideSheetData[lead.id] });
    setIsSideSheetOpen(true);
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans text-gray-800">
      {/* Sidebar Navigation */}
      <aside className={`fixed z-50 flex h-full w-64 transform flex-col justify-between overflow-y-auto border-r border-gray-200 bg-white p-4 text-sm transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div>
          <div className="flex items-center justify-between">
            <div className="mb-8 flex items-center space-x-2">
              <span className="h-8 w-8 rounded bg-indigo-500"></span>
              <span className="text-xl font-bold text-gray-900">Linkbird.ai</span>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="block text-gray-600 hover:text-gray-900 lg:hidden">
              <FaTimes size={24} />
            </button>
          </div>
          <nav className="space-y-2">
            <a href="#" className="flex items-center space-x-3 rounded-lg p-3 text-indigo-600 transition duration-150 hover:bg-indigo-50">
              <FaHome size={18} />
              <span className="font-semibold">Dashboard</span>
            </a>
            <a href="#" className="flex items-center space-x-3 rounded-lg p-3 text-gray-500 transition duration-150 hover:bg-gray-100 hover:text-gray-900">
              <FaChartLine size={18} />
              <span>Campaigns</span>
            </a>
            <a href="#" className="flex items-center space-x-3 rounded-lg p-3 text-gray-500 transition duration-150 hover:bg-gray-100 hover:text-gray-900">
              <FaEnvelope size={18} />
              <span>Leads</span>
            </a>
          </nav>
        </div>
        <div className="space-y-2">
          <a href="#" className="flex items-center space-x-3 rounded-lg p-3 text-gray-500 transition duration-150 hover:bg-gray-100 hover:text-gray-900">
            <FaCog size={18} />
            <span>Settings</span>
          </a>
          <button onClick={() => setIsLoginModalOpen(true)} className="flex w-full items-center space-x-3 rounded-lg p-3 text-gray-500 transition duration-150 hover:bg-gray-100 hover:text-gray-900">
            <FaSignOutAlt size={18} />
            <span>Login</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto">
        {/* Top Navigation */}
        <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-gray-200 bg-white p-4">
          <button onClick={() => setIsSidebarOpen(true)} className="block text-gray-600 hover:text-gray-900 lg:hidden">
            <FaBars size={24} />
          </button>
          <div className="flex items-center space-x-4">
            <div className="relative hidden md:block">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Search..." className="w-64 rounded-lg border border-gray-300 bg-gray-100 py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500" />
            </div>
            <button className="flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-900">
              <FaUserCircle size={24} />
              <span>Account</span>
            </button>
          </div>
        </header>

        {/* Leads Section */}
        <main className="p-6">
          <h1 className="text-3xl font-bold text-gray-900">Leads</h1>
          <p className="mt-2 text-gray-600">All your leads and their details in one place.</p>

          <div className="mt-6 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Name</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Company</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Source</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {leads.map((lead, index) => (
                  <tr
                    key={lead.id}
                    onClick={() => openSideSheet(lead)}
                    className="cursor-pointer transition-colors duration-150 hover:bg-gray-50"
                    ref={index === leads.length - 1 ? lastElementRef : null}
                  >
                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">{lead.name}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">{lead.company}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                      <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${lead.status === 'New Lead' ? 'bg-indigo-100 text-indigo-800' : lead.status === 'Contacted' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">{lead.source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {loadingMore && (
              <div className="flex justify-center py-4">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-indigo-500"></div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Login Modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-lg bg-white p-8 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Log In</h2>
              <button onClick={() => setIsLoginModalOpen(false)} className="text-gray-500 hover:text-gray-800">
                <FaTimes size={20} />
              </button>
            </div>
            <p className="mt-2 text-sm text-gray-500">Enter your credentials to access your account.</p>
            <form className="mt-6 space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Email</label>
                <input type="email" placeholder="you@example.com" className="w-full rounded-md border border-gray-300 p-2 text-sm" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Password</label>
                <input type="password" placeholder="••••••••" className="w-full rounded-md border border-gray-300 p-2 text-sm" />
              </div>
              <button type="submit" className="w-full rounded-md bg-indigo-600 p-2 text-white transition hover:bg-indigo-700">
                Sign In
              </button>
              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="bg-white px-2 text-gray-500">or</span>
                </div>
              </div>
              <button type="button" className="flex w-full items-center justify-center space-x-2 rounded-md border border-gray-300 p-2 transition hover:bg-gray-50">
                <FaGoogle className="h-4 w-4" />
                <span>Continue with Google</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Side Sheet */}
      {isSideSheetOpen && selectedLead && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="bg-black/50 backdrop-blur-sm transition-opacity duration-300" onClick={() => setIsSideSheetOpen(false)}></div>
          <div className="flex h-full w-full max-w-md transform flex-col bg-white p-6 shadow-xl transition-transform duration-300 ease-in-out">
            <div className="flex items-center justify-between border-b pb-4">
              <h3 className="text-2xl font-bold text-gray-900">{selectedLead.name}</h3>
              <button onClick={() => setIsSideSheetOpen(false)} className="text-gray-500 hover:text-gray-800">
                <FaTimes size={20} />
              </button>
            </div>
            <div className="mt-6 flex-1 overflow-y-auto">
              <p className="text-sm font-semibold text-gray-500">{selectedLead.company}</p>
              <div className="mt-4 space-y-4 text-sm">
                <div>
                  <h4 className="font-semibold text-gray-700">Contact Info</h4>
                  <ul className="mt-1 space-y-1 text-gray-600">
                    <li><span className="font-medium">Email:</span> {selectedLead.email}</li>
                    <li><span className="font-medium">Phone:</span> {selectedLead.phone}</li>
                  </ul>
                </div>
                {selectedLead.details && (
                  <div>
                    <h4 className="font-semibold text-gray-700">Notes</h4>
                    <p className="mt-1 text-gray-600">{selectedLead.details.notes}</p>
                  </div>
                )}
                {selectedLead.details && selectedLead.details.activities && (
                  <div>
                    <h4 className="font-semibold text-gray-700">Recent Activity</h4>
                    <ul className="mt-1 list-disc pl-5 text-gray-600">
                      {selectedLead.details.activities.map((activity, index) => <li key={index}>{activity}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;

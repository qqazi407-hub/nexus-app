// import React, { useState, useEffect } from 'react';
// import { 
//   Calendar, Video, FileText, Shield, CreditCard, 
//   Settings, Bell, Search, Menu, CheckCircle, 
//   X, Plus, Play, Mic, Monitor, Download, 
//   Lock, Smartphone, TrendingUp, Users
// } from 'lucide-react';

import React, { useState } from 'react';
import { 
  Calendar, Video, FileText, Shield, CreditCard, 
  Bell, Search, CheckCircle, 
  X, Mic, Monitor, Download, 
  Lock, Smartphone, TrendingUp
} from 'lucide-react';

// --- STYLES & UTILS ---
const Card = ({ children, title, subtitle }) => (
  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all p-6">
    {title && (
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-800">{title}</h3>
        {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
      </div>
    )}
    {children}
  </div>
);

// --- MAIN APPLICATION ---
export default function NexusDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [role, setRole] = useState('Entrepreneur'); // Role-based UI toggle
  const [notifications, setNotifications] = useState(3);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      
      {/* SIDEBAR (desktop) */}
      <aside className="hidden md:flex w-64 bg-slate-900 text-white flex-col">
        <div className="p-8">
          <h1 className="text-2xl font-black tracking-tighter text-blue-400">NEXUS.</h1>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <NavItem icon={<TrendingUp size={20}/>} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <NavItem icon={<Calendar size={20}/>} label="Schedule" active={activeTab === 'schedule'} onClick={() => setActiveTab('schedule')} />
          <NavItem icon={<Video size={20}/>} label="Video Call" active={activeTab === 'video'} onClick={() => setActiveTab('video')} />
          <NavItem icon={<FileText size={20}/>} label="Docs" active={activeTab === 'docs'} onClick={() => setActiveTab('docs')} />
          <NavItem icon={<CreditCard size={20}/>} label="Payments" active={activeTab === 'payments'} onClick={() => setActiveTab('payments')} />
          <NavItem icon={<Shield size={20}/>} label="Security" active={activeTab === 'security'} onClick={() => setActiveTab('security')} />
        </nav>
        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-800 p-3 rounded-xl flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center font-bold">JD</div>
            <div>
              <p className="text-xs font-bold">John Doe</p>
              <select 
                className="bg-transparent text-[10px] text-slate-400 outline-none"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option>Entrepreneur</option>
                <option>Investor</option>
              </select>
            </div>
          </div>
        </div>
      </aside>

      {/* MOBILE SIDEBAR (drawer) */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-64 bg-slate-900 text-white p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-black tracking-tighter text-blue-400">NEXUS.</h1>
              <button onClick={() => setSidebarOpen(false)} className="text-slate-300">Close</button>
            </div>
            <nav className="space-y-2">
              <NavItem icon={<TrendingUp size={20}/>} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => { setActiveTab('dashboard'); setSidebarOpen(false); }} />
              <NavItem icon={<Calendar size={20}/>} label="Schedule" active={activeTab === 'schedule'} onClick={() => { setActiveTab('schedule'); setSidebarOpen(false); }} />
              <NavItem icon={<Video size={20}/>} label="Video Call" active={activeTab === 'video'} onClick={() => { setActiveTab('video'); setSidebarOpen(false); }} />
              <NavItem icon={<FileText size={20}/>} label="Docs" active={activeTab === 'docs'} onClick={() => { setActiveTab('docs'); setSidebarOpen(false); }} />
              <NavItem icon={<CreditCard size={20}/>} label="Payments" active={activeTab === 'payments'} onClick={() => { setActiveTab('payments'); setSidebarOpen(false); }} />
              <NavItem icon={<Shield size={20}/>} label="Security" active={activeTab === 'security'} onClick={() => { setActiveTab('security'); setSidebarOpen(false); }} />
            </nav>
          </div>
        </div>
      )}

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button className="md:hidden p-2 rounded-md text-slate-600" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>

            <div className="flex items-center gap-4 bg-slate-100 px-3 py-1.5 rounded-lg w-full max-w-xs sm:max-w-md">
              <Search size={18} className="text-slate-400" />
              <input type="text" placeholder="Search deals..." className="bg-transparent outline-none text-sm w-full" />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Bell size={20} className="text-slate-600 cursor-pointer" />
              {notifications > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">{notifications}</span>}
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              New Project
            </button>
          </div>
        </header>

        {/* Dynamic Section Rendering */}
        <section className="p-4 sm:p-8 overflow-y-auto">
          {activeTab === 'dashboard' && <DashboardHome role={role} />}
          {activeTab === 'schedule' && <ScheduleSection />}
          {activeTab === 'video' && <VideoSection />}
          {activeTab === 'docs' && <DocumentSection />}
          {activeTab === 'payments' && <PaymentSection />}
          {activeTab === 'security' && <SecuritySection />}
        </section>
      </main>
    </div>
  );
}

// --- MODULE: NAVIGATION ITEM ---
function NavItem({ icon, label, active, onClick }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
    >
      {icon}
      <span className="font-medium text-sm">{label}</span>
    </button>
  );
}

// --- WEEK 1: DASHBOARD & SCHEDULE ---
function DashboardHome({ role }) {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold">Welcome back, {role}!</h2>
          <p className="text-slate-500">Here's what's happening with your deals today.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Active Projects" subtitle="Total investment volume">
          <p className="text-4xl font-black text-blue-600">$1.2M</p>
          <div className="mt-4 h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="w-2/3 h-full bg-blue-500"></div>
          </div>
        </Card>
        <Card title="Upcoming Meetings">
          <div className="space-y-3">
            {[1, 2].map(i => (
              <div key={i} className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">S</div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Series A Pitch</p>
                  <p className="text-xs text-slate-500">2:00 PM • Zoom</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Pending Tasks">
          <ul className="space-y-3">
            <li className="flex items-center gap-2 text-sm text-slate-600"><CheckCircle size={16} className="text-green-500"/> Sign Term Sheet</li>
            <li className="flex items-center gap-2 text-sm text-slate-600"><CheckCircle size={16} className="text-slate-300"/> Update KYC Docs</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}

function ScheduleSection() {
  const [view, setView] = useState('month');
  return (
    <Card title="Meeting Calendar" subtitle="Manage your availability and bookings">
      <div className="flex gap-4 mb-6">
        <button className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-bold">Month</button>
        <button className="px-4 py-2 text-slate-500 rounded-lg text-sm font-bold">Week</button>
      </div>
      <div className="grid grid-cols-7 gap-2 border-t border-l border-slate-100">
        {Array.from({ length: 35 }).map((_, i) => (
          <div key={i} className="h-24 border-r border-b border-slate-100 p-2 hover:bg-blue-50 transition-colors cursor-pointer group relative">
            <span className="text-xs font-medium text-slate-400">{(i % 31) + 1}</span>
            {i === 12 && (
              <div className="mt-1 p-1 bg-blue-500 text-white text-[10px] rounded truncate">
                Pitch: GreenTech
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}

// --- WEEK 2: VIDEO & DOCUMENTS ---
function VideoSection() {
  const [inCall, setInCall] = useState(false);
  return (
    <div className="flex flex-col gap-4" style={{ minHeight: 'calc(100dvh - 12rem)' }}>
      <div className="flex-1 bg-slate-900 rounded-3xl relative overflow-hidden flex items-center justify-center">
        {inCall ? (
          <div className="w-full h-full relative">
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute top-6 right-6 w-48 h-32 bg-slate-800 rounded-xl border-2 border-slate-700 overflow-hidden shadow-2xl">
              <div className="w-full h-full bg-slate-700 flex items-center justify-center text-slate-500 font-bold">You</div>
            </div>
            <div className="flex flex-col items-center justify-center h-full">
              <div className="w-32 h-32 rounded-full bg-blue-600 flex items-center justify-center text-4xl font-bold text-white mb-4 animate-pulse">S</div>
              <h2 className="text-white text-xl font-bold">Sarah (Investor)</h2>
              <p className="text-slate-400">04:12</p>
            </div>
            {/* Call Controls */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4">
              <button className="p-4 bg-slate-800/80 hover:bg-slate-700 text-white rounded-full backdrop-blur-md"><Mic size={24}/></button>
              <button className="p-4 bg-slate-800/80 hover:bg-slate-700 text-white rounded-full backdrop-blur-md"><Monitor size={24}/></button>
              <button onClick={() => setInCall(false)} className="p-4 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-lg shadow-red-500/30"><X size={24}/></button>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <div className="w-20 h-20 bg-blue-600/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Video className="text-blue-600" size={32} />
            </div>
            <h3 className="text-white text-xl font-bold mb-2">Ready to join?</h3>
            <button onClick={() => setInCall(true)} className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700">Start Mock Call</button>
          </div>
        )}
      </div>
    </div>
  );
}

function DocumentSection() {
  const [status, setStatus] = useState('Draft');
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card title="Document Chamber">
        <div className="border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center hover:border-blue-400 transition-colors cursor-pointer bg-slate-50">
          <Download className="mx-auto text-slate-400 mb-4" size={40} />
          <p className="font-bold text-slate-700">Drag & Drop Documents</p>
          <p className="text-sm text-slate-500">PDF, DOCX, or Images up to 10MB</p>
        </div>
        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-xl">
            <div className="flex items-center gap-3">
              <FileText className="text-blue-600" />
              <div>
                <p className="text-sm font-bold">Series_A_TermSheet.pdf</p>
                <p className="text-xs text-slate-500">Uploaded 2h ago</p>
              </div>
            </div>
            <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${status === 'Signed' ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'}`}>{status}</span>
          </div>
        </div>
      </Card>
      
      <Card title="E-Signature Pad">
        <div className="bg-slate-50 border border-slate-200 rounded-xl h-48 relative overflow-hidden group">
          <p className="absolute top-4 left-4 text-xs text-slate-400 uppercase font-black tracking-widest">Sign Here</p>
          <canvas className="w-full h-full cursor-crosshair"></canvas>
        </div>
        <div className="mt-4 flex gap-2">
          <button onClick={() => setStatus('Signed')} className="flex-1 bg-slate-900 text-white py-3 rounded-xl font-bold text-sm">Apply Signature</button>
          <button className="px-6 py-3 border border-slate-200 rounded-xl font-bold text-sm text-slate-600">Clear</button>
        </div>
      </Card>
    </div>
  );
}

// --- WEEK 3: PAYMENTS & SECURITY ---
function PaymentSection() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card title="Transaction History">
            <table className="w-full text-left">
              <thead>
                <tr className="text-xs text-slate-400 border-b border-slate-100">
                  <th className="pb-3 font-medium">Recipient</th>
                  <th className="pb-3 font-medium">Amount</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  { name: 'Nexus Cloud', amount: '-$240.00', status: 'Completed', date: 'Feb 10' },
                  { name: 'Venture Capital Inc', amount: '+$50,000.00', status: 'Pending', date: 'Feb 09' },
                ].map((t, i) => (
                  <tr key={i} className="border-b border-slate-50 last:border-0">
                    <td className="py-4 font-bold">{t.name}</td>
                    <td className={`py-4 font-bold ${t.amount.startsWith('+') ? 'text-green-600' : 'text-slate-900'}`}>{t.amount}</td>
                    <td className="py-4"><span className="px-2 py-1 bg-slate-100 rounded text-[10px] font-bold">{t.status}</span></td>
                    <td className="py-4 text-slate-500">{t.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
        
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-6 rounded-3xl text-white shadow-xl">
            <p className="text-sm opacity-80 mb-1">Wallet Balance</p>
            <h4 className="text-3xl font-black mb-6">$128,450.00</h4>
            <div className="flex justify-between items-end">
              <p className="text-xs font-mono tracking-widest">**** **** **** 4242</p>
              <CreditCard size={24} className="opacity-50" />
            </div>
          </div>
          <Card title="Quick Transfer">
            <div className="space-y-4">
              <input type="text" placeholder="Amount" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
              <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-blue-600/20">Simulate Funding</button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function SecuritySection() {
  const [strength, setStrength] = useState(65);
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card title="Security Settings" subtitle="Enhance your account protection">
        <div className="space-y-6">
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-bold">Password Strength</label>
              <span className="text-xs text-blue-600 font-bold">Strong</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 transition-all duration-1000" style={{ width: `${strength}%` }}></div>
            </div>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
            <div className="flex items-center gap-3">
              <Smartphone className="text-slate-600" />
              <div>
                <p className="text-sm font-bold">Two-Factor Authentication (2FA)</p>
                <p className="text-xs text-slate-500">Receive codes via SMS or App</p>
              </div>
            </div>
            <div className="w-12 h-6 bg-blue-600 rounded-full relative cursor-pointer">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
            </div>
          </div>

          <div className="p-4 border border-blue-100 bg-blue-50 rounded-xl">
            <div className="flex gap-3">
              <Lock className="text-blue-600" size={20} />
              <p className="text-xs text-blue-800 leading-relaxed">
                <b>2FA Mockup (OTP Input):</b> When logging in, a prompt will appear asking for a 6-digit code sent to your registered device.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}


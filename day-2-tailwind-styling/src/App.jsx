import React from 'react';
import { Home, PieChart, MessageSquare, User, Plus } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 scroll-smooth">
      <div className="flex">
        {/* Minimal Sidebar */}
        <nav className="w-20 min-h-screen bg-white border-r border-slate-100 flex flex-col items-center py-8 gap-10">
          <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center text-white font-bold">M</div>
          <div className="flex flex-col gap-8">
            <IconButton icon={<Home size={22} />} active />
            <IconButton icon={<PieChart size={22} />} />
            <IconButton icon={<MessageSquare size={22} />} />
            <IconButton icon={<User size={22} />} />
          </div>
        </nav>

        {/* Main Area */}
        <main className="flex-1 p-12 max-w-6xl mx-auto">
          <header className="flex justify-between items-center mb-16">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">Overview</h1>
              <p className="text-slate-400 mt-1">Hello, welcome back to your project.</p>
            </div>
            <button className="flex items-center gap-2 bg-slate-950 text-white px-6 py-3 rounded-full hover:bg-slate-800 transition-all font-medium">
              <Plus size={18} /> New Project
            </button>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card title="Traffic Source" value="12,482" subtitle="+2.4% from last month" />
            <Card title="Engagement" value="64.8%" subtitle="High productivity detected" />
          </div>

          <section className="mt-12">
            <h2 className="text-xl font-semibold mb-6">Recent Activity</h2>
            <div className="bg-white rounded-3xl p-6 shadow-soft border border-slate-50 space-y-4">
              <ActivityItem name="Design System Update" time="2h ago" type="Design" />
              <ActivityItem name="API Documentation" time="5h ago" type="Development" />
              <ActivityItem name="User Interviews" time="Yesterday" type="Research" />
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

function IconButton({ icon, active = false }) {
  return (
    <button className={`p-3 rounded-2xl transition-all ${active ? 'bg-slate-50 text-black' : 'text-slate-300 hover:text-slate-600'}`}>
      {icon}
    </button>
  );
}

function Card({ title, value, subtitle }) {
  return (
    <div className="bg-white p-8 rounded-[40px] shadow-soft border border-slate-50 transition-transform hover:scale-[1.02]">
      <span className="text-sm font-medium text-slate-400 uppercase tracking-widest">{title}</span>
      <h3 className="text-5xl font-bold mt-4 mb-2">{value}</h3>
      <p className="text-sm text-slate-500 font-medium">{subtitle}</p>
    </div>
  );
}

function ActivityItem({ name, time, type }) {
  return (
    <div className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-2xl transition-colors">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-slate-100 rounded-xl"></div>
        <div>
          <h4 className="font-semibold text-slate-800">{name}</h4>
          <p className="text-xs text-slate-400 uppercase tracking-tighter">{type}</p>
        </div>
      </div>
      <span className="text-sm text-slate-400 font-medium">{time}</span>
    </div>
  );
}

export default App;

import React from 'react';
import { LayoutDashboard, Users, BarChart3, Settings, LogOut, Bell, Search } from 'lucide-react';
import { Button } from './components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';

function App() {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 bg-slate-950/50 backdrop-blur-xl hidden md:flex flex-col">
        <div className="p-6">
          <h1 className="text-xl font-bold bg-gradient-to-r from-violet-400 to-emerald-400 bg-clip-text text-transparent">
            CYBERCORE
          </h1>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active />
          <NavItem icon={<Users size={20} />} label="Team" />
          <NavItem icon={<BarChart3 size={20} />} label="Analytics" />
          <NavItem icon={<Settings size={20} />} label="Settings" />
        </nav>
        <div className="p-4 border-t border-slate-800">
          <NavItem icon={<LogOut size={20} />} label="Logout" />
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-slate-950/30 backdrop-blur-md sticky top-0 z-50">
          <div className="flex items-center gap-4 bg-slate-900 px-4 py-2 rounded-lg border border-slate-800 w-96">
            <Search size={18} className="text-slate-500" />
            <input type="text" placeholder="Search system..." className="bg-transparent border-none outline-none text-sm w-full" />
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon"><Bell size={20} /></Button>
            <div className="w-8 h-8 rounded-full bg-violet-500 flex items-center justify-center font-bold text-xs uppercase shadow-[0_0_15px_rgba(139,92,246,0.5)]">
              JD
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-8 space-y-8 animate-in fade-in duration-1000">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">System Overview</h2>
              <p className="text-slate-400 mt-1">Real-time diagnostics and node status.</p>
            </div>
            <Button className="bg-violet-600 hover:bg-violet-500 shadow-[0_0_20px_rgba(139,92,246,0.3)]">
              Request Sync
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard title="Active Nodes" value="1,284" delta="+12%" color="text-violet-400" />
            <StatCard title="Uptime" value="99.98%" delta="+0.01%" color="text-emerald-400" />
            <StatCard title="Incidents" value="2" delta="-60%" color="text-rose-400" />
          </div>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle>Resource Utilization</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[200px] flex items-end gap-2">
                {[40, 60, 45, 80, 55, 90, 70, 85, 50, 65, 75, 95].map((h, i) => (
                  <div 
                    key={i} 
                    style={{ height: `${h}%` }} 
                    className="flex-1 bg-violet-500/20 border-t border-violet-500 hover:bg-violet-500/40 transition-all rounded-t-sm"
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active = false }) {
  return (
    <div className={`
      flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all
      ${active ? 'bg-violet-500/10 text-violet-400 border border-violet-500/20' : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900'}
    `}>
      {icon}
      <span className="font-medium">{label}</span>
    </div>
  );
}

function StatCard({ title, value, delta, color }) {
  return (
    <Card className="bg-slate-900/50 border-slate-800">
      <CardContent className="pt-6">
        <p className="text-sm text-slate-400">{title}</p>
        <div className="flex items-baseline gap-2 mt-2">
          <h3 className={`text-2xl font-bold ${color}`}>{value}</h3>
          <span className="text-xs font-mono text-emerald-500">{delta}</span>
        </div>
      </CardContent>
    </Card>
  );
}

export default App;

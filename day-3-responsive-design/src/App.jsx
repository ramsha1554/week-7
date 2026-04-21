import React from 'react';
import { Rocket, Zap, Globe, Shield, Menu, X } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-indigo-950 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 px-6 py-4 border-b border-indigo-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-tr from-orange-500 to-pink-500 rounded-xl shadow-lg shadow-orange-200 flex items-center justify-center text-white">
              <Rocket size={24} />
            </div>
            <span className="text-2xl font-black tracking-tighter text-indigo-950">VIBE.</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8 font-semibold">
            <a href="#" className="hover:text-orange-500 transition-colors">Features</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Solutions</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Pricing</a>
            <button className="bg-indigo-950 text-white px-8 py-3 rounded-full hover:bg-orange-500 hover:shadow-xl hover:shadow-orange-200 transition-all">
              Go Pro
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <span className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 rounded-full text-sm font-bold mb-6">
              NEW UPDATE 2026
            </span>
            <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-8">
              Launch your ideas <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500">
                Faster than Light.
              </span>
            </h1>
            <p className="text-xl text-indigo-900/60 leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0">
              The world's first AI-powered responsive design engine that builds, deploys, and scales your vision in seconds.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-indigo-950 text-white px-10 py-5 rounded-2xl text-lg font-bold shadow-2xl shadow-indigo-200 hover:bg-indigo-900 transition-all">
                Start Building Free
              </button>
              <button className="px-10 py-5 rounded-2xl text-lg font-bold border-2 border-indigo-50 hover:bg-indigo-50 transition-all">
                Watch Demo
              </button>
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-orange-500 to-pink-500 rounded-[3rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
              <div className="relative aspect-video lg:aspect-square bg-indigo-950 rounded-[2.5rem] shadow-3xl overflow-hidden border-8 border-white p-8">
                <div className="w-full h-full bg-indigo-900/50 rounded-2xl border-4 border-white/10 flex items-center justify-center">
                    <Zap size={64} className="text-orange-400 animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-indigo-50/30 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">Why VIBE?</h2>
            <div className="w-20 h-1.5 bg-orange-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard icon={<Globe />} title="Global Scaling" desc="Deploy to 100+ regions instantly." />
            <FeatureCard icon={<Shield />} title="Bank-Grade Security" desc="All data is encrypted end-to-end." />
            <FeatureCard icon={<Zap />} title="Lightning Fast" desc="Optimized for speed and performance." />
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-indigo-100 hover:-translate-y-2 transition-all group">
      <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-indigo-900/40 font-medium leading-relaxed">{desc}</p>
    </div>
  );
}

export default App;

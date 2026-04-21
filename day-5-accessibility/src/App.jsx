import React from 'react';
import { Accessibility, Mail, Lock, User, CheckCircle } from 'lucide-react';

function App() {
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-black text-white font-accessible p-6 md:p-12">
      <div className="max-w-2xl mx-auto">
        <header className="mb-12 border-b-4 border-yellow-400 pb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-black uppercase tracking-wider mb-2">Registration Form</h1>
            <p className="text-xl font-bold text-yellow-400 uppercase">Accessibility First</p>
          </div>
          <Accessibility size={64} className="text-yellow-400" aria-hidden="true" />
        </header>

        {submitted ? (
          <div role="alert" className="bg-white text-black p-10 rounded-none border-l-[12px] border-green-600 animate-in slide-in-from-left duration-500">
            <h2 className="text-3xl font-black mb-4 flex items-center gap-3">
                <CheckCircle size={32} className="text-green-600" />
                Form Submitted Successfully!
            </h2>
            <p className="text-xl font-bold">Thank you for registering. We have received your data.</p>
            <button 
                onClick={() => setSubmitted(false)}
                className="mt-8 px-10 py-5 bg-black text-white text-xl font-black hover:bg-zinc-800 focus:ring-8 focus:ring-yellow-400 focus:outline-none"
            >
                Back to Form
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-10" aria-labelledby="form-title">
            <div className="space-y-4">
              <label htmlFor="fullname" className="block text-2xl font-black uppercase">
                Full Name <span className="text-yellow-400">*</span>
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-black z-10">
                    <User aria-hidden="true" />
                </div>
                <input 
                  type="text" 
                  id="fullname" 
                  name="fullname"
                  required 
                  placeholder="e.g. JOHN DOE"
                  className="w-full bg-white text-black p-5 pl-14 text-2xl font-bold border-4 border-transparent focus:border-yellow-400 focus:bg-white focus:outline-none placeholder:text-zinc-400"
                />
              </div>
            </div>

            <div className="space-y-4">
              <label htmlFor="email" className="block text-2xl font-black uppercase">
                Email Address <span className="text-yellow-400">*</span>
              </label>
              <div className="relative">
                 <div className="absolute left-4 top-1/2 -translate-y-1/2 text-black z-10">
                    <Mail aria-hidden="true" />
                </div>
                <input 
                  type="email" 
                  id="email" 
                  required 
                  placeholder="user@example.com"
                  className="w-full bg-white text-black p-5 pl-14 text-2xl font-bold border-4 border-transparent focus:border-yellow-400 focus:bg-white focus:outline-none placeholder:text-zinc-400"
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full bg-yellow-400 text-black py-6 text-3xl font-black uppercase border-4 border-yellow-400 hover:bg-black hover:text-yellow-400 hover:border-yellow-400 transition-all focus:ring-8 focus:ring-white focus:outline-none"
            >
              Finish Registration
            </button>
          </form>
        )}

        <footer className="mt-20 pt-8 border-t-2 border-zinc-800 text-zinc-500 font-bold uppercase text-center">
            Day 5 - High Contrast UI - Accessible Design
        </footer>
      </div>
    </div>
  );
}

export default App;

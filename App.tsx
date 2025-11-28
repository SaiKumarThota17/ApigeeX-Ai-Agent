import React from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ChatInterface } from './components/ChatInterface';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black text-slate-200 font-sans selection:bg-blue-500/30">
      <Header />
      <main className="flex-1 flex flex-col items-center w-full relative">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-500/5 blur-[120px]" />
          <div className="absolute top-[20%] right-[0%] w-[40%] h-[40%] rounded-full bg-indigo-500/5 blur-[100px]" />
        </div>
        
        <div className="w-full relative z-10">
          <ChatInterface />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
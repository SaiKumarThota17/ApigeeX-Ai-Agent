import React from 'react';
import { Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full py-6 border-t border-white/5 bg-slate-950 mt-auto">
      <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <div className="text-slate-500">
          &copy; {new Date().getFullYear()} Everything In AI. All rights reserved.
        </div>
        <div className="flex items-center gap-2 text-slate-400 font-medium">
          <span>Created By:</span>
          <a 
            href="mailto:kumarsai0971@gmail.com"
            className="group flex items-center gap-1.5 text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
            title="Contact Saikumar Thota via Email"
          >
             <span className="group-hover:underline underline-offset-4 decoration-blue-500/50">Saikumar Thota</span>
             <Mail size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        </div>
      </div>
    </footer>
  );
};
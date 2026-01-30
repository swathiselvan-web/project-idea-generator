import React from 'react';
import { Lightbulb, Code2 } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="w-full py-8 px-4 sm:px-6 lg:px-8 border-b border-slate-200 bg-white">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Lightbulb className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Project Idea Generator</h1>
            <p className="text-sm text-slate-500">Bridge the gap between tutorials and building.</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center text-slate-400 text-sm font-medium">
          <Code2 className="w-4 h-4 mr-2" />
          <span>For Developers</span>
        </div>
      </div>
    </header>
  );
};

import React, { useRef, useEffect } from 'react';
import { ProjectIdea } from '../types';
import { ProjectCard } from './ProjectCard';
import { RotateCcw } from 'lucide-react';

interface ProjectListProps {
  ideas: ProjectIdea[];
  onReset: () => void;
}

export const ProjectList: React.FC<ProjectListProps> = ({ ideas, onReset }) => {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ideas.length > 0 && listRef.current) {
      listRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [ideas]);

  if (ideas.length === 0) return null;

  return (
    <div ref={listRef} className="space-y-8 animate-in fade-in duration-500">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-slate-900">Your Recommended Projects</h2>
        <p className="text-slate-500">Hand-picked to help you level up.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {ideas.map((idea, index) => (
          <ProjectCard key={index} idea={idea} index={index} />
        ))}
      </div>

      <div className="flex justify-center pt-8 pb-12">
        <button
          onClick={onReset}
          className="flex items-center space-x-2 px-6 py-3 bg-white border border-slate-200 text-slate-600 rounded-full hover:bg-slate-50 hover:text-slate-900 transition-colors shadow-sm font-medium"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Start Over</span>
        </button>
      </div>
    </div>
  );
};

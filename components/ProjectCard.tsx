import React from 'react';
import { ProjectIdea } from '../types';
import { Target, CheckCircle2, BookOpen } from 'lucide-react';

interface ProjectCardProps {
  idea: ProjectIdea;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ idea, index }) => {
  return (
    <div 
      className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col h-full fade-in-up"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <div className="mb-4">
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2 leading-tight">
          {idea.title}
        </h3>
        <p className="text-slate-600 leading-relaxed">
          {idea.description}
        </p>
      </div>

      <div className="flex-grow space-y-6">
        {/* Learning Outcomes */}
        <div className="bg-indigo-50 rounded-xl p-4 sm:p-5">
          <div className="flex items-center space-x-2 mb-3">
            <BookOpen className="w-5 h-5 text-indigo-600" />
            <h4 className="font-semibold text-indigo-900">You'll Learn</h4>
          </div>
          <ul className="space-y-2">
            {idea.learningOutcomes.map((outcome, idx) => (
              <li key={idx} className="flex items-start text-sm sm:text-base text-indigo-800">
                <CheckCircle2 className="w-4 h-4 text-indigo-500 mr-2 mt-1 flex-shrink-0" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Rationale */}
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <Target className="w-5 h-5 text-emerald-600" />
            <h4 className="font-semibold text-slate-900">Why this is a good next step</h4>
          </div>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed pl-7 border-l-2 border-emerald-100">
            {idea.rationale}
          </p>
        </div>
      </div>
      
      {/* Footer / Action hint - optional visual cue */}
      <div className="mt-6 pt-4 border-t border-slate-100 text-center">
         <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Recommended for you</span>
      </div>
    </div>
  );
};

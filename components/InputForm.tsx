import React, { useState, useCallback } from 'react';
import { UserInput, SkillLevel, TimeCommitment } from '../types';
import { SKILL_LEVELS, TIME_COMMITMENTS, PLACEHOLDER_TEXTS } from '../constants';
import { Sparkles, ArrowRight } from 'lucide-react';

interface InputFormProps {
  onSubmit: (data: UserInput) => void;
  isLoading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [context, setContext] = useState('');
  const [skillLevel, setSkillLevel] = useState<SkillLevel>(SkillLevel.Beginner);
  const [timeCommitment, setTimeCommitment] = useState<TimeCommitment>(TimeCommitment.Weekend);
  
  // Random placeholder for variety
  const [placeholder] = useState(() => PLACEHOLDER_TEXTS[Math.floor(Math.random() * PLACEHOLDER_TEXTS.length)]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!context.trim()) return;
    onSubmit({ context, skillLevel, timeCommitment });
  }, [context, skillLevel, timeCommitment, onSubmit]);

  return (
    <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 mb-8 transition-all duration-300 hover:shadow-md">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="context" className="block text-lg font-semibold text-slate-900 mb-2">
            What's your current situation?
          </label>
          <p className="text-slate-500 text-sm mb-3">
            Tell us what you've learned recently or what skills you want to practice.
          </p>
          <textarea
            id="context"
            value={context}
            onChange={(e) => setContext(e.target.value)}
            placeholder={placeholder}
            className="w-full h-32 p-4 text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all resize-none placeholder:text-slate-400"
            disabled={isLoading}
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="skillLevel" className="block text-sm font-medium text-slate-700 mb-1">
              Skill Level
            </label>
            <select
              id="skillLevel"
              value={skillLevel}
              onChange={(e) => setSkillLevel(e.target.value as SkillLevel)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              disabled={isLoading}
            >
              {SKILL_LEVELS.map((level) => (
                <option key={level} value={level}>
                  {level.split('(')[0].trim()}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="timeCommitment" className="block text-sm font-medium text-slate-700 mb-1">
              Time Commitment
            </label>
            <select
              id="timeCommitment"
              value={timeCommitment}
              onChange={(e) => setTimeCommitment(e.target.value as TimeCommitment)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              disabled={isLoading}
            >
              {TIME_COMMITMENTS.map((time) => (
                <option key={time} value={time}>
                  {time.split('(')[0].trim()}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={isLoading || !context.trim()}
            className={`w-full flex items-center justify-center space-x-2 py-4 px-6 rounded-xl text-white font-semibold text-lg transition-all transform active:scale-[0.98] ${
              isLoading || !context.trim()
                ? 'bg-slate-300 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:shadow-indigo-500/30'
            }`}
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                <span>Thinking...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Generate Project Ideas</span>
                <ArrowRight className="w-5 h-5 ml-1 opacity-80" />
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
};

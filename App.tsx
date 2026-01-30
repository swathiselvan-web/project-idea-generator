import React, { useState } from 'react';
import { Header } from './components/Header';
import { InputForm } from './components/InputForm';
import { ProjectList } from './components/ProjectList';
import { generateIdeas } from './services/geminiService';
import { UserInput, ProjectIdea } from './types';
import { AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [ideas, setIdeas] = useState<ProjectIdea[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (input: UserInput) => {
    setIsLoading(true);
    setError(null);
    setIdeas([]); // Clear previous ideas to focus attention on loading
    
    try {
      const generatedIdeas = await generateIdeas(input);
      setIdeas(generatedIdeas);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setIdeas([]);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      
      <main className="flex-grow w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Intro Text */}
        {!ideas.length && !isLoading && (
          <div className="text-center mb-10 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
              What should I build next?
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Stop scrolling tutorials and start building. Tell us what you know, and we'll give you a project that's worth your time.
            </p>
          </div>
        )}

        {/* Input Section */}
        {ideas.length === 0 && (
            <InputForm onSubmit={handleGenerate} isLoading={isLoading} />
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start space-x-3 text-red-700">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Oops!</p>
              <p>{error}</p>
            </div>
          </div>
        )}

        {/* Results Section */}
        <ProjectList ideas={ideas} onReset={handleReset} />
        
      </main>

      <footer className="py-6 text-center text-slate-400 text-sm bg-slate-50 border-t border-slate-200">
        <p>&copy; {new Date().getFullYear()} Project Idea Generator. Powered by Google Gemini.</p>
      </footer>
    </div>
  );
};

export default App;

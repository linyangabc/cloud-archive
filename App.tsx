
import React, { useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { PlusCircle } from 'lucide-react';
import { INITIAL_DATA, CATEGORIES } from './constants';
import { CategoryID, Project, ProjectsState } from './types';
import RainRipples from './components/RainRipples';
import ProjectCloud from './components/ProjectCloud';
import FocusMode from './components/FocusMode';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CategoryID>('Commercial');
  const [projects, setProjects] = useState<ProjectsState>(INITIAL_DATA);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const updateProject = (updatedProj: Project) => {
    setProjects(prev => ({
      ...prev,
      [activeTab]: prev[activeTab].map(p => p.id === updatedProj.id ? updatedProj : p)
    }));
    setSelectedProject(updatedProj);
  };

  const addNewProject = () => {
    const newProj: Project = {
      id: Math.random().toString(36).substring(7),
      theme: 'Draft Concepts',
      title: 'New Composition',
      preview: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800',
      images: [],
      videos: [],
      desc: 'Describe the vision behind this new cloud entry.'
    };
    setProjects(prev => ({
      ...prev,
      [activeTab]: [...prev[activeTab], newProj]
    }));
    setSelectedProject(newProj);
  };

  const deleteProject = (id: string) => {
    setProjects(prev => ({
      ...prev,
      [activeTab]: prev[activeTab].filter(p => p.id !== id)
    }));
    setSelectedProject(null);
  };

  return (
    <div className="min-h-screen w-full bg-[#fbfcfd] text-slate-900 font-sans selection:bg-blue-100 overflow-hidden relative">
      {/* Dynamic Background Effects */}
      <RainRipples slowMode={!!selectedProject} />
      
      {/* Noise Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] mix-blend-overlay z-10 bg-[url('https://www.transparenttextures.com/patterns/p6.png')]" />

      {/* Global Navigation */}
      <header className="fixed top-0 left-0 w-full z-[80] px-12 py-10 flex flex-col md:flex-row justify-between items-center backdrop-blur-sm bg-white/5">
        <div className="text-xl font-extralight tracking-[0.5em] uppercase text-slate-400 mb-8 md:mb-0">
          Cloud <span className="font-medium text-slate-800 tracking-[0.2em]">Archive</span>
        </div>
        <nav className="flex gap-8 md:gap-14">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`text-[10px] tracking-[0.3em] uppercase transition-all duration-500 relative py-3 ${
                activeTab === cat.id ? 'text-blue-600 font-bold' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {cat.label}
              {activeTab === cat.id && (
                <motion.div 
                  layoutId="activeNav"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-500 rounded-full"
                />
              )}
            </button>
          ))}
        </nav>
      </header>

      {/* Main Experience */}
      <main className="relative pt-48 h-screen z-20 overflow-hidden">
        {/* Category Description */}
        <div className="px-20 pointer-events-none select-none">
          <motion.div
            key={activeTab + 'container'}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-8xl font-thin tracking-tighter text-slate-200 uppercase mb-4 opacity-50">
              {activeTab}
            </h2>
            <p className="text-[11px] tracking-[0.4em] text-slate-400 max-w-sm uppercase font-light">
              Digital repository for {activeTab.toLowerCase()} artifacts and aesthetic arrangements.
            </p>
          </motion.div>
        </div>

        {/* Floating Clouds Layer */}
        <div className="absolute inset-0 flex flex-wrap justify-center items-center gap-16 p-24 pointer-events-none overflow-y-auto custom-scrollbar">
          <LayoutGroup>
            {projects[activeTab].map((proj, index) => (
              <ProjectCloud 
                key={proj.id} 
                project={proj} 
                index={index} 
                onClick={() => setSelectedProject(proj)}
              />
            ))}
            
            {/* New Cloud Trigger */}
            <motion.div
              layout
              whileHover={{ scale: 1.08 }}
              onClick={addNewProject}
              className="pointer-events-auto cursor-pointer w-64 h-80 rounded-[5rem] border-2 border-dashed border-slate-200/40 flex flex-col items-center justify-center text-slate-300 hover:border-blue-400 hover:text-blue-400 transition-all group bg-white/5 backdrop-blur-md"
            >
              <PlusCircle 
                size={48} 
                strokeWidth={1} 
                className="mb-5 group-hover:rotate-180 transition-transform duration-700 ease-in-out" 
              />
              <span className="text-[10px] uppercase tracking-[0.4em] font-medium">New Archive</span>
            </motion.div>
          </LayoutGroup>
        </div>
      </main>

      {/* Focus Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <FocusMode 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)}
            onUpdate={updateProject}
            onDelete={() => deleteProject(selectedProject.id)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;

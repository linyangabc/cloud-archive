
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, ChevronDown, ChevronUp, Sparkles, Loader2 } from 'lucide-react';
import { Project } from '../types';
import EditableField from './EditableField';
import { generateProjectDescription } from '../services/gemini';

interface FocusModeProps {
  project: Project;
  onClose: () => void;
  onUpdate: (proj: Project) => void;
  onDelete: () => void;
}

const FocusMode: React.FC<FocusModeProps> = ({ project, onClose, onUpdate, onDelete }) => {
  const [descExpanded, setDescExpanded] = useState(true);
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  const updateField = (field: keyof Project, val: any) => {
    onUpdate({ ...project, [field]: val });
  };

  const addMedia = (type: 'image' | 'video') => {
    const url = prompt(`Enter ${type === 'image' ? 'Image' : 'Video'} URL:`);
    if (!url) return;
    const key = type === 'image' ? 'images' : 'videos';
    onUpdate({ ...project, [key]: [...(project[key] as string[]), url] });
  };

  const handleAiEnhance = async () => {
    setIsAiGenerating(true);
    const newDesc = await generateProjectDescription(project.title, project.theme);
    updateField('desc', newDesc);
    setIsAiGenerating(false);
  };

  return (
    <motion.div className="fixed inset-0 z-[100] flex items-center justify-center p-6 md:p-12 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-slate-100/30 backdrop-blur-2xl" 
        onClick={onClose} 
      />

      <motion.div 
        layoutId={`card-${project.id}`}
        className="w-full max-w-7xl h-full bg-white/70 backdrop-blur-3xl rounded-[4rem] border border-white/50 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] relative overflow-hidden flex flex-col md:flex-row z-10"
      >
        {/* Controls */}
        <div className="absolute top-8 right-8 flex gap-4 z-50">
          <button 
            onClick={onDelete} 
            className="p-4 rounded-full bg-red-50 text-red-400 hover:bg-red-500 hover:text-white transition-all shadow-sm"
          >
            <Trash2 size={20} />
          </button>
          <button 
            onClick={onClose} 
            className="p-4 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-900 hover:text-white transition-all shadow-sm"
          >
            <X size={20} />
          </button>
        </div>

        {/* Info Column */}
        <div className="w-full md:w-[40%] p-14 flex flex-col border-r border-slate-100/50 overflow-y-auto custom-scrollbar">
          <div className="space-y-4 mb-14">
            <EditableField 
              value={project.theme} 
              onSave={(v) => updateField('theme', v)}
              className="text-[11px] tracking-[0.4em] uppercase text-blue-500 font-bold"
            />
            <EditableField 
              value={project.title} 
              onSave={(v) => updateField('title', v)}
              className="text-6xl font-extralight tracking-tighter text-slate-900 leading-tight"
            />
          </div>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-8">
              <button 
                onClick={() => setDescExpanded(!descExpanded)}
                className="flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] text-slate-400 hover:text-slate-900 transition-colors"
              >
                Project Context {descExpanded ? <ChevronUp size={16}/> : <ChevronDown size={16}/>}
              </button>
              
              <button 
                onClick={handleAiEnhance}
                disabled={isAiGenerating}
                className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all disabled:opacity-50"
              >
                {isAiGenerating ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
                Magic Enhance
              </button>
            </div>

            <AnimatePresence>
              {descExpanded && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }} 
                  animate={{ height: 'auto', opacity: 1 }} 
                  exit={{ height: 0, opacity: 0 }} 
                  className="overflow-hidden"
                >
                  <EditableField 
                    value={project.desc} 
                    onSave={(v) => updateField('desc', v)}
                    isMultiline
                    className="text-base font-light leading-relaxed text-slate-500/90 pr-6"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="pt-12 border-t border-slate-100/80">
            <div className="flex gap-10">
              <button 
                onClick={() => addMedia('image')} 
                className="text-[11px] uppercase tracking-[0.2em] text-slate-400 hover:text-blue-500 flex items-center gap-3 font-medium transition-colors"
              >
                <Plus size={14} className="text-blue-400"/> New Frame
              </button>
              <button 
                onClick={() => addMedia('video')} 
                className="text-[11px] uppercase tracking-[0.2em] text-slate-400 hover:text-blue-500 flex items-center gap-3 font-medium transition-colors"
              >
                <Plus size={14} className="text-blue-400"/> New Stream
              </button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-14 overflow-y-auto custom-scrollbar bg-slate-50/20">
          <div className="space-y-14">
            {/* Primary Cover */}
            <div className="relative group rounded-[4rem] overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.06)] bg-white">
               <img 
                src={project.preview} 
                alt="Project Preview" 
                className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105" 
               />
               <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                 <button 
                  onClick={() => { const url = prompt("Preview Image URL:", project.preview); if(url) updateField('preview', url); }}
                  className="px-8 py-4 bg-white/95 backdrop-blur rounded-full text-[11px] font-bold uppercase tracking-[0.3em] shadow-xl hover:bg-blue-500 hover:text-white transition-all transform hover:scale-110"
                 >
                   Update Cover
                 </button>
               </div>
            </div>

            {/* Gallery Frames */}
            <div className="columns-1 gap-14 space-y-14">
              {project.images.map((img, i) => (
                <div key={i} className="relative group rounded-[3.5rem] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.05)] bg-white">
                  <img src={img} alt={`Gallery ${i}`} className="w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <button 
                    onClick={() => onUpdate({...project, images: project.images.filter((_, idx) => idx !== i)})}
                    className="absolute top-8 right-8 p-4 bg-white/90 backdrop-blur-md rounded-full opacity-0 group-hover:opacity-100 transition-all text-red-500 shadow-xl hover:bg-red-500 hover:text-white"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
            
            {project.images.length === 0 && (
              <div className="h-64 flex items-center justify-center border-2 border-dashed border-slate-200 rounded-[4rem] text-slate-300 uppercase tracking-widest text-[10px]">
                No frames added yet
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default FocusMode;

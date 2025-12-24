
import React from 'react';
import { motion } from 'framer-motion';
import { Project } from '../types';

interface ProjectCloudProps {
  project: Project;
  index: number;
  onClick: () => void;
}

const ProjectCloud: React.FC<ProjectCloudProps> = ({ project, index, onClick }) => {
  const floatVariants = {
    animate: {
      y: [0, (index % 2 === 0 ? -15 : 15), 0],
      x: [0, (index % 3 === 0 ? 10 : -10), 0],
      transition: {
        duration: 8 + index * 1.5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <motion.div
      layoutId={`card-${project.id}`}
      variants={floatVariants}
      animate="animate"
      whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 1.5 : -1.5, zIndex: 50 }}
      onClick={onClick}
      className="pointer-events-auto cursor-pointer relative"
    >
      <div className="w-64 h-80 bg-white/20 backdrop-blur-3xl border border-white/80 shadow-[0_30px_60px_rgba(0,0,0,0.04)] rounded-[5rem] p-7 flex flex-col group overflow-hidden transition-colors duration-500 hover:bg-white/40">
        <div className="flex justify-between items-start mb-6">
          <span className="text-[9px] tracking-[0.2em] text-blue-500 font-semibold uppercase truncate max-w-[90px]">
            {project.theme}
          </span>
          <span className="text-[9px] tracking-[0.2em] text-slate-400 uppercase truncate max-w-[90px] text-right">
            {project.title}
          </span>
        </div>

        <div className="flex-1 rounded-[4rem] overflow-hidden bg-slate-50/30 relative shadow-inner">
          <img 
            src={project.preview} 
            alt={project.title}
            className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 ease-out scale-110 group-hover:scale-100"
          />
        </div>

        <div className="mt-7 flex justify-center opacity-10 group-hover:opacity-40 transition-opacity">
          <div className="w-1 h-1 rounded-full bg-slate-500 mx-1.5" />
          <div className="w-1 h-1 rounded-full bg-slate-500 mx-1.5" />
          <div className="w-1 h-1 rounded-full bg-slate-500 mx-1.5" />
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCloud;

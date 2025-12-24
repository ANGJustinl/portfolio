import React from 'react';
import { Project } from '../types';
import { COLORS } from '../constants';
import { ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="group relative flex flex-col md:flex-row bg-white shadow-sm hover:shadow-xl transition-all duration-500 ease-out border border-transparent hover:border-[#2F3E46]/5 overflow-hidden">
      
      {/* Decorative Color Block / "Image" Placeholder */}
      <div 
        className="w-full md:w-1/3 h-48 md:h-auto flex items-center justify-center relative overflow-hidden"
        style={{ backgroundColor: project.colorHex }}
      >
        {/* Abstract Pattern inside the block */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 mix-blend-multiply bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-black to-transparent"></div>
        <div className="absolute -bottom-8 -right-8 w-24 h-24 rounded-full bg-white opacity-20"></div>
        
        <span className="font-serif text-6xl text-white opacity-90 relative z-10 mix-blend-overlay">
          {project.title.charAt(0)}
        </span>
      </div>

      {/* Content Side */}
      <div className="flex-1 p-8 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-4">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase px-2 py-1 bg-[#F5F5F7] text-[#52796F]">
              {project.category}
            </span>
            {project.link && (
              <a href={project.link} className="p-2 -mr-2 -mt-2 opacity-30 group-hover:opacity-100 hover:bg-[#F5F5F7] rounded-full transition-all">
                <ArrowUpRight size={20} className="text-[#2F3E46]" />
              </a>
            )}
          </div>
          
          <h3 className="font-serif text-3xl mb-4 text-[#2F3E46] group-hover:text-[#E9C46A] transition-colors">
            {project.title}
          </h3>
          
          <p className="text-sm leading-7 opacity-70 mb-6 text-[#2F3E46] font-light">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 pt-6 border-t border-[#F5F5F7]">
          {project.tech.map((t) => (
            <span 
              key={t} 
              className="text-[10px] uppercase tracking-wider font-medium text-[#84A98C]"
            >
              # {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
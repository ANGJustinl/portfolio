import React from 'react';
import { COLORS, EXPERIENCE, PROJECTS } from '../constants';
import ProjectCard from './ProjectCard';

const MainContent: React.FC = () => {
  return (
    <main 
      className="w-full md:w-[60%] min-h-screen p-8 md:p-16 md:pt-24 flex flex-col gap-24"
      style={{ backgroundColor: COLORS.page, color: COLORS.textPrimary }}
    >
      
      {/* Intro / Statement */}
      <section>
        {/* Hanging Header Layout */}
        <div className="flex items-center gap-4 mb-8 md:-ml-16 transition-transform duration-300 hover:-translate-x-2">
            <div className="w-12 h-12 flex items-center justify-center bg-[#2F3E46] text-[#FDFBF7] font-bold text-xl font-serif shadow-lg">
                01
            </div>
            <span className="text-sm font-bold tracking-[0.2em] uppercase text-[#52796F]">
                Manifesto
            </span>
        </div>
        
        <p className="font-serif text-2xl md:text-4xl leading-snug cursor-default">
          I sit at the intersection of 
          <span className="inline-block mx-2 bg-[#E9C46A]/30 px-2 rounded-sm transition-all duration-300 hover:scale-110 hover:bg-[#E9C46A] hover:shadow-sm">
            AI
          </span> 
          and 
          <span className="inline-block mx-2 bg-[#84A98C]/30 px-2 rounded-sm transition-all duration-300 hover:scale-110 hover:bg-[#84A98C] hover:text-white hover:shadow-sm">
            Materials Science
          </span>.
          <br/>
          <span className="text-lg md:text-xl block mt-6 font-sans font-light opacity-80 max-w-xl leading-relaxed">
            Based in Xi'an, passionate about AI technology and exploring the innovative fusion of technology and materials science.
          </span>
        </p>
      </section>

      {/* Experience / Education */}
      <section>
        <div className="flex items-center gap-4 mb-12 md:-ml-16 transition-transform duration-300 hover:-translate-x-2">
            <div className="w-12 h-12 flex items-center justify-center bg-[#84A98C] text-[#FDFBF7] font-bold text-xl font-serif shadow-lg">
                02
            </div>
            <span className="text-sm font-bold tracking-[0.2em] uppercase text-[#52796F]">
                Education
            </span>
        </div>
        
        <div className="relative space-y-16 pl-4">
          {/* Continuous Line */}
          <div className="absolute left-4 top-4 bottom-4 w-1 bg-[#2F3E46]/10"></div>

          {EXPERIENCE.map((job) => (
            <div key={job.id} className="group relative pl-12">
              {/* Geometric Marker */}
              <div className="absolute left-[10px] top-2 w-4 h-4 bg-[#E9C46A] border-4 border-[#FDFBF7] outline outline-1 outline-[#2F3E46]/20 rounded-full z-10 transition-all duration-300 group-hover:scale-150 group-hover:bg-[#E9C46A] group-hover:outline-[#E9C46A]"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-2 mb-3 items-baseline">
                <h3 className="font-serif text-2xl font-bold text-[#2F3E46] transition-colors duration-300 group-hover:text-[#E9C46A]">
                  {job.company}
                </h3>
                <span className="font-mono text-xs font-bold uppercase tracking-wider bg-[#F5F5F7] px-3 py-1 text-[#52796F] rounded-full w-fit group-hover:bg-[#52796F] group-hover:text-white transition-colors duration-300">
                    {job.period}
                </span>
              </div>
              
              <div className="text-sm font-bold uppercase tracking-widest mb-4 text-[#84A98C] group-hover:text-[#2F3E46] transition-colors">{job.role}</div>
              
              <p className="mb-6 opacity-80 leading-relaxed text-lg">{job.description}</p>
              
              <ul className="space-y-3">
                {job.achievements.map((ach, i) => (
                  <li key={i} className="flex gap-4 text-sm opacity-70 hover:opacity-100 transition-opacity">
                     <span className="mt-2 w-1.5 h-1.5 bg-[#2F3E46] transition-colors"></span>
                     {ach}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section>
        <div className="flex items-center gap-4 mb-12 md:-ml-16 transition-transform duration-300 hover:-translate-x-2">
            <div className="w-12 h-12 flex items-center justify-center bg-[#E9C46A] text-[#2F3E46] font-bold text-xl font-serif shadow-lg">
                03
            </div>
            <span className="text-sm font-bold tracking-[0.2em] uppercase text-[#52796F]">
                Selected Works
            </span>
        </div>

        <div className="grid grid-cols-1 gap-12">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-24 pb-12 mt-auto border-t-4 border-[#2F3E46]/5">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div className="text-xs uppercase tracking-widest font-bold opacity-30">
                © {new Date().getFullYear()} ANGForever
            </div>
            <div className="font-serif italic text-2xl text-[#84A98C] hover:text-[#E9C46A] transition-colors cursor-pointer">
                Available for research & dev
            </div>
        </div>
      </footer>

    </main>
  );
};

export default MainContent;
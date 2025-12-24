import React from 'react';
import { COLORS, CONTACT, SKILLS } from '../constants';
import GeometricAvatar from './GeometricAvatar';
import { Mail, MapPin, Link as LinkIcon, Github, Linkedin } from 'lucide-react';

const Sidebar: React.FC = () => {
  return (
    <aside 
      className="w-full md:w-[40%] min-h-screen md:h-screen md:sticky md:top-0 flex flex-col justify-between p-8 md:p-16 overflow-hidden relative z-10 shadow-[10px_0_30px_-10px_rgba(0,0,0,0.1)]"
      style={{ backgroundColor: COLORS.sidebar, color: COLORS.page }}
    >
      {/* --- Decorative Background Shapes --- */}
      {/* Large faint circle bottom left */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-white opacity-[0.03] pointer-events-none" />
      {/* Large diagonal block top right */}
      <div className="absolute -top-12 -right-12 w-64 h-64 bg-[#2F3E46] opacity-[0.05] rotate-12 pointer-events-none" />

      {/* Top Section: Identity */}
      <div className="relative z-10">
        <GeometricAvatar />
        
        <h1 className="font-serif text-5xl md:text-7xl leading-[0.9] mb-8 tracking-tighter cursor-default">
          ANG<br/>
          <span className="ml-8 md:ml-12 italic opacity-90">Justinl</span>
        </h1>
        
        <div className="flex flex-wrap gap-2 mb-10">
          {["AI Engineer", "Materials Sci", "Full Stack"].map((tag) => (
            <span 
              key={tag} 
              className="px-4 py-2 text-xs uppercase tracking-widest font-bold bg-white/10 backdrop-blur-sm rounded-sm hover:bg-white/20 transition-colors cursor-default"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="text-lg font-light opacity-90 leading-relaxed max-w-sm border-l-2 border-white/20 pl-6">
          Student.
        </p>
      </div>

      {/* Bottom Section: Skills & Contact */}
      <div className="relative z-10 mt-16 md:mt-0 space-y-12">
        {/* Skills */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-8">
          {SKILLS.map((group) => (
            <div key={group.category}>
              <h3 className="inline-block px-3 py-1 mb-4 text-[10px] font-bold uppercase tracking-widest bg-[#52796F]/40 rounded-full text-[#FDFBF7]">
                {group.category}
              </h3>
              <ul className="space-y-2 text-sm font-medium opacity-80">
                {group.items.map(item => (
                  <li key={item} className="block hover:translate-x-1 transition-transform duration-300">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="pt-8 border-t border-white/10">
           <div className="flex flex-col gap-3 text-sm font-medium tracking-wide">
            <a href={`mailto:${CONTACT.email}`} className="group flex items-center gap-3 hover:text-[#E9C46A] transition-colors w-fit">
               <Mail size={14} className="group-hover:scale-110 transition-transform" /> 
               {CONTACT.email}
            </a>
            <span className="flex items-center gap-3 opacity-70 cursor-default">
               <MapPin size={14} /> {CONTACT.location}
            </span>
           </div>
           
           <div className="flex gap-6 mt-6">
            {CONTACT.github && (
              <a href={`https://${CONTACT.github}`} className="p-2 bg-white/10 rounded-full hover:bg-[#E9C46A] hover:text-[#2F3E46] hover:scale-110 transition-all duration-300">
                  <Github size={18} />
              </a>
            )}
            {CONTACT.linkedin && (
              <a href={`https://${CONTACT.linkedin}`} className="p-2 bg-white/10 rounded-full hover:bg-[#E9C46A] hover:text-[#2F3E46] hover:scale-110 transition-all duration-300">
                  <Linkedin size={18} />
              </a>
            )}
            {CONTACT.website && (
              <a href={`https://${CONTACT.website}`} className="p-2 bg-white/10 rounded-full hover:bg-[#E9C46A] hover:text-[#2F3E46] hover:scale-110 transition-all duration-300">
                  <LinkIcon size={18} />
              </a>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
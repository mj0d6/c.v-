import React, { useState } from 'react';

interface CourseCardProps {
  title: string;
  subtitle: string;
  issuer: string;
  details?: string[];
}

const CourseCard: React.FC<CourseCardProps> = ({ title, subtitle, issuer, details }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    if (details && details.length > 0) {
      setIsExpanded(!isExpanded);
    }
  };

  const hasDetails = details && details.length > 0;

  return (
    <div 
      onClick={toggleExpand}
      className={`relative group bg-gradient-to-r from-white to-[#fafafa] border border-[#C7A969]/30 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between h-full w-full break-inside-avoid overflow-hidden border-r-[5px] border-r-[#C7A969] ${hasDetails ? 'cursor-pointer' : 'cursor-default'} ${isExpanded ? 'ring-2 ring-[#C7A969]/20' : ''}`}
      aria-expanded={isExpanded}
      role={hasDetails ? "button" : "article"}
    >
      <div className="absolute top-0 left-0 w-10 h-10 bg-[#C7A969]/5 rounded-br-full pointer-events-none"></div>
      
      <div className="relative z-10 text-right h-full flex flex-col">
        <div className="flex justify-between items-start gap-3 mb-2">
           {hasDetails && (
             <div className={`mt-1.5 flex items-center justify-center w-6 h-6 rounded-full bg-[#C7A969]/10 text-[#C7A969] text-[10px] transition-all duration-300 ${isExpanded ? 'rotate-180 bg-[#C7A969] text-white' : 'rotate-0'}`}>
               ▼
             </div>
           )}
           {!hasDetails && <div className="w-6"></div>}
           
           <div className="flex-1">
             <h4 className="text-[#22042C] font-bold text-[14px] leading-tight mb-1">
               {title}
             </h4>
             <p className="text-gray-400 text-[11px] font-medium font-poppins">
               {subtitle}
             </p>
           </div>
        </div>

        {hasDetails && (
          <div 
            className={`overflow-hidden transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-80 opacity-100 mt-4 mb-5' : 'max-h-0 opacity-0 mt-0 mb-0'}`}
          >
            <div className="border-t border-gray-100 pt-4">
              <span className="text-[10px] text-[#C7A969] font-black uppercase tracking-widest mb-3 block">مخرجات التعلم:</span>
              <ul className="text-[13px] text-gray-600 space-y-2">
                {details.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-[#C7A969] mt-2 text-[6px] shrink-0">■</span>
                    <span className="leading-relaxed">{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
        
        <div className="mt-auto flex items-center justify-start gap-2 pt-3">
          <p className="text-[#967d3e] text-[11px] font-bold uppercase tracking-tighter opacity-80">
            {issuer}
          </p>
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none"></div>
    </div>
  );
};

export default CourseCard;
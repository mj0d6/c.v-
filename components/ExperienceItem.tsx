import React from 'react';

interface ExperienceItemProps {
  title: string;
  subtitle: string;
  company: string;
  period: string;
  description: string[];
}

const ExperienceItem: React.FC<ExperienceItemProps> = ({ title, subtitle, company, period, description }) => {
  return (
    <article className="relative bg-white border border-[#eadfd0] rounded-2xl p-4 sm:p-6 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 break-inside-avoid group">
      <div className="absolute top-0 bottom-0 right-0 w-1.5 bg-gradient-to-b from-[#C7A969] to-[#f1e7cf] group-hover:from-[#22042C] transition-all duration-500"></div>
      
      <div className="pr-2 sm:pr-4">
        <h3 className="text-[#22042C] font-black text-[18px] mb-1 leading-snug">
          {title}
        </h3>
        <div className="font-poppins text-[#7a6b8e] text-[12px] mb-3">{subtitle}</div>
        
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4">
          <div className="text-[#004630] font-bold text-[14px] bg-green-50 px-3 py-1 rounded border border-green-100">
            {company}
          </div>
          <div className="text-gray-400 text-[12px] italic">{period}</div>
        </div>
        
        <div className="space-y-3">
          {description.map((para, index) => (
            <p key={index} className="text-gray-700 text-[16px] leading-relaxed text-justify">
              {para}
            </p>
          ))}
        </div>
      </div>
    </article>
  );
};

export default ExperienceItem;
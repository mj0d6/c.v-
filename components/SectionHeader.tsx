import React from 'react';

interface SectionHeaderProps {
  label: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ label }) => {
  return (
    <div className="flex flex-col gap-2 mb-6 group">
      <div className="flex items-center gap-4">
        <h2 className="bg-[#22042C] text-white px-5 py-2 rounded-tr-2xl rounded-bl-2xl font-black text-sm md:text-base tracking-wider shadow-md transition-transform group-hover:scale-105">
          {label}
        </h2>
        <div className="flex-1 h-[1.5px] bg-gradient-to-r from-[#C7A969] to-transparent opacity-40"></div>
      </div>
      <div className="w-16 h-1 bg-[#C7A969] rounded-full mt-0.5"></div>
    </div>
  );
};

export default SectionHeader;
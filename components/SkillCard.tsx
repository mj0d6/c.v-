import React from 'react';

interface SkillCardProps {
  title: string;
  items?: string[];
  description?: string;
  isList?: boolean;
}

const getIcon = (title: string) => {
  const mapping: Record<string, string> = {
    "الامتثال وKYC": "🛡️",
    "الإجراءات المصرفية القضائية": "⚖️",
    "تحصيل ومعالجة الديون": "💰",
    "تشغيل العمليات": "⚙️",
    "التقارير والتحليلات": "📊",
    "الأنظمة والمنصات": "💻",
    "التواصل والتفاوض": "🤝",
    "الحوكمة وإدارة المخاطر": "🏛️",
    "Compliance & KYC": "🛡️",
    "Judicial Banking Procedures": "⚖️",
    "Debt Collection & Processing": "💰",
    "Operations Management": "⚙️",
    "Reporting & Analytics": "📊",
    "Systems & Platforms": "💻",
    "Communication & Negotiation": "🤝",
    "Governance & Risk": "🏛️",
    "الانضباط والدقة": "🎯",
    "العمل تحت الضغط": "⚡",
    "التواصل الفعّال": "💬",
    "التفاوض والإقناع": "🗣️",
    "اتخاذ القرار": "🧠",
    "السرية والموثوقية": "🔒",
    "العمل الجماعي": "👥",
    "المرونة والتكيف": "🔄",
    "التطوير المستمر": "📈",
    "القيادة والمسؤولية": "🎖️",
    "Discipline & Precision": "🎯",
    "Working Under Pressure": "⚡",
    "Effective Communication": "💬",
    "Negotiation": "🗣️",
    "Decision Making": "🧠",
    "Confidentiality": "🔒",
    "Teamwork": "👥",
    "Adaptability": "🔄",
    "Continuous Development": "📈",
    "Leadership": "🎖️"
  };
  return mapping[title] || "✨";
};

const SkillCard: React.FC<SkillCardProps> = ({ title, items, description, isList = true }) => {
  const icon = getIcon(title);

  return (
    <div className="group relative h-full">
      <div className="relative h-full bg-white border border-gray-100 rounded-2xl p-5 shadow-sm flex flex-col overflow-hidden hover:shadow-md transition-all duration-300">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-2xl shrink-0">
            {icon}
          </div>
          <h3 className="font-black text-[#22042C] text-[15px] leading-tight">
            {title}
          </h3>
        </div>
        
        <div className="flex-1">
          {isList && items ? (
            <ul className="space-y-2">
              {items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <div className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C7A969] shrink-0"></div>
                  <span className="text-[14px] leading-relaxed text-gray-600 font-medium">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[#64748b] text-[14px] leading-relaxed text-justify italic pr-3 border-r-2 border-[#C7A969]/20">
              {description}
            </p>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between">
          <span className="text-[#C7A969] text-[9px] font-black uppercase tracking-widest">
            {isList ? "Skill" : "Soft"}
          </span>
          <div className="flex -space-x-1 opacity-50">
            <div className="w-2 h-2 rounded-full bg-[#22042C]"></div>
            <div className="w-2 h-2 rounded-full bg-[#C7A969]"></div>
          </div>
        </div>
        <div className="absolute top-0 right-0 bottom-0 w-1 bg-gradient-to-b from-[#C7A969] to-[#22042C] opacity-30"></div>
      </div>
    </div>
  );
};

export default SkillCard;
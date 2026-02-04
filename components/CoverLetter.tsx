import React from 'react';

interface CoverLetterProps {
  content: string;
  name: string;
}

const CoverLetter: React.FC<CoverLetterProps> = ({ content, name }) => {
  const paragraphs = content.split('\n\n');
  const signatureUrl = "https://j.top4top.io/p_36420qn9x1.jpg";

  const renderFormattedText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/gs);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={i} className="font-extrabold text-[#22042C]">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  // فلتر لتحويل اللون الأسود إلى أزرق حبري (Fountain Pen Blue)
  // يعتمد على تحويله لـ sepia ثم تدوير اللون لدرجة الأزرق
  const blueSignatureFilter = {
    filter: 'brightness(0.6) sepia(1) hue-rotate(190deg) saturate(8) contrast(1.5)',
    WebkitFilter: 'brightness(0.6) sepia(1) hue-rotate(190deg) saturate(8) contrast(1.5)',
  };

  return (
    <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-sm relative overflow-hidden flex-1 flex flex-col justify-between avoid-break print:p-0 print:border-none print:shadow-none">
      <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none print:hidden">
        <div className="w-40 h-40 border-4 border-[#C7A969] rounded-full flex items-center justify-center rotate-12">
           <span className="text-[#C7A969] font-black text-2xl uppercase">Confidential</span>
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto flex-1 w-full flex flex-col justify-between">
        <div className="space-y-6 sm:space-y-8 print:space-y-10">
          {paragraphs.map((p, idx) => {
            if (idx === 0) {
              return (
                <h2 key={idx} className="text-[18px] sm:text-[22px] font-bold text-[#22042C] mb-6 italic whitespace-pre-line print:text-[21px] print:mb-10">
                  {renderFormattedText(p)}
                </h2>
              );
            }
            
            const isLast = idx === paragraphs.length - 1;
            
            if (isLast) {
              return null; // سيتم رندرة الفقرة الأخيرة مع التوقيع أسفل
            }

            return (
              <p key={idx} className="text-gray-700 text-[16px] sm:text-[17px] leading-relaxed text-justify tracking-tight print:text-[16.5px] print:leading-[2.1]">
                {renderFormattedText(p)}
              </p>
            );
          })}
        </div>

        {/* القسم الأخير مع التوقيع */}
        <div className="mt-12 sm:mt-16 avoid-break print:mt-12">
          <p className="text-[#22042C] font-bold mb-4 whitespace-pre-line text-[16px] sm:text-[17px] print:text-[16.5px] print:leading-[1.9]">
            {renderFormattedText(paragraphs[paragraphs.length - 1])}
          </p>
          <div className="flex flex-col items-start mt-6">
             <div className="relative w-52 sm:w-72 h-28 sm:h-32 -mt-4 mb-2 flex items-center overflow-hidden">
               <img 
                  src={signatureUrl} 
                  alt="Signature" 
                  className="max-w-full max-h-full object-contain mix-blend-multiply select-none"
                  style={blueSignatureFilter}
               />
             </div>
             <div className="flex flex-col -mt-6">
               <span className="font-bold text-[#22042C] text-[18px] print:text-[17px]">{name}</span>
               <span className="text-[12px] text-gray-400 font-medium tracking-widest uppercase mt-0.5 print:text-[11px]">Digital Signature Authority</span>
             </div>
          </div>
        </div>
      </div>
      <div className="absolute top-0 left-0 bottom-0 w-1 bg-gradient-to-b from-[#C7A969] to-[#22042C] print:hidden"></div>
    </div>
  );
};

export default CoverLetter;
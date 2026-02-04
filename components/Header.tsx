import React from 'react';
import { CVData } from '../types';

interface HeaderProps {
  data: CVData;
  onDownload?: () => void;
}

const Header: React.FC<HeaderProps> = ({ data, onDownload }) => {
  const profileImageUrl = "https://l.top4top.io/p_3640zcx0m1.jpg";
  
  // تحديد لغة النص بناءً على محتوى البيانات
  const isArabic = /[\u0600-\u06FF]/.test(data.name);

  return (
    <header className="relative mb-10 border-b-2 border-gray-50 pb-8">
      <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-[#C7A969]/5 to-transparent pointer-events-none -z-10 rounded-3xl"></div>
      <div className="flex flex-col md:flex-row gap-8 items-start text-right">
        <div className="relative shrink-0 z-20 mx-auto md:mx-0">
          <div className="relative w-40 h-40 sm:w-52 sm:h-52 rounded-full sm:rounded-3xl overflow-hidden border-[6px] border-white shadow-xl">
            <img src={profileImageUrl} alt={data.name} className="w-full h-full object-cover block" />
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-center w-full">
          <div className="flex justify-between items-start gap-4 mb-6">
            <div className="flex-1 min-w-0 text-right">
              <h1 className="text-xl sm:text-3xl md:text-4xl font-black text-[#22042C] mb-2 tracking-tight leading-none truncate">
                {data.name}
              </h1>
              <div className="text-[#C7A969] font-bold text-lg sm:text-xl uppercase tracking-wide">{data.jobTitle}</div>
            </div>
            
            <div className="shrink-0 pt-1 no-print">
              <button 
                onClick={onDownload}
                className="bg-[#22042C] hover:bg-[#3B0E49] text-white py-2 px-5 rounded-xl text-[14px] font-bold flex items-center justify-center gap-2 shadow-md transition-all active:scale-95 group"
              >
                <span className="group-hover:animate-bounce text-base">📥</span>
                <span>{isArabic ? "تحميل PDF" : "Download PDF"}</span>
              </button>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2.5 mb-6 justify-start md:justify-start">
            {data.secondaryTitles.map((t, i) => (
              <span key={i} className="bg-white text-gray-500 text-[13px] px-3 py-1 rounded-lg border border-gray-100 shadow-sm font-bold">
                {t}
              </span>
            ))}
          </div>

          {/* بيانات الاتصال مرتبة تحت بعض */}
          <div className="flex flex-col gap-4 text-[16px] text-gray-700">
            {/* رقم الجوال - عريض */}
            <a href={`tel:${data.contact.phone}`} className="flex items-center gap-3 hover:text-[#C7A969] transition-colors font-bold">
              <span className="w-10 h-10 bg-white border border-gray-100 rounded-lg flex items-center justify-center shadow-sm text-lg shrink-0">📞</span>
              <span dir="ltr" className="tracking-widest">{data.contact.phone}</span>
            </a>
            
            {/* البريد الإلكتروني - خط عادي */}
            <a href={`mailto:${data.contact.email}`} className="flex items-center gap-3 hover:text-[#C7A969] transition-colors font-normal">
              <span className="w-10 h-10 bg-white border border-gray-100 rounded-lg flex items-center justify-center shadow-sm text-lg shrink-0">✉️</span>
              <span className="font-poppins truncate tracking-tight">{data.contact.email}</span>
            </a>
            
            {/* الموقع - عريض */}
            <div className="flex items-center gap-3 font-bold">
              <span className="w-10 h-10 bg-white border border-gray-100 rounded-lg flex items-center justify-center shadow-sm text-lg shrink-0">📍</span>
              <span className="tracking-tight">{data.contact.location}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
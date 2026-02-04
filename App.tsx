import React, { useState, useEffect } from 'react';
import SectionHeader from './components/SectionHeader.tsx';
import ExperienceItem from './components/ExperienceItem.tsx';
import SkillCard from './components/SkillCard.tsx';
import LicenseCard from './components/LicenseCard.tsx';
import CourseCard from './components/CourseCard.tsx';
import CoverLetter from './components/CoverLetter.tsx';
import Header from './components/Header.tsx';
import { cvData } from './constants.ts';

const App: React.FC = () => {
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const [isExporting, setIsExporting] = useState(false);
  const data = cvData[lang];
  const profileImageUrl = "https://l.top4top.io/p_3640zcx0m1.jpg";

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => {
    setLang(prev => prev === 'ar' ? 'en' : 'ar');
  };

  const handlePrint = () => {
    setIsExporting(true);
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert(lang === 'ar' ? 'الرجاء السماح بالمتصفح لفتح النوافذ المنبثقة لمعاينة السيرة الذاتية' : 'Please allow popups to preview your CV');
      setIsExporting(false);
      return;
    }

    const cvElement = document.getElementById('cv-paper');
    if (!cvElement) {
      setIsExporting(false);
      return;
    }

    const cvHtml = cvElement.innerHTML;
    const cvClasses = cvElement.className;
    const styles = Array.from(document.querySelectorAll('style, link'))
      .map(s => s.outerHTML)
      .join('\n');

    const fileName = lang === 'ar' ? `السيرة الذاتية - ${data.name}` : `CV - ${data.name}`;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>${fileName}</title>
          ${styles}
          <style>
            @media print {
              @page { size: A4; margin: 0; }
              body { margin: 0; padding: 0; background: white !important; -webkit-print-color-adjust: exact !important; }
              #cv-paper { 
                box-shadow: none !important; 
                margin: 0 !important; 
                width: 100% !important; 
                max-width: none !important;
                padding: 10mm 15mm !important;
                border: none !important;
              }
              .no-print { display: none !important; }
              .page-break { 
                page-break-after: always !important; 
                break-after: page !important; 
                display: flex !important; 
                flex-direction: column !important;
                min-height: 290mm !important; /* Force full page height */
              }
              .avoid-break { break-inside: avoid !important; page-break-inside: avoid !important; }
              
              /* Section 1: Cover Letter (Centered Full Page) */
              .cover-letter-page { 
                justify-content: center !important;
              }
              
              /* Section 2: Summary & Objective (Balanced Full Page) */
              .summary-objective-container { 
                justify-content: center !important;
                gap: 50px !important; 
              }
              
              /* Section 3: Professional Experience (Top-Aligned Full Page) */
              .experience-page-container { 
                justify-content: flex-start !important;
                padding-top: 10mm !important;
              }
              
              .experience-page-container article {
                margin-bottom: 30px !important;
                padding: 25px !important;
              }
            }
            body { 
              background-color: #f1f5f9; 
              padding: 0; 
              font-family: 'Tajawal', sans-serif;
            }
            #cv-preview-container {
              max-width: 210mm;
              margin: 0 auto;
              background: white;
            }
          </style>
        </head>
        <body>
          <div id="cv-preview-container" class="${cvClasses}">
            ${cvHtml}
          </div>
          <script>
            window.onload = () => { setTimeout(() => { window.print(); }, 800); };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
    setTimeout(() => { setIsExporting(false); }, 1500);
  };

  return (
    <div className={`min-h-screen bg-[#f8fafc] flex flex-col items-center w-full transition-colors duration-500 pb-20 relative ${isExporting ? 'cursor-wait' : ''}`}>
      
      {/* Navigation Bar */}
      <nav className="w-full bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm no-print sticky top-0 z-50">
        <div className="max-w-[1200px] mx-auto px-2 sm:px-6 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img src={profileImageUrl} className="w-10 h-10 rounded-full object-cover border-2 border-[#C7A969]/30" alt="Profile" />
            <div className="flex flex-col">
              <span className="text-[#22042C] font-black text-[12px] leading-tight">{data.name}</span>
              <span className="text-[#C7A969] text-[10px] font-bold uppercase tracking-widest">{data.jobTitle}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-4">
            <button onClick={toggleLang} className="bg-white text-[#22042C] px-4 py-2 rounded-full font-bold text-[12px] shadow-sm border border-gray-100 flex items-center gap-1.5 hover:bg-gray-50 transition-colors">
              <span>🌐</span> <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
            </button>
            <button onClick={handlePrint} disabled={isExporting} className={`bg-[#22042C] text-white px-4 py-2 rounded-full font-bold text-[12px] shadow-lg flex items-center gap-1.5 transition-all hover:bg-[#3B0E49] active:scale-95 ${isExporting ? 'opacity-70' : ''}`}>
              <span>{isExporting ? '⌛' : '👁️'}</span> 
              <span className="hidden sm:inline">{isExporting ? (lang === 'ar' ? 'جاري الفتح...' : 'Opening...') : (lang === 'ar' ? 'تصدير PDF' : 'Export PDF')}</span>
              <span className="sm:hidden">PDF</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main CV Paper */}
      <main id="cv-paper" className={`w-full max-w-[210mm] mx-auto bg-white transition-all relative flex flex-col p-4 sm:px-6 sm:py-8 mt-2 sm:mt-4 mb-10 rounded-xl ${lang === 'en' ? 'font-poppins' : ''}`}>
        
        {/* Page 1: Header + Education + Certificates */}
        <div className="page-break first-page-container">
          <Header data={data} onDownload={handlePrint} />
          
          <section className="mb-10">
            <SectionHeader label={data.labels.education} />
            <div className="bg-white border border-gray-100 p-6 rounded-2xl flex items-center gap-4 shadow-sm">
              <div className="w-12 h-12 bg-[#22042C] text-white rounded-lg flex items-center justify-center text-2xl shrink-0 shadow-sm">🎓</div>
              <div className="font-black text-[#22042C] text-[16px] leading-relaxed">{data.education}</div>
            </div>
          </section>

          <section className="mb-10">
            <SectionHeader label={data.labels.certificates} />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {data.certificates.map((cert, idx) => (
                <LicenseCard key={idx} {...cert} />
              ))}
            </div>
          </section>
        </div>

        {/* Page 2: Cover Letter (Full Dedicated Page) */}
        <div className="page-break cover-letter-page avoid-break">
          <SectionHeader label={data.labels.coverLetter} />
          <CoverLetter content={data.coverLetter} name={data.name} />
        </div>

        {/* Page 3: Summary & Career Objective (Full Dedicated Page) */}
        <div className="page-break summary-objective-container avoid-break">
          <section>
            <SectionHeader label={data.labels.summary} />
            <div className="bg-gray-50/80 border-r-8 border-[#22042C] p-8 sm:p-10 rounded-2xl text-[17px] leading-relaxed text-justify whitespace-pre-line tracking-tight shadow-sm">
              {data.summary}
            </div>
          </section>

          <section>
            <SectionHeader label={data.labels.careerObjective} />
            <div className="bg-gray-50/80 border-r-8 border-[#22042C] p-8 sm:p-10 rounded-2xl text-[17px] leading-relaxed text-justify whitespace-pre-line tracking-tight shadow-sm">
              {data.careerObjective}
            </div>
          </section>
        </div>

        {/* Page 4: Professional Experience (Full Dedicated Page) */}
        <div className="page-break experience-page-container avoid-break">
          <SectionHeader label={data.labels.experience} />
          <div className="space-y-10">
            {data.experience.map((exp, idx) => (
              <ExperienceItem key={idx} {...exp} />
            ))}
          </div>
        </div>

        {/* Page 5: Skills + Awards + Courses */}
        <div className="page-break">
          <section className="mb-10">
            <SectionHeader label={data.labels.specializedSkills} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.specializedSkills.map((skill, idx) => (
                <SkillCard key={idx} title={skill.title} items={skill.items} isList={true} />
              ))}
            </div>
          </section>

          <section className="mb-10">
            <SectionHeader label={data.labels.awards} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.awards.map((award, idx) => (
                <div key={idx} className="bg-white border-r-4 border-[#C7A969] p-4 rounded-xl shadow-sm flex flex-col gap-2 hover:shadow-md transition-shadow">
                  <span className="text-2xl">🏆</span>
                  <h4 className="font-black text-[#22042C] text-[15px]">{award.title}</h4>
                  <p className="text-gray-500 text-[14px] leading-relaxed text-justify">{award.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-10">
            <SectionHeader label={data.labels.courses} />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {data.courses.map((course, idx) => (
                <CourseCard key={idx} {...course} />
              ))}
            </div>
          </section>
        </div>

        {/* Page 6: Soft Skills & Languages */}
        <div className="last-page-container">
          <section className="mb-12">
            <SectionHeader label={data.labels.personalSkills} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {data.personalSkills.map((ps, idx) => (
                <SkillCard key={idx} title={ps.title} description={ps.description} isList={false} />
              ))}
            </div>
          </section>

          <section className="mb-12">
             <SectionHeader label={data.labels.languages} />
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
               {data.languages.map((l, i) => (
                 <div key={i} className="flex justify-between items-center p-6 bg-[#22042C] text-white rounded-2xl shadow-lg border-r-[8px] border-r-[#C7A969] transition-transform hover:translate-x-1">
                   <span className="font-black text-[16px] tracking-wide">{l.name}</span>
                   <span className="text-[#C7A969] font-black uppercase text-[13px]">{l.level}</span>
                 </div>
               ))}
             </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default App;
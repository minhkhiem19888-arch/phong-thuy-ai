import React from 'react';
import { GeneratedImage } from '../types';

interface ResultsGridProps {
  results: GeneratedImage[];
  onView: (img: GeneratedImage) => void;
  onEdit: (img: GeneratedImage) => void;
  selectedForCompare: string[];
  toggleCompare: (id: string) => void;
}

const ResultsGrid: React.FC<ResultsGridProps> = ({ results, onView, onEdit, selectedForCompare, toggleCompare }) => {
  if (results.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 animate-fade-in-up">
      {results.map((img, index) => {
        const isSelected = selectedForCompare.includes(img.id);
        return (
          <div 
            key={img.id} 
            className={`
              relative group rounded-xl overflow-hidden bg-[#050b14]/80 border transition-all duration-300
              ${isSelected ? 'border-[#00E676] shadow-[0_0_20px_rgba(0,200,83,0.3)]' : 'border-[#00C853]/30 hover:border-[#00E676]'}
            `}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Tech Header on Card */}
            <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-black/80 to-transparent z-10 flex justify-between items-center px-3">
               <span className="text-[10px] text-[#00C853] font-mono">PHƯƠNG_ÁN_0{index + 1}</span>
               <div className="flex gap-1">
                 <div className="w-1 h-1 bg-[#00C853] rounded-full"></div>
                 <div className="w-1 h-1 bg-[#00C853] rounded-full opacity-50"></div>
                 <div className="w-1 h-1 bg-[#00C853] rounded-full opacity-25"></div>
               </div>
            </div>

            {/* Image */}
            <div className="aspect-[3/4] overflow-hidden bg-gray-900 cursor-pointer relative" onClick={() => onView(img)}>
               {/* Holographic overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,0,0.03)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none z-10"></div>
              <img src={img.url} alt={img.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>

            {/* Info Panel */}
            <div className="absolute bottom-0 inset-x-0 bg-black/80 backdrop-blur-md border-t border-[#00C853]/30 p-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              <h3 className="text-[#00E676] font-tech font-bold text-sm truncate">{img.title}</h3>
              <p className="text-gray-400 text-[10px] font-mono mt-1 line-clamp-1">{img.prompt}</p>
              
              {/* Controls */}
              <div className="flex justify-end gap-2 mt-3 opacity-50 group-hover:opacity-100 transition-opacity">
                 <button onClick={(e) => { e.stopPropagation(); onView(img); }} title="Xem chi tiết" className="p-1.5 rounded hover:bg-[#00C853] hover:text-black text-[#00E676] border border-[#00E676]/30 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                 </button>
                 <button onClick={(e) => { 
                    e.stopPropagation();
                    const link = document.createElement('a');
                    link.href = img.url;
                    link.download = `phong-thuy-ai-${img.id}.jpg`;
                    link.click();
                 }} title="Tải xuống" className="p-1.5 rounded hover:bg-[#00C853] hover:text-black text-[#00E676] border border-[#00E676]/30 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                 </button>
                 <button onClick={(e) => { e.stopPropagation(); onEdit(img); }} title="Chỉnh sửa AI" className="p-1.5 rounded hover:bg-blue-500 hover:text-white text-blue-400 border border-blue-400/30 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                 </button>
              </div>
            </div>

            {/* Compare Checkbox */}
            <div className="absolute top-2 right-2 z-20">
               <button
                 onClick={(e) => { e.stopPropagation(); toggleCompare(img.id); }}
                 title="So sánh"
                 className={`
                    w-8 h-8 flex items-center justify-center rounded border transition-all
                    ${isSelected ? 'bg-[#00C853] border-[#00E676] text-black shadow-[0_0_10px_#00E676]' : 'bg-black/50 border-white/20 text-transparent hover:border-[#00E676]'}
                 `}
               >
                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
               </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ResultsGrid;
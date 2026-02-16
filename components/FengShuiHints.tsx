import React from 'react';
import { FengShuiElement } from '../types';
import { ELEMENT_SUGGESTIONS } from '../constants';

interface FengShuiHintsProps {
  element: FengShuiElement;
}

const FengShuiHints: React.FC<FengShuiHintsProps> = ({ element }) => {
  if (!element) return null;
  const hint = ELEMENT_SUGGESTIONS[element];

  return (
    <div className="glass-panel rounded-xl p-0 mt-8 animate-fade-in relative overflow-hidden group">
      {/* Decorative Top Bar */}
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#00C853] to-transparent opacity-50"></div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg border border-[#00C853] bg-[#00C853]/10 flex items-center justify-center text-[#00E676] shadow-[0_0_10px_rgba(0,200,83,0.2)]">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                    <h3 className="text-lg font-tech font-bold text-white uppercase">BÁO CÁO PHÂN TÍCH</h3>
                    <p className="text-xs text-[#00E676] font-mono uppercase">ĐỐI TƯỢNG: MỆNH {element}</p>
                </div>
            </div>
            <div className="animate-pulse">
                <div className="h-2 w-2 bg-[#00E676] rounded-full"></div>
            </div>
        </div>
        
        <div className="bg-[#050b14]/50 border-l-2 border-[#00C853] p-3 mb-4">
            <p className="text-gray-300 text-sm italic font-mono leading-relaxed">"{hint.description}"</p>
        </div>
        
        <div className="grid grid-cols-1 gap-3">
            <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#69F0AE] uppercase w-24 text-right">Màu sắc ::</span>
                <div className="flex flex-wrap gap-1">
                    {hint.colors.map(c => <span key={c} className="bg-white/5 border border-white/10 px-2 py-0.5 rounded text-[10px] text-gray-200 font-mono">{c}</span>)}
                </div>
            </div>
            <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#69F0AE] uppercase w-24 text-right">Vật liệu ::</span>
                <div className="flex flex-wrap gap-1">
                    {hint.materials.map(c => <span key={c} className="bg-white/5 border border-white/10 px-2 py-0.5 rounded text-[10px] text-gray-200 font-mono">{c}</span>)}
                </div>
            </div>
            <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#69F0AE] uppercase w-24 text-right">Hình khối ::</span>
                <div className="flex flex-wrap gap-1">
                    {hint.shapes.map(c => <span key={c} className="bg-white/5 border border-white/10 px-2 py-0.5 rounded text-[10px] text-gray-200 font-mono">{c}</span>)}
                </div>
            </div>
        </div>
      </div>

      {/* Background Grid Accent */}
      <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#00C853] blur-[50px] opacity-10 pointer-events-none"></div>
    </div>
  );
};

export default FengShuiHints;
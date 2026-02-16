import React from 'react';
import { FengShuiElement, UserProfile } from '../types';

interface FengShuiFormProps {
  profile: UserProfile;
  setProfile: (p: UserProfile) => void;
  onSubmit: () => void;
  loading: boolean;
}

const FengShuiForm: React.FC<FengShuiFormProps> = ({ profile, setProfile, onSubmit, loading }) => {
  const handleChange = (field: keyof UserProfile, value: any) => {
    setProfile({ ...profile, [field]: value });
  };

  const isValid = profile.dob && profile.element;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
           <div className="flex justify-between items-end mb-2">
             <label className="text-sm font-bold text-[#00E676] font-tech tracking-wider uppercase">
               <span className="mr-2">02</span> NGÀY SINH GIA CHỦ
             </label>
           </div>
          <div className="relative group">
            <input
              type="date"
              value={profile.dob}
              onChange={(e) => handleChange('dob', e.target.value)}
              className="w-full bg-[#050b14] border border-gray-700 rounded-lg px-4 py-3 text-[#00E676] focus:border-[#00C853] focus:ring-1 focus:ring-[#00C853] outline-none transition-all font-mono shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)]"
            />
            {/* Corner accent */}
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#00E676] opacity-50 group-hover:opacity-100"></div>
          </div>
        </div>
        <div>
          <div className="flex justify-between items-end mb-2">
             <label className="text-sm font-bold text-[#00E676] font-tech tracking-wider uppercase">
               <span className="mr-2">03</span> BẢN MỆNH / NGŨ HÀNH
             </label>
           </div>
          <div className="relative group">
            <select
              value={profile.element}
              onChange={(e) => handleChange('element', e.target.value as FengShuiElement)}
              className="w-full bg-[#050b14] border border-gray-700 rounded-lg px-4 py-3 text-[#00E676] focus:border-[#00C853] focus:ring-1 focus:ring-[#00C853] outline-none transition-all appearance-none font-mono shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)]"
            >
              <option value="">-- CHỌN --</option>
              {Object.values(FengShuiElement).map((el) => (
                <option key={el} value={el}>{el}</option>
              ))}
            </select>
             <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-4 h-4 text-[#00C853]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
             </div>
          </div>
        </div>
      </div>

      <button
        onClick={onSubmit}
        disabled={loading || !isValid}
        className={`
          relative w-full py-5 overflow-hidden group rounded-lg font-tech font-bold text-lg tracking-widest uppercase transition-all
          ${loading || !isValid 
            ? 'bg-gray-800 border border-gray-700 text-gray-500 cursor-not-allowed' 
            : 'bg-[#00C853]/10 border border-[#00C853] text-[#00E676] hover:bg-[#00C853] hover:text-[#050b14] shadow-[0_0_20px_rgba(0,200,83,0.2)] hover:shadow-[0_0_40px_rgba(0,200,83,0.6)]'
          }
        `}
      >
        {loading ? (
           <span className="flex items-center justify-center gap-3">
             <span className="w-2 h-2 bg-[#00E676] animate-ping"></span>
             ĐANG XỬ LÝ DỮ LIỆU...
           </span>
        ) : (
          <>
            <span className="relative z-10 flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              KHỞI TẠO KIẾN TRÚC SƯ AI
            </span>
            {/* Button Shine Effect */}
            <div className="absolute top-0 -left-full w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg] group-hover:animate-shine" />
          </>
        )}
      </button>
    </div>
  );
};

export default FengShuiForm;
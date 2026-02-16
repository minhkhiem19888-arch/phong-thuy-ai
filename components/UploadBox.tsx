import React, { useCallback, useState } from 'react';

interface UploadBoxProps {
  onImageSelected: (base64: string) => void;
  selectedImage: string | null;
}

const UploadBox: React.FC<UploadBoxProps> = ({ onImageSelected, selectedImage }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          onImageSelected(e.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  return (
    <div className="w-full mb-8 group">
      <div className="flex justify-between items-end mb-2">
         <label className="text-sm font-bold text-[#00E676] font-tech tracking-wider uppercase">
           <span className="mr-2">01</span> DỮ LIỆU ĐẦU VÀO
         </label>
         <span className="text-[10px] text-gray-500 font-mono">ĐỊNH DẠNG HỖ TRỢ: V4</span>
      </div>

      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        className={`
          relative w-full h-64 border rounded-xl overflow-hidden transition-all duration-300
          ${isDragging 
            ? 'border-[#00E676] bg-[#00C853]/10 shadow-[0_0_20px_rgba(0,200,83,0.3)]' 
            : 'border-gray-700 bg-[#081A1F]/50 hover:border-[#00E676] hover:bg-[#081A1F]/80'
          }
          ${selectedImage ? 'border-[#00E676]/50' : ''}
        `}
      >
        {/* HUD Corners */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00E676] z-20"></div>
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#00E676] z-20"></div>
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#00E676] z-20"></div>
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#00E676] z-20"></div>

        {/* Scanning Effect when file is present or dragging */}
        {(selectedImage || isDragging) && <div className="scan-line"></div>}

        <input
          type="file"
          accept="image/*"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-30"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              handleFile(e.target.files[0]);
            }
          }}
        />
        
        {selectedImage ? (
          <div className="relative w-full h-full group">
            <img src={selectedImage} alt="Uploaded" className="w-full h-full object-cover opacity-80 group-hover:opacity-40 transition-opacity" />
            <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10">
              <span className="text-[#00E676] font-tech font-bold bg-black/70 px-4 py-2 rounded border border-[#00E676] uppercase">THAY ĐỔI ẢNH</span>
            </div>
            {/* Grid overlay on image */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,0,0.1)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full">
            <div className={`w-16 h-16 rounded-full border-2 flex items-center justify-center mb-4 transition-all duration-500 ${isDragging ? 'border-[#00E676] scale-110 shadow-[0_0_15px_#00E676]' : 'border-gray-600 group-hover:border-[#00E676] group-hover:shadow-[0_0_10px_rgba(0,200,83,0.3)]'}`}>
              <svg className={`w-8 h-8 transition-colors ${isDragging ? 'text-[#00E676]' : 'text-gray-500 group-hover:text-[#00E676]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0l-4 4m4-4v12" />
              </svg>
            </div>
            <p className="text-gray-300 font-medium font-tech tracking-wide uppercase">KÉO THẢ HOẶC CHỌN ẢNH</p>
            <p className="text-xs text-[#00C853] mt-2 font-mono">[ HỖ TRỢ: JPG, PNG, WEBP ]</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadBox;
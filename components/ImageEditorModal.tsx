import React, { useState } from 'react';
import { GeneratedImage } from '../types';

interface ImageEditorModalProps {
  image: GeneratedImage;
  onClose: () => void;
  onConfirm: (prompt: string) => void;
  loading: boolean;
}

const ImageEditorModal: React.FC<ImageEditorModalProps> = ({ image, onClose, onConfirm, loading }) => {
  const [prompt, setPrompt] = useState('');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#0B1C2D] border border-gray-700 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-gray-700 flex justify-between items-center">
          <h3 className="text-xl font-bold text-white">Chỉnh sửa AI (Gemini Flash)</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white">✕</button>
        </div>
        
        <div className="p-6 flex flex-col md:flex-row gap-6">
          <div className="w-full md:w-1/2">
             <img src={image.url} className="w-full rounded-lg border border-gray-600" alt="Original" />
          </div>
          <div className="w-full md:w-1/2 flex flex-col">
            <label className="text-sm text-gray-300 mb-2">Nhập yêu cầu chỉnh sửa:</label>
            <textarea 
               value={prompt}
               onChange={(e) => setPrompt(e.target.value)}
               placeholder="Ví dụ: Thêm cây xanh trước nhà, đổi màu sơn sang trắng, thêm giàn hoa giấy..."
               className="w-full h-32 bg-[#081A1F] border border-gray-600 rounded-lg p-3 text-white focus:border-[#00C853] outline-none resize-none mb-4"
            />
            <div className="mt-auto flex justify-end gap-3">
              <button onClick={onClose} className="px-4 py-2 rounded-lg text-gray-300 hover:bg-white/10">Huỷ</button>
              <button 
                onClick={() => onConfirm(prompt)}
                disabled={loading || !prompt.trim()}
                className="px-6 py-2 rounded-lg bg-[#00C853] text-[#0B1C2D] font-bold hover:bg-[#00E676] disabled:opacity-50"
              >
                {loading ? 'Đang sửa...' : 'Thực hiện'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageEditorModal;

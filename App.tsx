import React, { useState, useEffect } from 'react';
import { FengShuiElement, GeneratedImage, UserProfile } from './types';
import UploadBox from './components/UploadBox';
import FengShuiForm from './components/FengShuiForm';
import ResultsGrid from './components/ResultsGrid';
import FengShuiHints from './components/FengShuiHints';
import ImageEditorModal from './components/ImageEditorModal';
import { generateFacades, editImageWithPrompt } from './services/geminiService';

const App: React.FC = () => {
  const [landImage, setLandImage] = useState<string | null>(null);
  const [profile, setProfile] = useState<UserProfile>({ dob: '', element: '' as any });
  const [results, setResults] = useState<GeneratedImage[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingLogs, setLoadingLogs] = useState<string[]>([]);
  const [compareList, setCompareList] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Edit State
  const [editingImage, setEditingImage] = useState<GeneratedImage | null>(null);
  const [editLoading, setEditLoading] = useState(false);

  // View Modal State
  const [viewImage, setViewImage] = useState<GeneratedImage | null>(null);

  // Fake logs effect (Việt hoá)
  useEffect(() => {
    if (loading) {
        setLoadingLogs([]);
        const steps = [
            "Đang kết nối API Gemini Vision...",
            "Phân tích địa hình và bối cảnh...",
            "Giải mã ma trận phong thuỷ...",
            `Áp dụng tham số mệnh: ${profile.element || 'Không xác định'}...`,
            "Khởi tạo các biến thể kiến trúc...",
            "Render ánh sáng và vật liệu...",
            "Hoàn tất xuất dữ liệu..."
        ];
        let i = 0;
        const interval = setInterval(() => {
            if (i < steps.length) {
                setLoadingLogs(prev => [...prev, `[HỆ_THỐNG] ${steps[i]}`]);
                i++;
            } else {
                clearInterval(interval);
            }
        }, 2500); // Spread out over time
        return () => clearInterval(interval);
    }
  }, [loading, profile.element]);

  const handleGenerate = async () => {
    if (!landImage || !profile.element || !profile.dob) {
      setError("Vui lòng nhập đầy đủ thông tin và tải ảnh lên.");
      return;
    }
    setError(null);
    setLoading(true);
    setResults([]); 

    try {
      const imgs = await generateFacades(landImage, profile.element as FengShuiElement, profile.dob);
      setResults(imgs);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Có lỗi xảy ra khi tạo ảnh. Vui lòng kiểm tra API Key.");
    } finally {
      setLoading(false);
    }
  };

  const handleEditConfirm = async (prompt: string) => {
    if (!editingImage) return;
    setEditLoading(true);
    try {
        const newUrl = await editImageWithPrompt(editingImage.url, prompt);
        const newImage: GeneratedImage = {
            id: `edit-${Date.now()}`,
            title: `ĐIỀU CHỈNH: ${prompt.substring(0, 10)}...`,
            prompt: prompt,
            url: newUrl
        };
        setResults([newImage, ...results]);
        setEditingImage(null);
    } catch (e) {
        alert("Lỗi khi chỉnh sửa ảnh");
    } finally {
        setEditLoading(false);
    }
  };

  const toggleCompare = (id: string) => {
    if (compareList.includes(id)) {
      setCompareList(compareList.filter(i => i !== id));
    } else {
      if (compareList.length < 2) {
        setCompareList([...compareList, id]);
      } else {
        setCompareList([compareList[1], id]);
      }
    }
  };

  return (
    <div className="relative min-h-screen bg-[#050b14] text-white selection:bg-[#00C853] selection:text-black">
      {/* Background Elements */}
      <div className="fixed inset-0 bg-tech-grid pointer-events-none z-0 opacity-40"></div>
      <div className="fixed top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(0,200,83,0.15),transparent_70%)] pointer-events-none z-0"></div>

      <div className="relative z-10 p-4 md:p-8">
        {/* Header */}
        <header className="max-w-7xl mx-auto mb-12 flex flex-col md:flex-row items-center justify-between border-b border-[#00C853]/20 pb-6">
          <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-6xl font-black mb-2 neon-text text-white tracking-tighter uppercase">
                KHIÊM <span className="text-[#00E676] hover-glitch inline-block">DESIGN</span>
              </h1>
              <p className="text-[#00C853] text-sm md:text-base font-mono tracking-widest uppercase">
                // Hệ Thống Kiến Tạo Mặt Tiền Thông Minh
              </p>
          </div>
          <div className="mt-4 md:mt-0 flex gap-4">
              <div className="px-4 py-2 border border-[#00C853]/30 rounded bg-[#00C853]/5 font-mono text-xs text-[#00E676]">
                  TRẠNG THÁI: <span className="animate-pulse">SẴN SÀNG</span>
              </div>
              <div className="px-4 py-2 border border-[#00C853]/30 rounded bg-[#00C853]/5 font-mono text-xs text-[#00E676]">
                  MÔ HÌNH: GEMINI-2.5-FLASH
              </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: Input */}
            <div className="lg:col-span-4 space-y-8">
            <div className="glass-panel p-6 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                <UploadBox 
                onImageSelected={setLandImage} 
                selectedImage={landImage} 
                />
                
                <FengShuiForm 
                profile={profile} 
                setProfile={setProfile} 
                onSubmit={handleGenerate} 
                loading={loading}
                />

                {error && (
                <div className="mt-4 p-3 bg-red-900/20 border border-red-500 text-red-400 text-xs font-mono">
                    [LỖI] {error}
                </div>
                )}
            </div>

            {(profile.element || results.length > 0) && (
                <FengShuiHints element={profile.element as FengShuiElement} />
            )}
            </div>

            {/* Right Column: Results */}
            <div className="lg:col-span-8">
                {/* Empty State */}
                {results.length === 0 && !loading && (
                    <div className="h-full flex flex-col items-center justify-center border border-dashed border-gray-800 bg-[#050b14]/50 rounded-2xl p-12 min-h-[500px] relative overflow-hidden">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,200,83,0.05),transparent)]"></div>
                        <div className="w-32 h-32 rounded-full border border-[#00C853]/20 flex items-center justify-center animate-[spin_10s_linear_infinite]">
                            <div className="w-24 h-24 rounded-full border border-[#00C853]/40 border-t-transparent animate-[spin_3s_linear_infinite_reverse]"></div>
                        </div>
                        <p className="text-gray-500 font-tech mt-8 tracking-widest text-sm uppercase">Đang chờ dữ liệu đầu vào...</p>
                    </div>
                )}

                {/* Loading State - Terminal Style */}
                {loading && (
                    <div className="h-full flex flex-col items-center justify-center min-h-[500px] bg-black border border-[#00C853]/50 rounded-xl p-8 font-mono relative overflow-hidden">
                         <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,255,0,0.05)_50%)] bg-[size:100%_4px] pointer-events-none"></div>
                         <div className="w-full max-w-md">
                            <div className="flex justify-between border-b border-[#00C853] mb-4 pb-2">
                                <span className="text-[#00E676] text-xs">NHẬT_KÝ_HỆ_THỐNG</span>
                                <span className="text-[#00E676] text-xs animate-pulse">ĐANG THỰC THI...</span>
                            </div>
                            <div className="space-y-2 h-64 overflow-hidden flex flex-col justify-end">
                                {loadingLogs.map((log, i) => (
                                    <p key={i} className="text-xs text-[#00C853] opacity-80">> {log}</p>
                                ))}
                                <p className="text-xs text-[#00E676] animate-pulse">> _</p>
                            </div>
                            <div className="w-full bg-gray-900 h-1 mt-4 rounded-full overflow-hidden">
                                <div className="h-full bg-[#00E676] animate-progress-bar"></div>
                            </div>
                         </div>
                    </div>
                )}

                <ResultsGrid 
                    results={results} 
                    onView={setViewImage} 
                    onEdit={setEditingImage}
                    selectedForCompare={compareList}
                    toggleCompare={toggleCompare}
                />
            </div>

        </main>
      </div>

      {/* Compare Floating Bar */}
      {compareList.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#050b14]/90 backdrop-blur border border-[#00E676] px-6 py-4 rounded-none shadow-[0_0_30px_rgba(0,200,83,0.4)] flex items-center gap-6 z-40 clip-path-polygon">
          <div className="flex flex-col">
             <span className="text-[#00E676] text-[10px] font-mono tracking-wider">SO SÁNH</span>
             <span className="text-white font-bold font-tech">{compareList.length} / 2 PHƯƠNG ÁN</span>
          </div>
          {compareList.length === 2 && (
            <button 
              onClick={() => setViewImage({ id: 'compare', url: '', title: 'CHẾ ĐỘ SO SÁNH', prompt: '' })}
              className="bg-[#00C853] hover:bg-[#00E676] text-black font-bold px-6 py-2 rounded-sm font-tech tracking-wider transition-all hover:shadow-[0_0_15px_#00E676]"
            >
              BẮT ĐẦU SO SÁNH
            </button>
          )}
          <button onClick={() => setCompareList([])} className="text-gray-500 hover:text-white text-xs font-mono uppercase border-b border-transparent hover:border-white transition-all">Xoá danh sách</button>
        </div>
      )}

      {/* Image Editor Modal */}
      {editingImage && (
        <ImageEditorModal 
          image={editingImage} 
          onClose={() => setEditingImage(null)} 
          onConfirm={handleEditConfirm}
          loading={editLoading}
        />
      )}

      {/* Lightbox / Compare Modal */}
      {viewImage && (
        <div className="fixed inset-0 z-50 bg-[#050b14]/95 backdrop-blur-md flex items-center justify-center p-4" onClick={() => setViewImage(null)}>
          <button className="absolute top-8 right-8 text-[#00E676] hover:text-white p-2 border border-[#00E676] rounded-full hover:bg-[#00E676] hover:text-black transition-all z-50">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          
          <div className="w-full max-w-7xl h-full flex flex-col items-center justify-center relative" onClick={(e) => e.stopPropagation()}>
             {/* Modal Grid Background */}
             <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none"></div>

             {viewImage.id === 'compare' ? (
               <div className="grid grid-cols-2 gap-4 w-full h-full p-4 md:p-12">
                 {results.filter(r => compareList.includes(r.id)).map(r => (
                   <div key={r.id} className="relative h-full overflow-hidden rounded-xl border border-[#00C853]/30 bg-black">
                     <img src={r.url} className="w-full h-full object-contain" alt={r.title} />
                     <div className="absolute bottom-0 inset-x-0 bg-black/70 border-t border-[#00C853] p-4">
                        <h3 className="text-[#00E676] font-bold font-tech">{r.title}</h3>
                     </div>
                   </div>
                 ))}
               </div>
             ) : (
               <div className="relative max-w-5xl w-full">
                  <div className="absolute -inset-1 bg-gradient-to-r from-[#00C853] to-blue-500 rounded-lg blur opacity-20"></div>
                  <img src={viewImage.url} className="relative w-full max-h-[80vh] object-contain rounded-lg border border-[#00C853]/20 shadow-2xl" alt={viewImage.title} />
                  <div className="mt-6 flex justify-between items-end border-l-4 border-[#00E676] pl-4 bg-black/40 p-4 rounded-r-lg">
                    <div>
                        <h3 className="text-2xl font-bold text-white font-tech">{viewImage.title}</h3>
                        <p className="text-gray-400 mt-1 font-mono text-sm max-w-2xl">{viewImage.prompt}</p>
                    </div>
                    <button 
                        onClick={() => {
                            const link = document.createElement('a');
                            link.href = viewImage.url;
                            link.download = `phong-thuy-ai-${viewImage.id}.jpg`;
                            link.click();
                        }}
                        className="px-6 py-2 bg-[#00C853] text-black font-bold font-tech hover:bg-[#00E676]"
                    >
                        TẢI ẢNH CHẤT LƯỢNG CAO
                    </button>
                  </div>
               </div>
             )}
          </div>
        </div>
      )}
      
      {/* CSS for custom animations in this component specifically if needed, or rely on global CSS */}
      <style>{`
        @keyframes progress-bar {
            0% { width: 0%; }
            100% { width: 100%; }
        }
        .animate-progress-bar {
            animation: progress-bar 15s ease-out forwards;
        }
        @keyframes shine {
            100% { left: 125%; }
        }
        .animate-shine {
            animation: shine 1s;
        }
      `}</style>
    </div>
  );
};

export default App;
import { FengShuiElement, FengShuiSuggestion } from './types';

export const COLORS = {
  primary: '#00C853',
  primaryBright: '#00E676',
  accent: '#69F0AE',
  dark1: '#0B1C2D',
  dark2: '#081A1F',
  text: '#FFFFFF',
  textSec: '#E0E0E0',
  textDim: '#B0BEC5',
};

export const ELEMENT_SUGGESTIONS: Record<FengShuiElement, FengShuiSuggestion> = {
  [FengShuiElement.KIM]: {
    colors: ['Trắng', 'Xám bạc', 'Vàng kim'],
    materials: ['Kim loại', 'Kính', 'Đá cẩm thạch trắng'],
    shapes: ['Mái vòm', 'Cổng cong', 'Chi tiết tròn'],
    description: 'Gia chủ mệnh Kim hợp với tông màu sáng, ánh kim. Nên sử dụng vật liệu kim loại và kính để tạo cảm giác sang trọng, hiện đại.',
  },
  [FengShuiElement.MOC]: {
    colors: ['Xanh lá', 'Nâu gỗ', 'Xanh ngọc'],
    materials: ['Gỗ tự nhiên', 'Lam gỗ', 'Đá xanh', 'Cây xanh'],
    shapes: ['Hình chữ nhật đứng', 'Lam dọc', 'Cột trụ'],
    description: 'Mệnh Mộc ưu tiên không gian xanh, vật liệu gỗ và các tông màu tự nhiên. Thiết kế nên tích hợp nhiều bồn cây và lam chắn nắng.',
  },
  [FengShuiElement.THUY]: {
    colors: ['Xanh dương', 'Đen', 'Trắng (Kim sinh Thuỷ)'],
    materials: ['Kính', 'Hồ nước', 'Đá đen', 'Gương'],
    shapes: ['Đường lượn sóng', 'Hình khối tự do', 'Bể cảnh'],
    description: 'Mệnh Thuỷ hợp với thiết kế mềm mại, sử dụng nhiều kính và yếu tố nước. Màu xanh dương hoặc đen tạo chiều sâu và sự tĩnh tại.',
  },
  [FengShuiElement.HOA]: {
    colors: ['Đỏ', 'Cam', 'Tím', 'Xanh lá (Mộc sinh Hoả)'],
    materials: ['Gạch nung', 'Đá tổ ong', 'Ngói đỏ', 'Đèn ấm'],
    shapes: ['Mái nhọn', 'Hình tam giác', 'Khối chéo'],
    description: 'Gia chủ mệnh Hoả cần sự năng động. Điểm nhấn màu nóng (đỏ, cam) hoặc gạch nung sẽ kích hoạt vượng khí. Tránh quá nhiều màu đen.',
  },
  [FengShuiElement.THO]: {
    colors: ['Vàng đất', 'Nâu', 'Đỏ (Hoả sinh Thổ)'],
    materials: ['Gạch', 'Gốm', 'Đá tự nhiên', 'Bê tông'],
    shapes: ['Hình vuông', 'Khối chữ nhật ngang', 'Mái bằng'],
    description: 'Mệnh Thổ hợp với sự vững chãi, tone màu đất ấm áp. Vật liệu thô mộc như đá, bê tông trần hoặc gạch gốm là lựa chọn tốt.',
  },
};

import { GoogleGenAI } from "@google/genai";
import { FengShuiElement, GeneratedImage } from "../types";
import { ELEMENT_SUGGESTIONS } from "../constants";

// Initialize Gemini Client
// NOTE: In a production app, this should be called from the server-side Next.js API route.
// For this demo SPA, we call it directly if the key is present.
const apiKey = process.env.API_KEY || '';
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateFacades = async (
  base64Image: string,
  element: FengShuiElement,
  dob: string
): Promise<GeneratedImage[]> => {
  if (!ai) {
    throw new Error("API Key is missing. Please configure process.env.API_KEY.");
  }

  const suggestion = ELEMENT_SUGGESTIONS[element];
  const basePrompt = `
    Thiết kế mặt tiền nhà phố 4 tầng tại Việt Nam dựa trên hình ảnh khung cảnh mảnh đất/nhà hiện trạng được cung cấp.
    Yêu cầu bắt buộc:
    - Giữ nguyên góc chụp và bối cảnh xung quanh của ảnh gốc, chỉ thay đổi kiến trúc ngôi nhà/mảnh đất.
    - Phong cách hiện đại, phù hợp đô thị Việt Nam.
    - Cao độ 4 tầng rõ ràng.
    - Ánh sáng ban ngày tự nhiên, render chân thực (photorealistic), không có chữ hay watermark.
    - Tích hợp yếu tố phong thuỷ cho mệnh ${element}:
      + Màu sắc chủ đạo/nhấn: ${suggestion.colors.join(', ')}.
      + Vật liệu: ${suggestion.materials.join(', ')}.
      + Hình khối: ${suggestion.shapes.join(', ')}.
  `;

  // Define 4 variations
  const variations = [
    {
      id: 'v1',
      title: 'Phương án 1: Hiện đại & Tối giản',
      desc: 'Tập trung vào mảng khối đơn giản, nhiều kính, không gian mở.',
      style: 'Minimalist modern facade, large glass windows, clean lines.',
    },
    {
      id: 'v2',
      title: 'Phương án 2: Xanh & Sinh thái',
      desc: 'Nhiều cây xanh ban công, lam gỗ/bê tông chắn nắng.',
      style: 'Eco-friendly facade, vertical gardens, wooden louvers, biophilic design.',
    },
    {
      id: 'v3',
      title: 'Phương án 3: Sang trọng & Cá tính',
      desc: 'Sử dụng vật liệu cao cấp, đá ốp, ánh sáng nghệ thuật.',
      style: 'Luxury facade, stone cladding, premium materials, bold geometric shapes.',
    },
    {
      id: 'v4',
      title: 'Phương án 4: Á Đông đương đại',
      desc: 'Kết hợp nét truyền thống (mái, gạch) với hình khối hiện đại.',
      style: 'Contemporary Asian fusion, traditional brick or tile accents, warm tones.',
    },
  ];

  // We will generate these in parallel to save time
  const promises = variations.map(async (v, index) => {
    try {
      // Clean base64 string
      const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');
      
      const fullPrompt = `${basePrompt}
      Biến thể ${index + 1}: ${v.desc}
      Style keyword: ${v.style}
      Make it look like a high-end architectural visualization.`;

      // Use gemini-2.5-flash-image for generation (using the image as input)
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image', // Or gemini-3-pro-image-preview if available and needed for higher quality
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: 'image/jpeg', // Assuming jpeg for simplicity, or detect from base64 header
                data: cleanBase64
              }
            },
            { text: fullPrompt }
          ]
        },
        config: {
          // Adjust config for image generation if needed
          // Note: Standard generateContent with image output logic
          // Since gemini-2.5-flash-image returns image in response parts
        }
      });

      // Extract image
      let imageUrl = '';
      const parts = response.candidates?.[0]?.content?.parts;
      if (parts) {
        for (const part of parts) {
          if (part.inlineData && part.inlineData.data) {
            imageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
            break;
          }
        }
      }

      // If no image returned (fallback text?), throw error
      if (!imageUrl) {
         // Fallback for demo if model only returns text description
         // In a real scenario, we'd ensure the model is an image generation model
         throw new Error("No image generated.");
      }

      return {
        id: v.id,
        title: v.title,
        prompt: v.desc,
        url: imageUrl,
      };
    } catch (error) {
      console.error(`Error generating variation ${v.id}:`, error);
      // Return a placeholder or failed state
      return {
        id: v.id,
        title: v.title,
        prompt: v.desc,
        url: 'https://picsum.photos/800/600?grayscale', // Error placeholder
      };
    }
  });

  return await Promise.all(promises);
};

export const editImageWithPrompt = async (base64Image: string, prompt: string): Promise<string> => {
  if (!ai) return base64Image;

  const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
            {
                inlineData: {
                    mimeType: 'image/jpeg',
                    data: cleanBase64
                }
            },
            { text: `Edit this image: ${prompt}. Keep the main structure but apply the changes.` }
        ]
      }
    });

    const parts = response.candidates?.[0]?.content?.parts;
    if (parts) {
        for (const part of parts) {
          if (part.inlineData && part.inlineData.data) {
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
          }
        }
    }
    return base64Image;
  } catch (e) {
    console.error("Edit failed", e);
    throw e;
  }
};

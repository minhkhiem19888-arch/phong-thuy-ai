export enum FengShuiElement {
  KIM = 'Kim',
  MOC = 'Mộc',
  THUY = 'Thuỷ',
  HOA = 'Hoả',
  THO = 'Thổ',
}

export interface UserProfile {
  dob: string;
  element: FengShuiElement | '';
}

export interface GeneratedImage {
  id: string;
  url: string; // Base64 or URL
  prompt: string;
  title: string;
}

export interface FengShuiSuggestion {
  colors: string[];
  materials: string[];
  shapes: string[];
  description: string;
}

// Cosmic object interfaces
interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface SavedPalette extends CosmicObject {
  type: 'palettes';
  metadata: {
    colors: string[];
    harmony_type: HarmonyType;
    base_color: string;
    description?: string;
    tags?: string[];
  };
}

// Color harmony types
export type HarmonyType = 
  | 'complementary'
  | 'analogous'
  | 'triadic'
  | 'tetradic'
  | 'split-complementary'
  | 'monochromatic';

// Color representation
export interface HSLColor {
  h: number; // 0-360
  s: number; // 0-100
  l: number; // 0-100
}

export interface RGBColor {
  r: number; // 0-255
  g: number; // 0-255
  b: number; // 0-255
}

// Palette interface
export interface ColorPalette {
  colors: string[]; // Hex colors
  harmonyType: HarmonyType;
  baseColor: string;
}

// Export formats
export type ExportFormat = 'json' | 'css' | 'tailwind' | 'scss' | 'swift';

// Contrast ratio result
export interface ContrastResult {
  ratio: number;
  aa: boolean;
  aaa: boolean;
}

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}
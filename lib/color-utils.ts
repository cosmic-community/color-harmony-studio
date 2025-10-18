import { HSLColor, RGBColor, HarmonyType, ContrastResult } from '@/types';

// Convert hex to HSL
export function hexToHSL(hex: string): HSLColor {
  // Remove # if present
  hex = hex.replace('#', '');
  
  const r = parseInt(hex.substring(0, 2), 16) / 255;
  const g = parseInt(hex.substring(2, 4), 16) / 255;
  const b = parseInt(hex.substring(4, 6), 16) / 255;
  
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }
  
  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

// Convert HSL to hex
export function hslToHex(hsl: HSLColor): string {
  const h = hsl.h / 360;
  const s = hsl.s / 100;
  const l = hsl.l / 100;
  
  let r, g, b;
  
  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };
    
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }
  
  const toHex = (x: number) => {
    const hex = Math.round(x * 255).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };
  
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

// Generate color harmony
export function generateHarmony(baseHex: string, type: HarmonyType): string[] {
  const baseHSL = hexToHSL(baseHex);
  const colors: string[] = [baseHex];
  
  switch (type) {
    case 'complementary':
      colors.push(hslToHex({ ...baseHSL, h: (baseHSL.h + 180) % 360 }));
      break;
      
    case 'analogous':
      colors.push(hslToHex({ ...baseHSL, h: (baseHSL.h + 30) % 360 }));
      colors.push(hslToHex({ ...baseHSL, h: (baseHSL.h - 30 + 360) % 360 }));
      break;
      
    case 'triadic':
      colors.push(hslToHex({ ...baseHSL, h: (baseHSL.h + 120) % 360 }));
      colors.push(hslToHex({ ...baseHSL, h: (baseHSL.h + 240) % 360 }));
      break;
      
    case 'tetradic':
      colors.push(hslToHex({ ...baseHSL, h: (baseHSL.h + 90) % 360 }));
      colors.push(hslToHex({ ...baseHSL, h: (baseHSL.h + 180) % 360 }));
      colors.push(hslToHex({ ...baseHSL, h: (baseHSL.h + 270) % 360 }));
      break;
      
    case 'split-complementary':
      colors.push(hslToHex({ ...baseHSL, h: (baseHSL.h + 150) % 360 }));
      colors.push(hslToHex({ ...baseHSL, h: (baseHSL.h + 210) % 360 }));
      break;
      
    case 'monochromatic':
      colors.push(hslToHex({ ...baseHSL, l: Math.min(baseHSL.l + 20, 90) }));
      colors.push(hslToHex({ ...baseHSL, l: Math.max(baseHSL.l - 20, 10) }));
      colors.push(hslToHex({ ...baseHSL, s: Math.max(baseHSL.s - 20, 10) }));
      colors.push(hslToHex({ ...baseHSL, s: Math.min(baseHSL.s + 20, 100) }));
      break;
  }
  
  return colors;
}

// Calculate contrast ratio
export function getContrastRatio(hex1: string, hex2: string): ContrastResult {
  const getLuminance = (hex: string): number => {
    const rgb = {
      r: parseInt(hex.substring(1, 3), 16) / 255,
      g: parseInt(hex.substring(3, 5), 16) / 255,
      b: parseInt(hex.substring(5, 7), 16) / 255,
    };
    
    const channel = (val: number) => {
      return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
    };
    
    return 0.2126 * channel(rgb.r) + 0.7152 * channel(rgb.g) + 0.0722 * channel(rgb.b);
  };
  
  const lum1 = getLuminance(hex1);
  const lum2 = getLuminance(hex2);
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  
  const ratio = (lighter + 0.05) / (darker + 0.05);
  
  return {
    ratio: Math.round(ratio * 100) / 100,
    aa: ratio >= 4.5,
    aaa: ratio >= 7
  };
}

// Copy to clipboard
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Failed to copy:', err);
    return false;
  }
}

// Generate random color
export function randomColor(): string {
  const h = Math.floor(Math.random() * 360);
  const s = Math.floor(Math.random() * 40) + 60; // 60-100
  const l = Math.floor(Math.random() * 30) + 40; // 40-70
  return hslToHex({ h, s, l });
}
import { ExportFormat } from '@/types';

export function exportPalette(colors: string[], format: ExportFormat, name: string = 'palette'): string {
  switch (format) {
    case 'json':
      return JSON.stringify({ name, colors }, null, 2);
      
    case 'css':
      return colors.map((color, i) => `--color-${i + 1}: ${color};`).join('\n');
      
    case 'tailwind':
      const tailwindConfig = colors.reduce((acc, color, i) => {
        acc[`color-${i + 1}`] = color;
        return acc;
      }, {} as Record<string, string>);
      
      return `module.exports = {
  theme: {
    extend: {
      colors: ${JSON.stringify(tailwindConfig, null, 8)}
    }
  }
}`;
      
    case 'scss':
      return colors.map((color, i) => `$color-${i + 1}: ${color};`).join('\n');
      
    case 'swift':
      return colors.map((color, i) => {
        const hex = color.replace('#', '');
        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);
        return `static let color${i + 1} = UIColor(red: ${r}/255, green: ${g}/255, blue: ${b}/255, alpha: 1)`;
      }).join('\n');
      
    default:
      return '';
  }
}

export function downloadFile(content: string, filename: string, mimeType: string = 'text/plain') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
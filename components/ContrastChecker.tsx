'use client'

import { getContrastRatio } from '@/lib/color-utils'

interface ContrastCheckerProps {
  colors: string[];
}

export default function ContrastChecker({ colors }: ContrastCheckerProps) {
  if (colors.length < 2) return null;
  
  // Check contrast between first color and others
  const baseColor = colors[0];
  
  if (!baseColor) return null;
  
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">Contrast Checker</h2>
      
      <div className="space-y-3">
        {colors.slice(1).map((color, index) => {
          const contrast = getContrastRatio(baseColor, color);
          
          return (
            <div key={index} className="border border-gray-200 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div
                    className="w-8 h-8 rounded"
                    style={{ backgroundColor: baseColor }}
                  />
                  <span className="text-gray-400">vs</span>
                  <div
                    className="w-8 h-8 rounded"
                    style={{ backgroundColor: color }}
                  />
                </div>
                <span className="font-mono text-sm font-medium">
                  {contrast.ratio}:1
                </span>
              </div>
              
              <div className="flex gap-2 text-xs">
                <span
                  className={`px-2 py-1 rounded ${
                    contrast.aa
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {contrast.aa ? '✓' : '✗'} AA
                </span>
                <span
                  className={`px-2 py-1 rounded ${
                    contrast.aaa
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {contrast.aaa ? '✓' : '✗'} AAA
                </span>
              </div>
            </div>
          );
        })}
      </div>
      
      <p className="text-xs text-gray-500 mt-4">
        WCAG requires 4.5:1 for AA and 7:1 for AAA compliance
      </p>
    </div>
  )
}
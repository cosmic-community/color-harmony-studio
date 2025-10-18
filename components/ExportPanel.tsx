'use client'

import { useState } from 'react'
import { ExportFormat, HarmonyType } from '@/types'
import { exportPalette, downloadFile } from '@/lib/export-utils'
import { copyToClipboard } from '@/lib/color-utils'

interface ExportPanelProps {
  colors: string[];
  baseColor: string;
  harmonyType: HarmonyType;
}

const exportFormats: { value: ExportFormat; label: string; extension: string }[] = [
  { value: 'json', label: 'JSON', extension: 'json' },
  { value: 'css', label: 'CSS Variables', extension: 'css' },
  { value: 'tailwind', label: 'Tailwind Config', extension: 'js' },
  { value: 'scss', label: 'SCSS Variables', extension: 'scss' },
  { value: 'swift', label: 'Swift (UIColor)', extension: 'swift' },
];

export default function ExportPanel({ colors, baseColor, harmonyType }: ExportPanelProps) {
  const [selectedFormat, setSelectedFormat] = useState<ExportFormat>('json')
  const [copied, setCopied] = useState(false)
  
  const exportedCode = exportPalette(colors, selectedFormat, harmonyType);
  
  const handleCopy = async () => {
    const success = await copyToClipboard(exportedCode);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }
  
  const handleDownload = () => {
    const format = exportFormats.find(f => f.value === selectedFormat);
    if (!format) return;
    
    const filename = `palette-${Date.now()}.${format.extension}`;
    downloadFile(exportedCode, filename);
  }
  
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">Export Palette</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Format
          </label>
          <select
            value={selectedFormat}
            onChange={(e) => setSelectedFormat(e.target.value as ExportFormat)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {exportFormats.map((format) => (
              <option key={format.value} value={format.value}>
                {format.label}
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">
              Code
            </label>
            <button
              onClick={handleCopy}
              className="text-sm text-primary hover:text-primary-dark"
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-xs font-mono max-h-64">
            {exportedCode}
          </pre>
        </div>
        
        <button
          onClick={handleDownload}
          className="w-full px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors duration-200"
        >
          Download File
        </button>
      </div>
    </div>
  )
}
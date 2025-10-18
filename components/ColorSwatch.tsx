'use client'

import { useState } from 'react'
import { copyToClipboard } from '@/lib/color-utils'

interface ColorSwatchProps {
  color: string;
  index: number;
}

export default function ColorSwatch({ color, index }: ColorSwatchProps) {
  const [copied, setCopied] = useState(false)
  
  const handleCopy = async () => {
    const success = await copyToClipboard(color);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }
  
  // Determine text color based on background lightness
  const textColor = parseInt(color.slice(1), 16) > 0xffffff / 2 ? '#000000' : '#FFFFFF';
  
  return (
    <button
      onClick={handleCopy}
      className="color-swatch relative group"
      style={{ backgroundColor: color }}
    >
      <div
        className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{ color: textColor }}
      >
        <div className="bg-black bg-opacity-50 px-4 py-2 rounded-lg">
          <p className="font-mono text-sm text-white">
            {copied ? 'Copied!' : color}
          </p>
        </div>
      </div>
    </button>
  )
}
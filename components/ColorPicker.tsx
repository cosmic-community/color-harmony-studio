'use client'

import { useState, useEffect } from 'react'
import { hexToHSL, hslToHex } from '@/lib/color-utils'

interface ColorPickerProps {
  color: string;
  onChange: (color: string) => void;
}

export default function ColorPicker({ color, onChange }: ColorPickerProps) {
  const [hsl, setHsl] = useState(hexToHSL(color))
  
  useEffect(() => {
    setHsl(hexToHSL(color));
  }, [color])
  
  const handleHSLChange = (key: 'h' | 's' | 'l', value: number) => {
    const newHsl = { ...hsl, [key]: value };
    setHsl(newHsl);
    onChange(hslToHex(newHsl));
  }
  
  return (
    <div className="space-y-4">
      <div
        className="w-full h-32 rounded-lg border-4 border-gray-200"
        style={{ backgroundColor: color }}
      />
      
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Hue: {hsl.h}°
          </label>
          <input
            type="range"
            min="0"
            max="360"
            value={hsl.h}
            onChange={(e) => handleHSLChange('h', parseInt(e.target.value))}
            className="w-full"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Saturation: {hsl.s}%
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={hsl.s}
            onChange={(e) => handleHSLChange('s', parseInt(e.target.value))}
            className="w-full"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Lightness: {hsl.l}%
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={hsl.l}
            onChange={(e) => handleHSLChange('l', parseInt(e.target.value))}
            className="w-full"
          />
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Hex Color
        </label>
        <input
          type="text"
          value={color}
          onChange={(e) => {
            const value = e.target.value;
            if (/^#[0-9A-Fa-f]{6}$/.test(value)) {
              onChange(value);
            }
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          placeholder="#000000"
        />
      </div>
    </div>
  )
}
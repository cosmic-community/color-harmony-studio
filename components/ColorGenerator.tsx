'use client'

import { useState, useEffect } from 'react'
import ColorPicker from '@/components/ColorPicker'
import ColorSwatch from '@/components/ColorSwatch'
import HarmonySelector from '@/components/HarmonySelector'
import ExportPanel from '@/components/ExportPanel'
import SavedPalettes from '@/components/SavedPalettes'
import SavePaletteModal from '@/components/SavePaletteModal'
import ContrastChecker from '@/components/ContrastChecker'
import { HarmonyType } from '@/types'
import { generateHarmony, randomColor } from '@/lib/color-utils'

export default function ColorGenerator() {
  const [baseColor, setBaseColor] = useState('#6366F1')
  const [harmonyType, setHarmonyType] = useState<HarmonyType>('complementary')
  const [palette, setPalette] = useState<string[]>([])
  const [showSaveModal, setShowSaveModal] = useState(false)
  const [recentColors, setRecentColors] = useState<string[]>([])
  
  useEffect(() => {
    const colors = generateHarmony(baseColor, harmonyType);
    setPalette(colors);
  }, [baseColor, harmonyType])
  
  const handleColorChange = (color: string) => {
    setBaseColor(color);
    
    // Add to recent colors (max 10)
    setRecentColors(prev => {
      const updated = [color, ...prev.filter(c => c !== color)];
      return updated.slice(0, 10);
    });
  }
  
  const handleRandomize = () => {
    const newColor = randomColor();
    handleColorChange(newColor);
  }
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Controls */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Base Color</h2>
            <ColorPicker
              color={baseColor}
              onChange={handleColorChange}
            />
            <button
              onClick={handleRandomize}
              className="w-full mt-4 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors duration-200"
            >
              Random Color
            </button>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Harmony Type</h2>
            <HarmonySelector
              selected={harmonyType}
              onChange={setHarmonyType}
            />
          </div>
          
          {recentColors.length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">Recent Colors</h2>
              <div className="grid grid-cols-5 gap-2">
                {recentColors.map((color, index) => (
                  <button
                    key={index}
                    onClick={() => handleColorChange(color)}
                    className="color-swatch-sm"
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
        
        {/* Middle Column - Palette Display */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Generated Palette</h2>
              <button
                onClick={() => setShowSaveModal(true)}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors duration-200 text-sm"
              >
                Save Palette
              </button>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {palette.map((color, index) => (
                <ColorSwatch
                  key={index}
                  color={color}
                  index={index}
                />
              ))}
            </div>
          </div>
          
          <ContrastChecker colors={palette} />
        </div>
        
        {/* Right Column - Export & Saved */}
        <div className="space-y-6">
          <ExportPanel
            colors={palette}
            baseColor={baseColor}
            harmonyType={harmonyType}
          />
          
          <SavedPalettes onLoadPalette={(colors, harmony, base) => {
            setPalette(colors);
            setHarmonyType(harmony);
            setBaseColor(base);
          }} />
        </div>
      </div>
      
      {showSaveModal && (
        <SavePaletteModal
          colors={palette}
          harmonyType={harmonyType}
          baseColor={baseColor}
          onClose={() => setShowSaveModal(false)}
          onSaved={() => {
            setShowSaveModal(false);
          }}
        />
      )}
    </div>
  )
}
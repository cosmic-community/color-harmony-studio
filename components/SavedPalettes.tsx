'use client'

import { useState, useEffect } from 'react'
import { SavedPalette, HarmonyType } from '@/types'

interface SavedPalettesProps {
  onLoadPalette: (colors: string[], harmonyType: HarmonyType, baseColor: string) => void;
}

export default function SavedPalettes({ onLoadPalette }: SavedPalettesProps) {
  const [palettes, setPalettes] = useState<SavedPalette[]>([])
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    fetchPalettes();
  }, [])
  
  const fetchPalettes = async () => {
    try {
      const response = await fetch('/api/palettes');
      const data = await response.json();
      setPalettes(data.palettes || []);
    } catch (error) {
      console.error('Error fetching palettes:', error);
    } finally {
      setLoading(false);
    }
  }
  
  const handleDelete = async (id: string) => {
    if (!confirm('Delete this palette?')) return;
    
    try {
      await fetch(`/api/palettes?id=${id}`, { method: 'DELETE' });
      await fetchPalettes();
    } catch (error) {
      console.error('Error deleting palette:', error);
    }
  }
  
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Saved Palettes</h2>
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }
  
  if (palettes.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Saved Palettes</h2>
        <p className="text-gray-500">No saved palettes yet</p>
      </div>
    );
  }
  
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">Saved Palettes</h2>
      
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {palettes.map((palette) => (
          <div
            key={palette.id}
            className="border border-gray-200 rounded-lg p-4 hover:border-primary transition-colors duration-200"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium">{palette.title}</h3>
              <button
                onClick={() => handleDelete(palette.id)}
                className="text-red-500 hover:text-red-700 text-sm"
              >
                Delete
              </button>
            </div>
            
            <div className="flex gap-2 mb-2">
              {palette.metadata.colors.map((color, index) => (
                <div
                  key={index}
                  className="w-8 h-8 rounded"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
            
            <button
              onClick={() => onLoadPalette(
                palette.metadata.colors,
                palette.metadata.harmony_type,
                palette.metadata.base_color
              )}
              className="w-full mt-2 px-3 py-1 bg-gray-100 hover:bg-gray-200 text-sm rounded transition-colors duration-200"
            >
              Load Palette
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
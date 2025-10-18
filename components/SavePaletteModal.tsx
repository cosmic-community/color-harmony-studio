'use client'

import { useState } from 'react'
import { HarmonyType } from '@/types'

interface SavePaletteModalProps {
  colors: string[];
  harmonyType: HarmonyType;
  baseColor: string;
  onClose: () => void;
  onSaved: () => void;
}

export default function SavePaletteModal({
  colors,
  harmonyType,
  baseColor,
  onClose,
  onSaved
}: SavePaletteModalProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tags, setTags] = useState('')
  const [saving, setSaving] = useState(false)
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      const response = await fetch('/api/palettes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          colors,
          harmonyType,
          baseColor,
          description,
          tags: tags.split(',').map(t => t.trim()).filter(Boolean)
        })
      });
      
      if (response.ok) {
        onSaved();
      }
    } catch (error) {
      console.error('Error saving palette:', error);
    } finally {
      setSaving(false);
    }
  }
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <h2 className="text-2xl font-bold mb-4">Save Palette</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Palette Name *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="My Beautiful Palette"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Optional notes about this palette"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tags (comma-separated)
            </label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="vibrant, warm, summer"
            />
          </div>
          
          <div className="flex gap-2 mb-2">
            {colors.map((color, index) => (
              <div
                key={index}
                className="flex-1 h-12 rounded"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || !title}
              className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? 'Saving...' : 'Save Palette'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
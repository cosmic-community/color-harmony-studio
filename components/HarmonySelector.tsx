'use client'

import { HarmonyType } from '@/types'

interface HarmonySelectorProps {
  selected: HarmonyType;
  onChange: (type: HarmonyType) => void;
}

const harmonyTypes: { value: HarmonyType; label: string; description: string }[] = [
  { value: 'complementary', label: 'Complementary', description: 'Opposite colors (180°)' },
  { value: 'analogous', label: 'Analogous', description: 'Adjacent colors (±30°)' },
  { value: 'triadic', label: 'Triadic', description: 'Evenly spaced (120°)' },
  { value: 'tetradic', label: 'Tetradic', description: 'Two complementary pairs' },
  { value: 'split-complementary', label: 'Split-Complementary', description: 'Base + adjacent to complement' },
  { value: 'monochromatic', label: 'Monochromatic', description: 'Variations of one hue' },
];

export default function HarmonySelector({ selected, onChange }: HarmonySelectorProps) {
  return (
    <div className="space-y-2">
      {harmonyTypes.map((harmony) => (
        <button
          key={harmony.value}
          onClick={() => onChange(harmony.value)}
          className={`w-full text-left px-4 py-3 rounded-lg transition-colors duration-200 ${
            selected === harmony.value
              ? 'bg-primary text-white'
              : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
          }`}
        >
          <div className="font-medium">{harmony.label}</div>
          <div className={`text-sm ${selected === harmony.value ? 'text-white opacity-90' : 'text-gray-600'}`}>
            {harmony.description}
          </div>
        </button>
      ))}
    </div>
  )
}
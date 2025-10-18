# Color Harmony Studio

![App Preview](https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1200&h=300&fit=crop&auto=format)

A powerful color palette generator that creates harmonious color schemes based on color theory principles. Generate, preview, and export color palettes in multiple formats with built-in accessibility tools and palette management powered by Cosmic CMS.

## Features

- 🎨 **Multiple Harmony Types**: Complementary, analogous, triadic, tetradic, split-complementary, and monochromatic schemes
- 🎯 **Advanced Color Picker**: Interactive HSL color picker with precise control
- 👁️ **Real-Time Preview**: Instant visual feedback as you adjust colors
- 📤 **Multiple Export Formats**: JSON, CSS variables, Tailwind config, SCSS, Swift
- 💾 **Palette Management**: Save and retrieve palettes using Cosmic CMS
- ♿ **Accessibility Tools**: Contrast checker and color blindness simulation
- 📋 **Copy to Clipboard**: Quick copy for individual colors or entire palettes
- 🕐 **Color History**: Track recently used colors
- 🌓 **Dark Mode Support**: Beautiful interface in light and dark themes
- 📱 **Responsive Design**: Works seamlessly on all devices

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=68f28318cfa067083f8f9c72&clone_repository=68f37543a8c41dcd66871182)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> No content model prompt provided - app built from existing content structure

### Code Generation Prompt

> Build a color palette generator that creates harmonious color schemes with export functionality

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript with strict type checking
- **Styling**: Tailwind CSS
- **CMS**: Cosmic for palette storage
- **Color Processing**: Custom color theory algorithms
- **State Management**: React hooks
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account and bucket
- Git for version control

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd color-harmony-studio
```

2. Install dependencies:
```bash
bun install
```

3. Set up environment variables:

Create a `.env.local` file in the root directory:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Cosmic SDK Examples

### Fetching Saved Palettes

```typescript
import { cosmic } from '@/lib/cosmic'

// Get all palettes
const response = await cosmic.objects
  .find({ type: 'palettes' })
  .props(['id', 'title', 'slug', 'metadata'])

const palettes = response.objects

// Get single palette
const palette = await cosmic.objects
  .findOne({ type: 'palettes', slug: 'sunset-vibes' })
  .props(['id', 'title', 'metadata'])
```

### Saving a Palette

```typescript
await cosmic.objects.insertOne({
  title: 'Sunset Vibes',
  type: 'palettes',
  metadata: {
    colors: ['#FF6B6B', '#FFE66D', '#4ECDC4', '#45B7D1', '#96CEB4'],
    harmony_type: 'analogous',
    base_color: '#FF6B6B'
  }
})
```

### Deleting a Palette

```typescript
await cosmic.objects.deleteOne('palette-id')
```

## Cosmic CMS Integration

This application uses Cosmic CMS to store and manage color palettes. The content model includes:

### Palette Object Type

- **Title**: Name of the palette
- **Slug**: URL-friendly identifier
- **Metadata**:
  - `colors` (array): Hex color codes in the palette
  - `harmony_type` (select): Type of color harmony used
  - `base_color` (text): The starting color for generation
  - `description` (textarea): Optional notes about the palette
  - `tags` (array): Keywords for categorization

## Color Theory

The generator implements several color harmony rules:

- **Complementary**: Colors opposite on the color wheel (180°)
- **Analogous**: Colors adjacent on the wheel (±30°)
- **Triadic**: Three colors evenly spaced (120° apart)
- **Tetradic**: Four colors in two complementary pairs
- **Split-Complementary**: Base color + two colors adjacent to complement
- **Monochromatic**: Variations in lightness/saturation of one hue

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
   - `COSMIC_WRITE_KEY`
4. Deploy!

### Deploy to Netlify

1. Push your code to GitHub
2. Import your repository in Netlify
3. Set build command: `bun run build`
4. Set publish directory: `.next`
5. Add environment variables
6. Deploy!

## Environment Variables

Set these in your deployment platform:

- `COSMIC_BUCKET_SLUG`: Your Cosmic bucket slug
- `COSMIC_READ_KEY`: Your Cosmic read key
- `COSMIC_WRITE_KEY`: Your Cosmic write key (for saving palettes)

## Usage Tips

1. **Start with a Base Color**: Choose your primary color using the color picker
2. **Select Harmony Type**: Pick a harmony rule that fits your design needs
3. **Fine-Tune**: Adjust individual colors by clicking on swatches
4. **Check Contrast**: Use the accessibility checker for text readability
5. **Save Your Work**: Store palettes in Cosmic for future reference
6. **Export**: Download in your preferred format for immediate use

## License

MIT License - feel free to use this project for personal or commercial purposes.

<!-- README_END -->
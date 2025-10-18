import { createBucketClient } from '@cosmicjs/sdk'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Helper function for error checking
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

// Fetch all saved palettes
export async function getSavedPalettes() {
  try {
    const response = await cosmic.objects
      .find({ type: 'palettes' })
      .props(['id', 'title', 'slug', 'metadata', 'created_at']);
    
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch palettes');
  }
}

// Get single palette by slug
export async function getPaletteBySlug(slug: string) {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'palettes', slug })
      .props(['id', 'title', 'slug', 'metadata']);
    
    return response.object;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch palette');
  }
}

// Save a new palette
export async function savePalette(data: {
  title: string;
  colors: string[];
  harmonyType: string;
  baseColor: string;
  description?: string;
  tags?: string[];
}) {
  try {
    const response = await cosmic.objects.insertOne({
      title: data.title,
      type: 'palettes',
      metadata: {
        colors: data.colors,
        harmony_type: data.harmonyType,
        base_color: data.baseColor,
        description: data.description || '',
        tags: data.tags || []
      }
    });
    
    return response.object;
  } catch (error) {
    console.error('Error saving palette:', error);
    throw new Error('Failed to save palette');
  }
}

// Delete a palette
export async function deletePalette(id: string) {
  try {
    await cosmic.objects.deleteOne(id);
    return true;
  } catch (error) {
    console.error('Error deleting palette:', error);
    throw new Error('Failed to delete palette');
  }
}
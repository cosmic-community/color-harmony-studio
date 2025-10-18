import { NextRequest, NextResponse } from 'next/server'
import { getSavedPalettes, savePalette, deletePalette } from '@/lib/cosmic'

export async function GET() {
  try {
    const palettes = await getSavedPalettes();
    return NextResponse.json({ palettes });
  } catch (error) {
    console.error('Error fetching palettes:', error);
    return NextResponse.json(
      { error: 'Failed to fetch palettes' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    
    if (!data.title || !data.colors || !data.harmonyType || !data.baseColor) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    const palette = await savePalette(data);
    return NextResponse.json({ palette }, { status: 201 });
  } catch (error) {
    console.error('Error saving palette:', error);
    return NextResponse.json(
      { error: 'Failed to save palette' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json(
        { error: 'Palette ID required' },
        { status: 400 }
      );
    }
    
    await deletePalette(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting palette:', error);
    return NextResponse.json(
      { error: 'Failed to delete palette' },
      { status: 500 }
    );
  }
}
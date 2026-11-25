import { NextResponse } from 'next/server';
import JournalEntry from '@/models/JournalEntry';
import connectDB from '@/lib/db';
import { FavoriteToggleSchema } from '@/lib/validations/journal';

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    
    const body = await request.json();
    
    // Validate request body
    const validation = FavoriteToggleSchema.safeParse(body);
    
    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid favorite toggle data', details: validation.error },
        { status: 400 }
      );
    }
    
    const entry = await JournalEntry.findByIdAndUpdate(
      params.id,
      { $set: { isFavorite: validation.data.isFavorite } },
      { new: true }
    );
    
    if (!entry) {
      return NextResponse.json(
        { success: false, error: 'Journal entry not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      entry,
    });
  } catch (error) {
    console.error('Error toggling favorite:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to toggle favorite' },
      { status: 500 }
    );
  }
}

// Legacy POST endpoint for backward compatibility
export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    
    const entry = await JournalEntry.findById(params.id);
    
    if (!entry) {
      return NextResponse.json(
        { success: false, error: 'Journal entry not found' },
        { status: 404 }
      );
    }
    
    entry.isFavorite = !entry.isFavorite;
    await entry.save();
    
    return NextResponse.json({
      success: true,
      entry,
    });
  } catch (error) {
    console.error('Error toggling favorite:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to toggle favorite' },
      { status: 500 }
    );
  }
}

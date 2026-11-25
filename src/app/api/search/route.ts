import { NextResponse } from 'next/server';
import JournalEntry from '@/models/JournalEntry';
import connectDB from '@/lib/db';

export async function GET(request: Request) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    const userId = searchParams.get('userId');
    
    if (!query || !userId) {
      return NextResponse.json(
        { success: false, error: 'Query and userId are required' },
        { status: 400 }
      );
    }
    
    const searchRegex = new RegExp(query, 'i');
    
    const entries = await JournalEntry.find({
      userId,
      $or: [
        { 'topic.title': searchRegex },
        { 'topic.category': searchRegex },
        { 'creativeConnection.concept': searchRegex },
        { tags: searchRegex },
        { 'voiceReflection.transcript': searchRegex },
      ],
    }).sort({ date: -1 }).limit(20);
    
    return NextResponse.json({
      success: true,
      entries,
      count: entries.length,
    });
  } catch (error) {
    console.error('Error searching journal entries:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to search journal entries' },
      { status: 500 }
    );
  }
}
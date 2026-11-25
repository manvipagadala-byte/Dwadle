import { NextResponse } from 'next/server';
import JournalEntry from '@/models/JournalEntry';
import connectDB from '@/lib/db';
import { CreateJournalEntrySchema, JournalQuerySchema } from '@/lib/validations/journal';

export async function GET(request: Request) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    
    // Parse and validate query parameters
    const queryValidation = JournalQuerySchema.safeParse({
      category: searchParams.get('category') || undefined,
      mood: searchParams.get('mood') || undefined,
      favorites: searchParams.get('favorites') || undefined,
      tags: searchParams.get('tags') || undefined,
      sortBy: searchParams.get('sortBy') || 'newest',
      search: searchParams.get('search') || undefined,
    });

    if (!queryValidation.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid query parameters', details: queryValidation.error },
        { status: 400 }
      );
    }

    const { category, mood, favorites, tags, sortBy, search } = queryValidation.data;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    
    // Build query
    const query: any = {};
    
    if (category) {
      query['topic.category'] = category;
    }
    
    if (mood) {
      query.mood = mood;
    }
    
    if (favorites === 'true') {
      query.isFavorite = true;
    }
    
    if (tags) {
      const tagArray = tags.split(',').map(t => t.trim());
      query.tags = { $in: tagArray };
    }
    
    if (search) {
      query.$or = [
        { 'topic.title': { $regex: search, $options: 'i' } },
        { 'topic.subtitle': { $regex: search, $options: 'i' } },
        { reflection: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } },
        { 'topic.wikipedia.pageTitle': { $regex: search, $options: 'i' } },
      ];
    }
    
    // Build sort
    let sort: any = {};
    switch (sortBy) {
      case 'newest':
        sort = { date: -1 };
        break;
      case 'oldest':
        sort = { date: 1 };
        break;
      case 'mostTime':
        sort = { timeSpentLearning: -1 };
        break;
      case 'alphabetical':
        sort = { 'topic.title': 1 };
        break;
      default:
        sort = { date: -1 };
    }
    
    const entries = await JournalEntry.find(query)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit);
    
    const total = await JournalEntry.countDocuments(query);
    
    return NextResponse.json({
      success: true,
      entries,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching journal entries:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch journal entries' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();
    
    const body = await request.json();
    
    // Validate request body
    const validation = CreateJournalEntrySchema.safeParse(body);
    
    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid journal entry data', details: validation.error },
        { status: 400 }
      );
    }
    
    const entry = new JournalEntry(validation.data);
    await entry.save();
    
    return NextResponse.json({
      success: true,
      entry,
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating journal entry:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create journal entry' },
      { status: 500 }
    );
  }
}

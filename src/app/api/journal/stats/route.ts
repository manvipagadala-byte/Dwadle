import { NextResponse } from 'next/server';
import JournalEntry from '@/models/JournalEntry';
import connectDB from '@/lib/db';

export async function GET(request: Request) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    
    // Build query
    const query: any = {};
    if (userId) {
      query.userId = userId;
    }
    
    // Get total entries
    const totalEntries = await JournalEntry.countDocuments(query);
    
    // Get favorites count
    const favoritesCount = await JournalEntry.countDocuments({
      ...query,
      isFavorite: true,
    });
    
    // Get all entries for calculations
    const entries = await JournalEntry.find(query);
    
    // Calculate average reflection length
    const averageReflectionLength = entries.length > 0
      ? entries.reduce((sum, entry) => sum + entry.reflection.length, 0) / entries.length
      : 0;
    
    // Get unique categories
    const categories = new Set(entries.map(entry => entry.topic.category));
    const categoriesExplored = Array.from(categories);
    
    // Calculate total hours learned
    const totalMinutesLearned = entries.reduce((sum, entry) => sum + (entry.timeSpentLearning || 0), 0);
    const totalHoursLearned = totalMinutesLearned / 60;
    
    // Get entries by mood
    const moodDistribution = entries.reduce((acc, entry) => {
      if (entry.mood) {
        acc[entry.mood] = (acc[entry.mood] || 0) + 1;
      }
      return acc;
    }, {} as Record<string, number>);
    
    // Get entries by category
    const categoryDistribution = entries.reduce((acc, entry) => {
      const category = entry.topic.category;
      acc[category] = (acc[category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    // Get most recent entry date
    const mostRecentEntry = entries.length > 0
      ? entries.reduce((latest, entry) => 
          new Date(entry.date) > new Date(latest.date) ? entry : latest
        ).date
      : null;
    
    // Get current streak (consecutive days with entries)
    const currentStreak = await calculateCurrentStreak(query);
    
    return NextResponse.json({
      success: true,
      stats: {
        totalEntries,
        favoritesCount,
        averageReflectionLength: Math.round(averageReflectionLength),
        categoriesExplored,
        totalHoursLearned: Math.round(totalHoursLearned * 10) / 10,
        moodDistribution,
        categoryDistribution,
        mostRecentEntry,
        currentStreak,
      },
    });
  } catch (error) {
    console.error('Error fetching journal stats:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch journal stats' },
      { status: 500 }
    );
  }
}

async function calculateCurrentStreak(query: any): Promise<number> {
  try {
    const entries = await JournalEntry.find(query)
      .sort({ date: -1 })
      .limit(365); // Check last year
    
    if (entries.length === 0) return 0;
    
    let streak = 0;
    let currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);
    
    const entryDates = entries.map(entry => {
      const date = new Date(entry.date);
      date.setHours(0, 0, 0, 0);
      return date;
    });
    
    // Check if there's an entry today or yesterday
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    const hasToday = entryDates.some(date => date.getTime() === today.getTime());
    const hasYesterday = entryDates.some(date => date.getTime() === yesterday.getTime());
    
    if (!hasToday && !hasYesterday) return 0;
    
    // Start counting from the most recent entry
    let checkDate = hasToday ? today : yesterday;
    streak = 1;
    
    while (true) {
      checkDate.setDate(checkDate.getDate() - 1);
      const hasEntry = entryDates.some(date => date.getTime() === checkDate.getTime());
      
      if (hasEntry) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  } catch (error) {
    console.error('Error calculating streak:', error);
    return 0;
  }
}

import { NextResponse } from 'next/server';
import Settings from '@/models/Settings';
import JournalEntry from '@/models/JournalEntry';
import connectDB from '@/lib/db';

export async function GET(request: Request) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    
    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'userId is required' },
        { status: 400 }
      );
    }
    
    // Get or create user settings
    let settings = await Settings.findOne({ userId });
    
    if (!settings) {
      // Calculate analytics from journal entries
      const entries = await JournalEntry.find({ userId }).sort({ date: 1 });
      
      const categories = new Set(entries.map(e => e.topic.category));
      const totalReadingTime = entries.reduce((sum, e) => sum + e.readingTime, 0);
      
      // Calculate streaks
      const sortedDates = entries.map(e => new Date(e.date).toDateString()).sort();
      let currentStreak = 0;
      let longestStreak = 0;
      let tempStreak = 0;
      
      const today = new Date().toDateString();
      const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toDateString();
      
      for (let i = 0; i < sortedDates.length; i++) {
        if (i === 0) {
          tempStreak = 1;
        } else {
          const prevDate = new Date(sortedDates[i - 1]);
          const currDate = new Date(sortedDates[i]);
          const diffDays = Math.floor((currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24));
          
          if (diffDays === 1) {
            tempStreak++;
          } else {
            longestStreak = Math.max(longestStreak, tempStreak);
            tempStreak = 1;
          }
        }
      }
      
      longestStreak = Math.max(longestStreak, tempStreak);
      
      // Check if current streak is active
      if (sortedDates.length > 0) {
        const lastDate = sortedDates[sortedDates.length - 1];
        const lastDateObj = new Date(lastDate);
        const todayObj = new Date();
        const diffDays = Math.floor((todayObj.getTime() - lastDateObj.getTime()) / (1000 * 60 * 60 * 24));
        
        if (diffDays <= 1) {
          currentStreak = tempStreak;
        }
      }
      
      // Create learning calendar
      const learningCalendar = entries.map(entry => ({
        date: entry.date,
        completed: true,
        topic: entry.topic.title,
      }));
      
      // Find favorite category
      const categoryCount: Record<string, number> = {};
      entries.forEach(entry => {
        const cat = entry.topic.category;
        categoryCount[cat] = (categoryCount[cat] || 0) + 1;
      });
      
      let favoriteCategory = '';
      let maxCount = 0;
      Object.entries(categoryCount).forEach(([cat, count]) => {
        if (count > maxCount) {
          maxCount = count;
          favoriteCategory = cat;
        }
      });
      
      settings = new Settings({
        userId,
        analytics: {
          currentStreak,
          longestStreak,
          topicsExplored: entries.length,
          categoriesExplored: Array.from(categories),
          hoursSpentLearning: totalReadingTime / 60, // Convert minutes to hours
          favoriteCategory,
          learningCalendar,
        },
      });
      
      await settings.save();
    }
    
    return NextResponse.json({
      success: true,
      analytics: settings.analytics,
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch analytics' },
      { status: 500 }
    );
  }
}
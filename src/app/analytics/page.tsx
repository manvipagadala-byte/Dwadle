'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay } from 'date-fns';

interface CalendarEntry {
  date: Date;
  topic: string;
  category: string;
}

export default function AnalyticsPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [calendarEntries, setCalendarEntries] = useState<CalendarEntry[]>([]);

  // Load journal entries from localStorage
  useEffect(() => {
    const savedEntries = localStorage.getItem('journalEntries');
    if (savedEntries) {
      const entries = JSON.parse(savedEntries);
      const calendarData: CalendarEntry[] = entries.map((entry: any) => ({
        date: new Date(entry.date),
        topic: entry.topic.title,
        category: entry.topic.category,
      }));
      setCalendarEntries(calendarData);
    }
  }, []);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const getEntryForDay = (date: Date) => {
    return calendarEntries.find(entry => isSameDay(entry.date, date));
  };

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-stone-900 mb-2">Learning Calendar</h1>
        <p className="text-stone-600">Your daily learning journey at a glance.</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <CalendarIcon className="h-5 w-5 text-teal-500" />
              {format(currentDate, 'MMMM yyyy')}
            </CardTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={previousMonth}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={goToToday}>
                Today
              </Button>
              <Button variant="outline" size="sm" onClick={nextMonth}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2 mb-4">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div key={day} className="text-center text-sm font-medium text-muted-foreground">
                {day}
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-7 gap-2">
            {daysInMonth.map((date) => {
              const entry = getEntryForDay(date);
              const isToday = isSameDay(date, new Date());
              
              return (
                <div
                  key={date.toISOString()}
                  className={`
                    aspect-square rounded-lg p-2 text-xs transition-all
                    ${isToday ? 'ring-2 ring-teal-500' : ''}
                    ${entry 
                      ? 'bg-teal-50 border-2 border-teal-200 hover:border-teal-400 cursor-pointer' 
                      : 'bg-stone-50 border border-stone-200'
                    }
                  `}
                  title={entry ? `${entry.topic} (${entry.category})` : 'No learning this day'}
                >
                  <div className="font-medium text-stone-700 mb-1">
                    {format(date, 'd')}
                  </div>
                  {entry && (
                    <div className="truncate text-stone-600">
                      {entry.topic}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {calendarEntries.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <p>No learning entries yet. Start your journey by completing your first journal entry!</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

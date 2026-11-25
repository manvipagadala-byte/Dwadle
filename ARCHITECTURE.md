# Curiosity Engine - System Architecture

## 1. System Architecture Overview

The Curiosity Engine is a full-stack web application following a modern client-server architecture with a focus on modularity, scalability, and maintainability.

```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend                             │
│  ┌───────────────────────────────────────────────────────┐  │
│  │           Next.js 15 (App Router)                      │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │  │
│  │  │   Pages     │  │ Components  │  │    Hooks    │    │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘    │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │  │
│  │  │   Services  │  │    Types    │  │    Utils    │    │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘    │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP/REST
                              │
┌─────────────────────────────────────────────────────────────┐
│                         Backend                              │
│  ┌───────────────────────────────────────────────────────┐  │
│  │           Next.js API Routes                           │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │  │
│  │  │   Auth      │  │   Topics    │  │   Journal   │    │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘    │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │  │
│  │  │  Analytics  │  │   Search    │  │   Settings  │    │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘    │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ Mongoose ODM
                              │
┌─────────────────────────────────────────────────────────────┐
│                       Database                               │
│                    MongoDB Atlas                             │
│  ┌──────────┐  ┌──────────────┐  ┌──────────┐  ┌────────┐ │
│  │  Users   │  │ JournalEntries│  │ Topics  │  │Settings│ │
│  └──────────┘  └──────────────┘  └──────────┘  └────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ External APIs
                              │
┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────────┐
│  Gemini   │  │ Wikipedia│  │ Wikimedia│  │ Browser API │
│   API     │  │   API    │  │  Images  │  │ Speech Rec  │
└──────────┘  └──────────┘  └──────────┘  └─────────────┘
```

## 2. Technology Stack Justification

### Frontend Framework: Next.js 15
**Why:** Next.js 15 provides the best balance of performance, developer experience, and production readiness.
- App Router for improved routing and layouts
- Server Components for optimal performance
- Built-in API routes for backend functionality
- Excellent TypeScript support
- Strong community and long-term viability

**Trade-offs considered:**
- Create React App: Less opinionated, requires more setup
- Vite: Fast but lacks built-in backend
- Nuxt.js: Vue-based, smaller ecosystem

### UI Library: shadcn/ui + Tailwind CSS
**Why:** shadcn/ui provides beautiful, accessible components built on Radix UI primitives with Tailwind CSS styling.
- Copy-paste components (full ownership)
- Highly customizable
- Excellent accessibility out of the box
- Modern, clean design system
- Strong TypeScript support

**Trade-offs considered:**
- Material-UI: Heavy bundle size, opinionated design
- Chakra UI: Good but less flexible than shadcn/ui
- Mantine: Excellent but larger learning curve

### Animation: Framer Motion
**Why:** Framer Motion is the most popular and capable animation library for React.
- Declarative API
- Excellent performance
- Built-in gestures
- Easy to implement complex animations

### State Management: React Query (TanStack Query)
**Why:** React Query excels at server state management, caching, and synchronization.
- Automatic caching and revalidation
- Optimistic updates
- Background refetching
- Excellent TypeScript support

**Trade-offs considered:**
- Redux: Overkill for this use case
- Zustand: Good but React Query better for server state
- Jotai: Atomic state, not ideal for server data

### Database: MongoDB Atlas
**Why:** MongoDB's flexible schema is perfect for diverse journal entries and topics.
- Easy to evolve schema
- Excellent cloud hosting (Atlas)
- Great for content-heavy applications
- Strong TypeScript support with Mongoose

**Trade-offs considered:**
- PostgreSQL: More rigid schema, excellent for relational data
- SQLite: Great for local, less ideal for production cloud

### AI API: Gemini API
**Why:** Gemini provides excellent text generation with good pricing and performance.
- Strong creative writing capabilities
- Competitive pricing
- Good context window
- Fast response times

**Trade-offs considered:**
- GPT-4: More expensive, rate limits
- Claude: Excellent but higher cost
- Open-source models: More complex to host

## 3. Database Schema Design

### Users Collection
```typescript
{
  _id: ObjectId;
  email: string (unique, indexed);
  name: string;
  createdAt: Date;
  updatedAt: Date;
  settings: {
    theme: 'light' | 'dark' | 'auto';
    dailyReminder: boolean;
    reminderTime: string;
    language: string;
  };
  preferences: {
    favoriteCategories: string[];
    difficulty: 'beginner' | 'intermediate' | 'advanced';
  };
}
```

### JournalEntries Collection
```typescript
{
  _id: ObjectId;
  userId: ObjectId (indexed);
  date: Date (indexed);
  topic: {
    title: string;
    category: string;
    difficulty: string;
    readingTime: number;
    explanation: string;
    whyItMatters: string;
    quote: string;
    wikipediaUrl: string;
    imageUrl: string;
    videoUrl?: string;
  };
  creativeConnection: {
    concept: string;
    category: string;
    userReflection: string;
  };
  creationChallenge: {
    type: string;
    description: string;
    userResponse: string;
  };
  voiceReflection?: {
    transcript: string;
    audioUrl?: string;
  };
  tags: string[];
  isFavorite: boolean (indexed);
  readingTime: number; // in minutes
  createdAt: Date;
  updatedAt: Date;
}
```

### Topics Collection
```typescript
{
  _id: ObjectId;
  title: string (unique, indexed);
  category: string;
  difficulty: string;
  explanation: string;
  whyItMatters: string;
  quote: string;
  wikipediaUrl: string;
  imageUrl: string;
  videoUrl?: string;
  generatedAt: Date;
  usedCount: number;
  lastUsedAt: Date;
}
```

### Settings Collection
```typescript
{
  _id: ObjectId;
  userId: ObjectId (unique, indexed);
  analytics: {
    currentStreak: number;
    longestStreak: number;
    topicsExplored: number;
    categoriesExplored: string[];
    hoursSpentLearning: number;
    favoriteCategory: string;
    learningCalendar: {
      date: Date;
      completed: boolean;
      topic: string;
    }[];
  };
  createdAt: Date;
  updatedAt: Date;
}
```

## 4. API Design

### REST API Endpoints

#### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

#### Topics
- `GET /api/topics/daily` - Get today's topic
- `POST /api/topics/generate` - Generate new topic (admin)
- `GET /api/topics/history` - Get topic history
- `GET /api/topics/:id` - Get specific topic

#### Creative Connection
- `POST /api/connection/generate` - Generate creative connection
- `GET /api/connection/random` - Get random connection concept

#### Creation Challenges
- `GET /api/challenges/random` - Get random challenge
- `POST /api/challenges/complete` - Complete challenge

#### Journal
- `POST /api/journal` - Create journal entry
- `GET /api/journal` - Get all journal entries (paginated)
- `GET /api/journal/:id` - Get specific journal entry
- `PUT /api/journal/:id` - Update journal entry
- `DELETE /api/journal/:id` - Delete journal entry
- `POST /api/journal/:id/favorite` - Toggle favorite
- `POST /api/journal/:id/voice` - Upload voice reflection

#### Search
- `GET /api/search?q=query` - Search journal entries
- `GET /api/search/topics?q=query` - Search topics
- `GET /api/search/suggestions?q=query` - Get search suggestions

#### Analytics
- `GET /api/analytics` - Get user analytics
- `GET /api/analytics/streak` - Get streak information
- `GET /api/analytics/calendar` - Get learning calendar
- `GET /api/analytics/categories` - Get category breakdown

#### Settings
- `GET /api/settings` - Get user settings
- `PUT /api/settings` - Update user settings
- `PUT /api/settings/preferences` - Update preferences

## 5. Component Architecture

### Page Components (App Router)
```
app/
├── layout.tsx          # Root layout with theme provider
├── page.tsx            # Home page (daily topic)
├── journal/
│   ├── page.tsx        # Journal list
│   ├── [id]/page.tsx   # Journal detail
│   └── new/page.tsx    # Create new entry
├── analytics/
│   └── page.tsx        # Analytics dashboard
├── search/
│   └── page.tsx        # Search page
└── settings/
    └── page.tsx        # Settings page
```

### UI Components
```
components/
├── ui/                 # shadcn/ui components
├── topic/
│   ├── TopicCard.tsx
│   ├── TopicDisplay.tsx
│   ├── TopicHeader.tsx
│   └── WikipediaSection.tsx
├── connection/
│   ├── ConnectionCard.tsx
│   ├── ConnectionPrompt.tsx
│   └── ReflectionInput.tsx
├── challenge/
│   ├── ChallengeCard.tsx
│   ├── ChallengePrompt.tsx
│   └── ChallengeResponse.tsx
├── journal/
│   ├── JournalList.tsx
│   ├── JournalCard.tsx
│   ├── JournalEntry.tsx
│   └── JournalEditor.tsx
├── voice/
│   ├── VoiceRecorder.tsx
│   ├── VoicePlayer.tsx
│   └── VoiceTranscript.tsx
├── analytics/
│   ├── StreakDisplay.tsx
│   ├── StatsGrid.tsx
│   ├── CategoryChart.tsx
│   └── LearningCalendar.tsx
├── search/
│   ├── SearchBar.tsx
│   ├── SearchResults.tsx
│   └── SearchFilters.tsx
└── common/
    ├── LoadingSpinner.tsx
    ├── ErrorBoundary.tsx
    ├── EmptyState.tsx
    └── ThemeToggle.tsx
```

## 6. State Management Strategy

### Client State (React hooks)
- Local component state: `useState`
- Complex form state: React Hook Form + Zod
- Theme state: Context API

### Server State (React Query)
```typescript
// Queries
useQuery(['daily-topic'], fetchDailyTopic)
useQuery(['journal-entries'], fetchJournalEntries)
useQuery(['analytics'], fetchAnalytics)

// Mutations
useMutation(createJournalEntry)
useMutation(updateJournalEntry)
useMutation(saveVoiceReflection)
```

### Global State (Context API)
```typescript
// ThemeContext
// UserContext
// NotificationContext
```

## 7. Security Considerations

### Authentication
- JWT tokens for API authentication
- HttpOnly cookies for token storage
- Token refresh mechanism
- Password hashing with bcrypt

### API Security
- Rate limiting on all endpoints
- Input validation with Zod
- SQL injection prevention (NoSQL injection for MongoDB)
- XSS prevention with React's built-in escaping
- CORS configuration

### Data Protection
- Environment variables for sensitive data
- MongoDB Atlas encryption at rest
- API key protection
- User data isolation by userId

## 8. Scalability Considerations

### Database
- Indexed fields for common queries
- Connection pooling with Mongoose
- MongoDB Atlas auto-scaling
- Pagination for large datasets

### API
- Next.js API route caching
- React Query caching
- Debounced search queries
- Lazy loading for images

### Frontend
- Code splitting with Next.js
- Dynamic imports for heavy components
- Image optimization with next/image
- Bundle size monitoring

## 9. File Structure

```
curiosity-engine/
├── .env.local                  # Environment variables
├── .env.example                # Environment variables template
├── next.config.js              # Next.js configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
├── package.json                # Dependencies
├── ARCHITECTURE.md             # This file
├── AGENTS.md                   # Project-specific commands
│
├── public/                     # Static assets
│   ├── images/
│   └── fonts/
│
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── journal/
│   │   ├── analytics/
│   │   ├── search/
│   │   └── settings/
│   │
│   ├── components/             # React components
│   │   ├── ui/                 # shadcn/ui components
│   │   ├── topic/
│   │   ├── connection/
│   │   ├── challenge/
│   │   ├── journal/
│   │   ├── voice/
│   │   ├── analytics/
│   │   ├── search/
│   │   └── common/
│   │
│   ├── hooks/                  # Custom React hooks
│   │   ├── useAuth.ts
│   │   ├── useTheme.ts
│   │   ├── useVoiceRecognition.ts
│   │   └── useDebounce.ts
│   │
│   ├── services/               # External API services
│   │   ├── gemini.ts
│   │   ├── wikipedia.ts
│   │   ├── wikimedia.ts
│   │   └── speech.ts
│   │
│   ├── lib/                    # Utility libraries
│   │   ├── db.ts               # Database connection
│   │   ├── utils.ts            # Utility functions
│   │   └── validations.ts      # Zod schemas
│   │
│   ├── models/                 # Mongoose models
│   │   ├── User.ts
│   │   ├── JournalEntry.ts
│   │   ├── Topic.ts
│   │   └── Settings.ts
│   │
│   ├── types/                  # TypeScript types
│   │   ├── index.ts
│   │   ├── topic.ts
│   │   ├── journal.ts
│   │   └── analytics.ts
│   │
│   └── config/                 # Configuration files
│       ├── constants.ts
│       └── theme.ts
│
└── middleware.ts               # Next.js middleware
```

## 10. Key Design Decisions

### Why Server Components?
- Improved performance (no client-side JavaScript for initial render)
- Better SEO
- Reduced bundle size
- Direct database access

### Why React Query over Redux?
- Better for server state management
- Built-in caching and revalidation
- Less boilerplate
- Optimized for API interactions

### Why MongoDB over PostgreSQL?
- Flexible schema for diverse journal entries
- Better for content-heavy applications
- Easier to evolve data structure
- Excellent cloud hosting with Atlas

### Why shadcn/ui over other UI libraries?
- Full component ownership
- No dependency on external package updates
- Highly customizable
- Built on accessible primitives

## 11. Performance Optimization Strategy

### Code Splitting
- Next.js automatic code splitting
- Dynamic imports for heavy components
- Route-based splitting

### Image Optimization
- next/image for automatic optimization
- WebP format support
- Lazy loading
- Responsive images

### Caching Strategy
- React Query for API responses
- Next.js API route caching
- Static generation where possible
- CDN for static assets

### Bundle Optimization
- Tree shaking
- Minification
- gzip compression
- Bundle size monitoring

## 12. Testing Strategy

### Unit Testing
- Jest for utility functions
- React Testing Library for components
- API route testing

### Integration Testing
- Database operations
- API endpoint testing
- Service integration

### E2E Testing
- Playwright for user flows
- Critical path testing
- Cross-browser testing

## 13. Deployment Strategy

### Frontend Deployment
- Vercel (recommended for Next.js)
- Automatic deployments
- Preview deployments
- Edge functions support

### Database Deployment
- MongoDB Atlas
- Automatic backups
- Global distribution
- Auto-scaling

### Environment Variables
- `.env.local` for development
- Vercel environment variables for production
- Secure secret management

## 14. Monitoring and Analytics

### Application Monitoring
- Error tracking (Sentry)
- Performance monitoring
- Uptime monitoring

### User Analytics
- Learning progress tracking
- Engagement metrics
- Feature usage tracking

## 15. Future Extensibility

### Mobile Application
- API already structured for mobile consumption
- Authentication ready for mobile apps
- RESTful API design

### Additional Features
- Social sharing
- Community features
- Multi-language support
- Offline mode with PWA
- Export functionality (PDF, Markdown)

# Curiosity Engine

A production-quality web application designed to improve curiosity, creativity, interdisciplinary thinking, critical thinking, and long-term learning.

## Philosophy

> "Learn one fascinating thing every day. Then connect it with something completely unexpected."

The application feels like exploring a digital museum combined with a personal thinking journal - calm, elegant, beautiful, and intellectually inspiring.

## Features

### 🧠 Daily Learning
- **AI-Generated Topics**: Each day, discover a fascinating topic from any educational discipline
- **Rich Content**: Automatic Wikipedia integration for summaries, images, and articles
- **Smart Categorization**: Topics organized by category, difficulty, and reading time

### 🔗 Creative Connections
- **Random Concepts**: Connect today's topic with something completely unexpected
- **Creative Prompts**: Guided questions to spark interdisciplinary thinking
- **No Wrong Answers**: Focus on creativity over correctness

### ✨ Daily Challenges
- **Creative Exercises**: Quick 15-minute challenges to strengthen creative thinking
- **Variety**: Design challenges, writing prompts, invention ideas, and more
- **Skill Building**: Regular practice improves creative capabilities

### 🎙️ Voice Reflection
- **Speech Recognition**: Record your thoughts using browser speech recognition
- **Easy Editing**: Edit transcripts before saving
- **Personal Journal**: Build a collection of your learning journey

### 📓 Journal System
- **Complete Records**: Store topics, connections, reflections, and challenge responses
- **Search & Filter**: Find past entries by topic, category, or tags
- **Favorites**: Mark special entries for quick access
- **Rich Metadata**: Track reading time, dates, and personal insights

### 📊 Analytics Dashboard
- **Learning Streaks**: Track current and longest learning streaks
- **Progress Metrics**: Topics explored, categories discovered, hours spent learning
- **Visual Calendar**: See your learning patterns over time
- **Category Insights**: Discover your favorite learning areas

## Tech Stack

### Frontend
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **shadcn/ui**: Beautiful, accessible components
- **Framer Motion**: Smooth animations
- **React Query**: Server state management

### Backend
- **Next.js API Routes**: Serverless API endpoints
- **MongoDB Atlas**: Cloud database
- **Mongoose**: MongoDB object modeling

### AI & External Services
- **Gemini API**: AI-powered content generation
- **Wikipedia API**: Educational content enrichment
- **Wikimedia Commons**: Image resources
- **Browser Speech Recognition**: Voice input

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB Atlas account
- Gemini API key

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd curiosity-engine
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your values:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/curiosity-engine
GEMINI_API_KEY=your_gemini_api_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
curiosity-engine/
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── page.tsx      # Home page (daily topic)
│   │   ├── journal/      # Journal pages
│   │   ├── analytics/    # Analytics dashboard
│   │   ├── search/       # Search functionality
│   │   ├── settings/     # User settings
│   │   └── api/          # API routes
│   ├── components/       # React components
│   │   ├── ui/          # shadcn/ui components
│   │   ├── topic/       # Topic-related components
│   │   ├── connection/  # Creative connection components
│   │   ├── challenge/   # Challenge components
│   │   ├── journal/     # Journal components
│   │   ├── voice/       # Voice recognition components
│   │   ├── analytics/   # Analytics components
│   │   └── common/      # Shared components
│   ├── hooks/           # Custom React hooks
│   ├── services/        # External API services
│   ├── lib/            # Utility libraries
│   ├── models/         # Mongoose models
│   ├── types/          # TypeScript types
│   └── config/         # Configuration files
├── public/             # Static assets
└── package.json        # Dependencies
```

## API Endpoints

### Topics
- `POST /api/topics/generate` - Generate new topic
- `GET /api/topics/history` - Get topic history

### Creative Connection
- `POST /api/connection/generate` - Generate creative connection

### Challenges
- `POST /api/challenge/generate` - Generate creation challenge

### Journal
- `GET /api/journal` - Get journal entries
- `POST /api/journal` - Create journal entry
- `GET /api/journal/[id]` - Get specific entry
- `PUT /api/journal/[id]` - Update entry
- `DELETE /api/journal/[id]` - Delete entry
- `POST /api/journal/[id]/favorite` - Toggle favorite

### Search
- `GET /api/search` - Search journal entries

### Analytics
- `GET /api/analytics` - Get user analytics

### Health
- `GET /api/health` - Check system health

## Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Code Quality

- **TypeScript**: Strict type checking
- **ESLint**: Code linting
- **Prettier**: Code formatting (recommended)
- **Git Hooks**: Pre-commit hooks (recommended)

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy to Vercel

```bash
npm i -g vercel
vercel
```

## Design Principles

- **Minimal & Elegant**: Clean, distraction-free interface
- **Reading Focused**: Optimized for long-form content
- **Warm & Inviting**: Calm color palette with warm tones
- **Accessible**: WCAG AA compliant components
- **Responsive**: Works seamlessly on all devices
- **Performance**: Fast loading and smooth interactions

## Color Palette

- **Cream**: Background warmth
- **Warm White**: Clean reading areas
- **Soft Beige**: Subtle accents
- **Muted Brown**: Text and borders
- **Forest Green**: Success and growth
- **Slate Gray**: Neutral elements
- **Accent Blue**: Interactive elements

## Browser Support

- Chrome (recommended)
- Edge
- Firefox
- Safari

Note: Speech recognition works best in Chrome and Edge.

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Acknowledgments

- **Gemini API** by Google for AI-powered content generation
- **Wikipedia** for educational content
- **shadcn/ui** for beautiful UI components
- **Vercel** for hosting platform

## Support

For issues and questions:
- Check the [deployment guide](./DEPLOYMENT.md)
- Review the [architecture documentation](./ARCHITECTURE.md)
- Open an issue on GitHub

---

Built with curiosity and creativity. 🚀
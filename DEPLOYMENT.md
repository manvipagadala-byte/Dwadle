# Deployment Guide for Curiosity Engine

## Prerequisites

Before deploying, ensure you have:
- MongoDB Atlas account and cluster
- Gemini API key
- Vercel account (for deployment)
- Git repository

## Environment Variables

The following environment variables are required:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/curiosity-engine
GEMINI_API_KEY=your_gemini_api_key_here
NEXT_PUBLIC_APP_URL=https://your-app-url.vercel.app
```

## Deployment Steps

### 1. Set up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (free tier is sufficient)
4. Create a database user with read/write permissions
5. Whitelist your IP address (or use 0.0.0.0/0 for Vercel)
6. Get your connection string

### 2. Get Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Copy the key for environment variables

### 3. Deploy to Vercel

#### Option A: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel
```

#### Option B: Deploy via Vercel Dashboard

1. Go to [Vercel](https://vercel.com)
2. Click "Add New Project"
3. Import your Git repository
4. Add environment variables in project settings
5. Click "Deploy"

### 4. Configure Environment Variables in Vercel

In your Vercel project settings:
1. Go to Settings > Environment Variables
2. Add the following variables:
   - `MONGODB_URI`: Your MongoDB connection string
   - `GEMINI_API_KEY`: Your Gemini API key
   - `NEXT_PUBLIC_APP_URL`: Your Vercel app URL

### 5. Test the Deployment

1. Visit your deployed URL
2. Test the health endpoint: `https://your-app-url.vercel.app/api/health`
3. Verify the main page loads correctly
4. Test navigation between pages

## Alternative Deployment Options

### Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build the project
npm run build

# Deploy
netlify deploy --prod
```

### Docker Deployment

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:

```bash
docker build -t curiosity-engine .
docker run -p 3000:3000 curiosity-engine
```

### Self-Hosted

```bash
# Build the project
npm run build

# Start the production server
npm start
```

## Post-Deployment Checklist

- [ ] Environment variables are configured
- [ ] MongoDB connection is working
- [ ] Gemini API is functioning
- [ ] All pages load correctly
- [ ] Navigation works between pages
- [ ] Health endpoint returns success
- [ ] Images load from Wikipedia
- [ ] Analytics calculate correctly
- [ ] Journal entries can be created
- [ ] Search functionality works

## Monitoring and Maintenance

### Recommended Monitoring Tools

- **Vercel Analytics**: Built-in performance monitoring
- **MongoDB Atlas**: Database performance metrics
- **Sentry**: Error tracking (optional)

### Regular Maintenance Tasks

- Monitor database storage usage
- Check API rate limits
- Review error logs
- Update dependencies regularly
- Backup database data

## Troubleshooting

### MongoDB Connection Issues

- Verify IP whitelist in MongoDB Atlas
- Check connection string format
- Ensure database user has correct permissions

### API Issues

- Verify API keys are correct
- Check rate limits
- Review API documentation for changes

### Build Errors

- Clear cache: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Check Node.js version compatibility

## Scaling Considerations

When scaling the application:

1. **Database**: Upgrade MongoDB cluster tier based on usage
2. **API**: Consider caching responses to reduce API calls
3. **CDN**: Use Vercel's built-in CDN for static assets
4. **Monitoring**: Implement comprehensive monitoring
5. **Backups**: Set up automated database backups

## Security Considerations

- Never commit `.env.local` to version control
- Use strong passwords for database users
- Enable MongoDB Atlas encryption
- Implement rate limiting on API endpoints
- Regularly update dependencies
- Use HTTPS in production

## Support

For issues with:
- **Vercel**: [Vercel Support](https://vercel.com/support)
- **MongoDB Atlas**: [MongoDB Support](https://www.mongodb.com/support)
- **Gemini API**: [Google AI Support](https://support.google.com/ai)

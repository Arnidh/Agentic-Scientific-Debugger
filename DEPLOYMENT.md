# Deployment Guide - Agentic Scientific Debugger

This guide covers deploying the ASD application to production using various platforms.

## Prerequisites

- Groq API Key (free tier available at [console.groq.com](https://console.groq.com))
- GitHub account
- Deployment platform account (Vercel, Railway, or Render)

## Quick Deploy Options

### Option 1: Vercel (Frontend) + Railway (Backend) [Recommended]

#### Backend Deployment (Railway)

1. **Create Railway Account**: Sign up at [railway.app](https://railway.app)

2. **Deploy Backend**:
   ```bash
   # Install Railway CLI
   npm install -g @railway/cli
   
   # Login to Railway
   railway login
   
   # Navigate to backend directory
   cd backend
   
   # Initialize Railway project
   railway init
   
   # Add environment variable
   railway variables set GROQ_API_KEY=your_groq_api_key_here
   
   # Deploy
   railway up
   ```

3. **Configure Domain**: Railway will provide a URL like `https://your-app.railway.app`

#### Frontend Deployment (Vercel)

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/agentic-scientific-debugger.git
   git push -u origin main
   ```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Set **Root Directory** to `frontend`
   - Add environment variable:
     - `NEXT_PUBLIC_API_URL`: Your Railway backend URL
   - Click "Deploy"

### Option 2: Render (Full Stack)

#### Backend on Render

1. Go to [render.com](https://render.com) and create a new **Web Service**
2. Connect your GitHub repository
3. Configure:
   - **Root Directory**: `backend`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
   - **Environment Variables**:
     - `GROQ_API_KEY`: Your Groq API key
     - `PYTHON_VERSION`: `3.12`

#### Frontend on Render

1. Create a new **Static Site**
2. Configure:
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `.next`
   - **Environment Variables**:
     - `NEXT_PUBLIC_API_URL`: Your backend Render URL

### Option 3: Docker Deployment

#### Build and Run with Docker Compose

1. **Create `docker-compose.yml`** in project root:
   ```yaml
   version: '3.8'
   
   services:
     backend:
       build: ./backend
       ports:
         - "8000:8000"
       environment:
         - GROQ_API_KEY=${GROQ_API_KEY}
       restart: unless-stopped
     
     frontend:
       build: ./frontend
       ports:
         - "3000:3000"
       environment:
         - NEXT_PUBLIC_API_URL=http://localhost:8000
       depends_on:
         - backend
       restart: unless-stopped
   ```

2. **Create `backend/Dockerfile`**:
   ```dockerfile
   FROM python:3.12-slim
   
   WORKDIR /app
   
   COPY requirements.txt .
   RUN pip install --no-cache-dir -r requirements.txt
   
   COPY . .
   
   EXPOSE 8000
   
   CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
   ```

3. **Create `frontend/Dockerfile`**:
   ```dockerfile
   FROM node:18-alpine
   
   WORKDIR /app
   
   COPY package*.json ./
   RUN npm install
   
   COPY . .
   RUN npm run build
   
   EXPOSE 3000
   
   CMD ["npm", "start"]
   ```

4. **Deploy**:
   ```bash
   # Set environment variable
   export GROQ_API_KEY=your_groq_api_key_here
   
   # Build and run
   docker-compose up -d
   ```

## Environment Variables

### Backend (.env)

```bash
GROQ_API_KEY=your_groq_api_key_here
```

### Frontend (.env)

```bash
NEXT_PUBLIC_API_URL=https://your-backend-url.com
```

## Post-Deployment Checklist

- [ ] Test the `/health` endpoint: `https://your-backend-url.com/health`
- [ ] Test the frontend loads correctly
- [ ] Submit a test experiment through the UI
- [ ] Verify analysis results are returned
- [ ] Check browser console for errors
- [ ] Monitor Groq API usage at [console.groq.com](https://console.groq.com)

## Troubleshooting

### Backend Issues

**Error: "GROQ_API_KEY not set"**
- Ensure environment variable is set in your deployment platform
- Restart the service after adding the variable

**Error: "Model decommissioned"**
- Verify `main.py` uses `llama-3.3-70b-versatile`
- Check Groq documentation for current model names

### Frontend Issues

**Error: "Failed to fetch"**
- Verify `NEXT_PUBLIC_API_URL` is set correctly
- Check CORS settings in `backend/main.py`
- Ensure backend is accessible from frontend

**Analysis never completes**
- Check backend logs for errors
- Verify Groq API key is valid
- Check API rate limits

## Monitoring & Limits

### Groq Free Tier Limits
- **14,400 requests/day**
- **500+ tokens/second** inference speed
- Monitor usage at [console.groq.com](https://console.groq.com)

### Recommended Monitoring
- Set up uptime monitoring (e.g., UptimeRobot)
- Monitor API response times
- Track Groq API usage
- Set up error logging (e.g., Sentry)

## Scaling Considerations

For production use:
1. **Add rate limiting** to prevent API abuse
2. **Implement caching** for repeated experiments
3. **Add authentication** if needed
4. **Set up CDN** for frontend assets
5. **Use environment-specific configs**

## Support

For issues:
- Check [Groq Status](https://status.groq.com)
- Review application logs
- Verify environment variables
- Test locally first

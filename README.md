# Agentic Scientific Debugger (ASD)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python 3.9+](https://img.shields.io/badge/python-3.9+-blue.svg)](https://www.python.org/downloads/)
[![Next.js 14](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![Powered by Groq](https://img.shields.io/badge/Powered%20by-Groq-orange)](https://groq.com/)

A professional, research-grade web application for analyzing machine learning experiments and detecting silent experimental failures using LLaMA 3.3 70B via Groq's ultra-fast inference.

## Overview

The Agentic Scientific Debugger is an autonomous reasoning system designed to analyze ML experiments at a conceptual and methodological level. It detects issues like data leakage, invalid metrics, misaligned objectives, and flawed experimental design.

## Architecture

```
┌─────────────────────────────────────────────┐
│         Frontend (Next.js + TypeScript)     │
│  - Experiment submission form               │
│  - Structured analysis display              │
│  - Research-grade UI                        │
└──────────────────┬──────────────────────────┘
                   │ HTTP POST /api/analyze
                   ▼
┌─────────────────────────────────────────────┐
│         Backend (FastAPI + Python)          │
│  - Request validation (Pydantic)            │
│  - ASD system prompt construction           │
│  - Groq API integration                     │
│  - Response parsing                         │
└──────────────────┬──────────────────────────┘
                   │
                   ▼
         ┌──────────────────────┐
         │  Groq API            │
         │  LLaMA 3.1 70B       │
         └──────────────────────┘
```

## Technology Stack

**Backend:**
- FastAPI (Python web framework)
- Pydantic (data validation)
- Groq API (LLM inference)
- LLaMA 3.1 70B Versatile (language model)

**Frontend:**
- Next.js 14 (React framework)
- TypeScript (type safety)
- Tailwind CSS (styling)

## Prerequisites

1. **Python 3.9+**
2. **Node.js 18+**
3. **Groq API Key** (free tier available)
   - Sign up at [console.groq.com](https://console.groq.com)
   - Get your API key from the dashboard

## Installation

### Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Set environment variable
# Windows:
set GROQ_API_KEY=your_api_key_here
# Linux/Mac:
export GROQ_API_KEY=your_api_key_here
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install
```

## Running the Application

### Start Backend Server

```bash
cd backend
uvicorn main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`

### Start Frontend Development Server

```bash
cd frontend
npm run dev
```

The web app will be available at `http://localhost:3000`

## Usage

1. Navigate to `http://localhost:3000`
2. Fill in the experiment submission form:
   - **Experiment Goal**: What you're trying to prove/optimize
   - **Dataset Description**: Dataset characteristics
   - **Training Setup**: Model, hyperparameters, data split
   - **Observed Results**: Metrics and patterns
   - *Optional*: Metrics CSV data
   - *Optional*: Training logs
3. Click "Analyze Experiment"
4. Review the structured analysis report with:
   - Experiment intent summary
   - Detected issues (with severity levels)
   - Evidence and reasoning
   - Ranked root causes
   - Corrective actions
   - Reliability assessment

## API Documentation

### POST /api/analyze

Analyze an ML experiment for methodological flaws.

**Request Body:**
```json
{
  "experiment_goal": "string (required)",
  "dataset_description": "string (required)",
  "training_setup": "string (required)",
  "observed_results": "string (required)",
  "metrics_csv": "string (optional)",
  "training_logs": "string (optional)"
}
```

**Response:**
```json
{
  "experiment_intent_summary": "string",
  "detected_issues": [
    {
      "title": "string",
      "severity": "CRITICAL|HIGH|MEDIUM|LOW",
      "description": "string",
      "evidence": "string"
    }
  ],
  "evidence_reasoning": "string",
  "root_causes": [
    {
      "rank": 1,
      "title": "string",
      "confidence_percent": 95,
      "mechanism": "string",
      "impact": "string"
    }
  ],
  "corrective_actions": [
    {
      "priority": "IMMEDIATE|SECONDARY",
      "title": "string",
      "description": "string",
      "expected_outcome": "string"
    }
  ],
  "reliability_assessments": [
    {
      "conclusion": "string",
      "reliability": "UNRELIABLE|PARTIALLY_RELIABLE|RELIABLE",
      "reasoning": "string"
    }
  ],
  "overall_risk_level": "string",
  "confidence_in_diagnosis": "string",
  "raw_analysis": "string"
}
```

### GET /health

Health check endpoint.

**Response:**
```json
{
  "status": "healthy|degraded",
  "groq_api": "configured"
}
```

## Configuration

### Environment Variables

**Backend:**
- `GROQ_API_KEY` (required): Your Groq API key

**Frontend:**
- `NEXT_PUBLIC_API_URL` (optional): Backend API URL (default: `http://localhost:8000`)

### Model Configuration

To use a different Groq model, edit `backend/main.py`:

```python
# Change this line:
llm_client = GroqClient(model="llama-3.3-70b-versatile")

# Available models:
# - llama-3.3-70b-versatile (default, best quality)
# - llama-3.1-8b-instant (faster, lower quality)
# - mixtral-8x7b-32768 (alternative)
```

## Project Structure

```
agentic-scientific-debugger/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── models.py            # Pydantic models
│   ├── asd_prompt.py        # ASD system prompt
│   ├── llm_client.py        # Groq API client
│   └── requirements.txt     # Python dependencies
├── frontend/
│   ├── app/
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Main page
│   │   └── globals.css      # Global styles
│   ├── components/
│   │   ├── ExperimentForm.tsx    # Input form
│   │   └── AnalysisReport.tsx    # Analysis display
│   ├── lib/
│   │   └── api.ts           # API client
│   ├── types/
│   │   └── index.ts         # TypeScript types
│   └── package.json         # Node dependencies
└── README.md
```

## Features

✅ **Scientific Rigor**: Analyzes experiments like an experienced researcher  
✅ **Silent Failure Detection**: Identifies data leakage, metric issues, design flaws  
✅ **Structured Output**: Clear sections with severity levels and confidence scores  
✅ **Fast Inference**: Groq's LPU provides 500+ tokens/sec  
✅ **Free Tier**: 14,400 requests/day on Groq free tier  
✅ **Research-Grade UI**: Professional, minimal design for scientists  
✅ **Type Safety**: Full TypeScript support  

## Example Use Cases

- Validate churn prediction experiments
- Review time-series forecasting setups
- Audit recommendation system evaluations
- Detect data leakage in production models
- Verify A/B test experimental design

## Troubleshooting

**Backend won't start:**
- Verify `GROQ_API_KEY` is set
- Check Python version (3.9+)
- Ensure all dependencies are installed

**Frontend build fails:**
- Run `npm install` again
- Check Node.js version (18+)
- Clear `.next` folder and rebuild

**Analysis fails:**
- Check Groq API key is valid
- Verify backend is running on port 8000
- Check browser console for errors

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions including:
- Vercel + Railway deployment
- Render deployment
- Docker deployment
- Environment configuration
- Post-deployment checklist

### Quick Deploy

**Backend (Railway)**:
```bash
railway init
railway variables set GROQ_API_KEY=your_key
railway up
```

**Frontend (Vercel)**:
- Push to GitHub
- Import to Vercel
- Set `NEXT_PUBLIC_API_URL` to your backend URL
- Deploy

## License

MIT License - feel free to use for research and commercial purposes.

## Contributing

This is a research tool. Contributions welcome for:
- Additional LLM provider support
- Enhanced parsing logic
- UI improvements
- Example experiments

## Acknowledgments

- **Groq** for ultra-fast LLM inference
- **Meta** for LLaMA 3.3 70B model
- Research community for ML best practices

## Support

For issues or questions:
- Check the troubleshooting section
- Review example payloads in `EXAMPLE_PAYLOADS.md`
- Read deployment guide in `DEPLOYMENT.md`
- Verify Groq API status at [status.groq.com](https://status.groq.com)

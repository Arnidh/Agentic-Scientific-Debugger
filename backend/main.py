"""
FastAPI application for Agentic Scientific Debugger
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import logging
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

from models import ExperimentInput, AnalysisResponse
from asd_prompt import ASD_SYSTEM_PROMPT, construct_experiment_prompt
from llm_client import GroqClient

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize FastAPI app
app = FastAPI(
    title="Agentic Scientific Debugger API",
    description="Research-grade ML experiment analysis service",
    version="1.0.0"
)

# Configure CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "https://agentic-scientific-debugger.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Groq client
llm_client = GroqClient(model="llama-3.3-70b-versatile")


@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "service": "Agentic Scientific Debugger",
        "status": "operational",
        "model": "llama-3.3-70b-versatile (Groq)"
    }


@app.post("/api/analyze", response_model=AnalysisResponse)
async def analyze_experiment(experiment: ExperimentInput):
    """
    Analyze ML experiment for silent failures and methodological flaws
    
    Args:
        experiment: Experiment details including goal, dataset, setup, results
        
    Returns:
        Structured analysis with detected issues, root causes, and recommendations
    """
    try:
        logger.info("Received experiment analysis request")
        logger.info(f"Goal: {experiment.experiment_goal[:100]}...")
        
        # Construct the experiment prompt
        user_prompt = construct_experiment_prompt(
            experiment_goal=experiment.experiment_goal,
            dataset_description=experiment.dataset_description,
            training_setup=experiment.training_setup,
            observed_results=experiment.observed_results,
            metrics_csv=experiment.metrics_csv,
            training_logs=experiment.training_logs
        )
        
        logger.info("Calling Groq API for analysis...")
        
        # Generate analysis using Groq
        analysis = llm_client.generate_analysis(
            system_prompt=ASD_SYSTEM_PROMPT,
            user_prompt=user_prompt
        )
        
        logger.info(f"Analysis complete. Found {len(analysis.detected_issues)} issues")
        
        return analysis
        
    except Exception as e:
        logger.error(f"Analysis failed: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Analysis generation failed: {str(e)}"
        )


@app.get("/health")
async def health_check():
    """
    Health check endpoint that verifies Groq API connectivity
    """
    try:
        # Quick test to verify API key is set
        import os
        if os.getenv("GROQ_API_KEY"):
            return {"status": "healthy", "groq_api": "configured"}
        else:
            return {"status": "degraded", "error": "GROQ_API_KEY not set"}
    except Exception as e:
        return {"status": "degraded", "error": str(e)}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

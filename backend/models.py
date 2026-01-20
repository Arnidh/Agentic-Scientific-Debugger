"""
Pydantic models for request/response validation
"""
from typing import Optional, List
from pydantic import BaseModel, Field
from enum import Enum


class SeverityLevel(str, Enum):
    """Issue severity levels"""
    CRITICAL = "CRITICAL"
    HIGH = "HIGH"
    MEDIUM = "MEDIUM"
    LOW = "LOW"


class ExperimentInput(BaseModel):
    """Request payload for experiment analysis"""
    experiment_goal: str = Field(..., min_length=10, description="What the experiment aims to prove or optimize")
    dataset_description: str = Field(..., min_length=10, description="Description of the dataset and its characteristics")
    training_setup: str = Field(..., min_length=10, description="Model type, hyperparameters, training configuration")
    observed_results: str = Field(..., description="Metrics, loss curves, and observed behavior")
    metrics_csv: Optional[str] = Field(None, description="Optional CSV content with metrics data")
    training_logs: Optional[str] = Field(None, description="Optional training logs or additional context")


class DetectedIssue(BaseModel):
    """Individual detected issue with severity"""
    title: str
    severity: SeverityLevel
    description: str
    evidence: str


class RootCause(BaseModel):
    """Ranked root cause hypothesis"""
    rank: int
    title: str
    confidence_percent: int = Field(..., ge=0, le=100)
    mechanism: str
    impact: str


class CorrectiveAction(BaseModel):
    """Suggested corrective action"""
    priority: str  # IMMEDIATE, SECONDARY
    title: str
    description: str
    expected_outcome: str


class ReliabilityAssessment(BaseModel):
    """Reliability assessment for specific conclusions"""
    conclusion: str
    reliability: str  # UNRELIABLE, PARTIALLY_RELIABLE, RELIABLE
    reasoning: str


class AnalysisResponse(BaseModel):
    """Structured analysis response from ASD"""
    experiment_intent_summary: str
    detected_issues: List[DetectedIssue]
    evidence_reasoning: str
    root_causes: List[RootCause]
    corrective_actions: List[CorrectiveAction]
    reliability_assessments: List[ReliabilityAssessment]
    overall_risk_level: str  # CRITICAL, HIGH, MODERATE, LOW
    confidence_in_diagnosis: str
    raw_analysis: str  # Full text response for reference

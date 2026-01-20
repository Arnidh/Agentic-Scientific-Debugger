/**
 * TypeScript interfaces matching backend Pydantic models
 */

export type SeverityLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export interface ExperimentInput {
    experiment_goal: string;
    dataset_description: string;
    training_setup: string;
    observed_results: string;
    metrics_csv?: string;
    training_logs?: string;
}

export interface DetectedIssue {
    title: string;
    severity: SeverityLevel;
    description: string;
    evidence: string;
}

export interface RootCause {
    rank: number;
    title: string;
    confidence_percent: number;
    mechanism: string;
    impact: string;
}

export interface CorrectiveAction {
    priority: string;
    title: string;
    description: string;
    expected_outcome: string;
}

export interface ReliabilityAssessment {
    conclusion: string;
    reliability: string;
    reasoning: string;
}

export interface AnalysisResponse {
    experiment_intent_summary: string;
    detected_issues: DetectedIssue[];
    evidence_reasoning: string;
    root_causes: RootCause[];
    corrective_actions: CorrectiveAction[];
    reliability_assessments: ReliabilityAssessment[];
    overall_risk_level: string;
    confidence_in_diagnosis: string;
    raw_analysis: string;
}

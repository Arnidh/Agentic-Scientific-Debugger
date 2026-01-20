'use client';

import { AnalysisResponse, DetectedIssue, RootCause, CorrectiveAction } from '@/types';

interface AnalysisReportProps {
    analysis: AnalysisResponse | null;
    error: string | null;
}

export default function AnalysisReport({ analysis, error }: AnalysisReportProps) {
    if (error) {
        return (
            <div className="card bg-red-50 border-red-200">
                <h3 className="text-lg font-semibold text-red-900 mb-2">Analysis Failed</h3>
                <p className="text-red-700">{error}</p>
            </div>
        );
    }

    if (!analysis) {
        return (
            <div className="card bg-gray-50">
                <div className="text-center py-12">
                    <svg className="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No Analysis Yet</h3>
                    <p className="text-gray-600">Submit an experiment to receive a scientific critique</p>
                </div>
            </div>
        );
    }

    const getSeverityColor = (severity: string) => {
        switch (severity.toUpperCase()) {
            case 'CRITICAL': return 'badge-critical';
            case 'HIGH': return 'badge-high';
            case 'MEDIUM': return 'badge-medium';
            case 'LOW': return 'badge-low';
            default: return 'badge-medium';
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="card bg-primary-50 border-primary-200">
                <h2 className="text-2xl font-bold text-primary-900 mb-2">
                    Scientific Analysis Report
                </h2>
                <div className="flex items-center gap-4 text-sm">
                    <span className={`badge ${getSeverityColor(analysis.overall_risk_level)}`}>
                        Risk: {analysis.overall_risk_level}
                    </span>
                    <span className="text-gray-700">{analysis.confidence_in_diagnosis}</span>
                </div>
            </div>

            {/* 1. Experiment Intent Summary */}
            <div className="card">
                <h3 className="section-title">
                    <span className="text-primary-600">1.</span> Experiment Intent Summary
                </h3>
                <p className="text-gray-700 leading-relaxed">{analysis.experiment_intent_summary}</p>
            </div>

            {/* 2. Detected Issues */}
            <div className="card">
                <h3 className="section-title">
                    <span className="text-primary-600">2.</span> Detected Issues
                    <span className="badge badge-medium">{analysis.detected_issues.length} issues</span>
                </h3>
                <div className="space-y-4">
                    {analysis.detected_issues.map((issue: DetectedIssue, idx: number) => (
                        <div key={idx} className="border-l-4 border-gray-300 pl-4 py-2">
                            <div className="flex items-start justify-between gap-4 mb-2">
                                <h4 className="font-semibold text-gray-900">{issue.title}</h4>
                                <span className={`badge ${getSeverityColor(issue.severity)} shrink-0`}>
                                    {issue.severity}
                                </span>
                            </div>
                            <p className="text-sm text-gray-600 mb-2"><strong>Evidence:</strong> {issue.evidence}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* 3. Evidence & Reasoning */}
            <div className="card">
                <h3 className="section-title">
                    <span className="text-primary-600">3.</span> Evidence & Reasoning
                </h3>
                <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-wrap">
                    {analysis.evidence_reasoning}
                </div>
            </div>

            {/* 4. Root Causes */}
            <div className="card">
                <h3 className="section-title">
                    <span className="text-primary-600">4.</span> Likely Root Causes (Ranked)
                </h3>
                <div className="space-y-4">
                    {analysis.root_causes.map((cause: RootCause) => (
                        <div key={cause.rank} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                            <div className="flex items-start gap-3 mb-2">
                                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-600 text-white font-bold text-sm shrink-0">
                                    #{cause.rank}
                                </span>
                                <div className="flex-1">
                                    <h4 className="font-semibold text-gray-900 mb-1">{cause.title}</h4>
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="bg-gray-200 rounded-full h-2 flex-1 max-w-[200px]">
                                            <div
                                                className="bg-primary-600 h-2 rounded-full"
                                                style={{ width: `${cause.confidence_percent}%` }}
                                            />
                                        </div>
                                        <span className="text-sm font-medium text-gray-700">{cause.confidence_percent}% confidence</span>
                                    </div>
                                </div>
                            </div>
                            <div className="ml-11 space-y-1 text-sm">
                                <p><strong className="text-gray-700">Mechanism:</strong> <span className="text-gray-600">{cause.mechanism}</span></p>
                                <p><strong className="text-gray-700">Impact:</strong> <span className="text-gray-600">{cause.impact}</span></p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* 5. Corrective Actions */}
            <div className="card">
                <h3 className="section-title">
                    <span className="text-primary-600">5.</span> Suggested Corrective Actions
                </h3>
                <div className="space-y-4">
                    {analysis.corrective_actions.map((action: CorrectiveAction, idx: number) => (
                        <div key={idx} className="border-l-4 border-primary-500 pl-4 py-2">
                            <div className="flex items-start gap-2 mb-2">
                                <span className={`badge ${action.priority === 'IMMEDIATE' ? 'badge-critical' : 'bg-blue-100 text-blue-800 border-blue-200'}`}>
                                    {action.priority}
                                </span>
                                <h4 className="font-semibold text-gray-900">{action.title}</h4>
                            </div>
                            <p className="text-sm text-gray-700 mb-2">{action.description}</p>
                            <p className="text-sm text-gray-600"><strong>Expected outcome:</strong> {action.expected_outcome}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* 6. Reliability Assessment */}
            <div className="card">
                <h3 className="section-title">
                    <span className="text-primary-600">6.</span> Confidence & Risk Assessment
                </h3>
                {analysis.reliability_assessments.length > 0 && (
                    <div className="overflow-x-auto mb-4">
                        <table className="min-w-full divide-y divide-gray-200 text-sm">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-2 text-left font-semibold text-gray-700">Conclusion</th>
                                    <th className="px-4 py-2 text-left font-semibold text-gray-700">Reliability</th>
                                    <th className="px-4 py-2 text-left font-semibold text-gray-700">Reasoning</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 bg-white">
                                {analysis.reliability_assessments.map((assessment, idx) => (
                                    <tr key={idx}>
                                        <td className="px-4 py-3 text-gray-900">{assessment.conclusion}</td>
                                        <td className="px-4 py-3">
                                            <span className={`badge ${assessment.reliability.includes('UNRELIABLE') ? 'badge-critical' :
                                                    assessment.reliability.includes('PARTIALLY') ? 'badge-medium' :
                                                        'badge-low'
                                                }`}>
                                                {assessment.reliability.replace('_', ' ')}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-gray-600">{assessment.reasoning}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <p className="text-sm font-medium text-gray-900 mb-1">Overall Confidence in Diagnosis:</p>
                    <p className="text-sm text-gray-700">{analysis.confidence_in_diagnosis}</p>
                </div>
            </div>
        </div>
    );
}

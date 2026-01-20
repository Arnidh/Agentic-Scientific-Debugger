'use client';

import { useState } from 'react';
import ExperimentForm from '@/components/ExperimentForm';
import AnalysisReport from '@/components/AnalysisReport';
import { analyzeExperiment } from '@/lib/api';
import { ExperimentInput, AnalysisResponse } from '@/types';

export default function Home() {
    const [analysis, setAnalysis] = useState<AnalysisResponse | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (input: ExperimentInput) => {
        setIsLoading(true);
        setError(null);

        try {
            const result = await analyzeExperiment(input);
            setAnalysis(result);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 shadow-sm">
                <div className="max-w-[1800px] mx-auto px-6 py-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Agentic Scientific Debugger</h1>
                            <p className="text-sm text-gray-600">Research-grade ML experiment analysis</p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content - Two Column Layout */}
            <div className="max-w-[1800px] mx-auto px-6 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Column: Input Form */}
                    <div className="card sticky top-8 self-start">
                        <ExperimentForm onSubmit={handleSubmit} isLoading={isLoading} />
                    </div>

                    {/* Right Column: Analysis Report */}
                    <div>
                        <AnalysisReport analysis={analysis} error={error} />
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-white border-t border-gray-200 mt-16">
                <div className="max-w-[1800px] mx-auto px-6 py-6">
                    <div className="flex items-center justify-between text-sm text-gray-600">
                        <p>Powered by Groq API (LLaMA 3.1 70B Versatile)</p>
                        <p>Research tool for ML engineers and scientists</p>
                    </div>
                </div>
            </footer>
        </main>
    );
}

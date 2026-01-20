'use client';

import { useState } from 'react';
import { ExperimentInput } from '@/types';

interface ExperimentFormProps {
    onSubmit: (input: ExperimentInput) => void;
    isLoading: boolean;
}

export default function ExperimentForm({ onSubmit, isLoading }: ExperimentFormProps) {
    const [formData, setFormData] = useState<ExperimentInput>({
        experiment_goal: '',
        dataset_description: '',
        training_setup: '',
        observed_results: '',
        metrics_csv: '',
        training_logs: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    const handleChange = (field: keyof ExperimentInput, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Experiment Submission
                </h2>
                <p className="text-sm text-gray-600 mb-6">
                    Submit your ML experiment details for scientific analysis and methodological critique.
                </p>
            </div>

            {/* Experiment Goal */}
            <div>
                <label htmlFor="goal" className="block text-sm font-medium text-gray-700 mb-2">
                    Experiment Goal <span className="text-red-500">*</span>
                </label>
                <textarea
                    id="goal"
                    required
                    className="textarea-field"
                    placeholder="What is the experiment trying to prove or optimize?"
                    value={formData.experiment_goal}
                    onChange={(e) => handleChange('experiment_goal', e.target.value)}
                    rows={3}
                />
            </div>

            {/* Dataset Description */}
            <div>
                <label htmlFor="dataset" className="block text-sm font-medium text-gray-700 mb-2">
                    Dataset Description <span className="text-red-500">*</span>
                </label>
                <textarea
                    id="dataset"
                    required
                    className="textarea-field"
                    placeholder="Describe the dataset characteristics, size, features, temporal aspects..."
                    value={formData.dataset_description}
                    onChange={(e) => handleChange('dataset_description', e.target.value)}
                    rows={3}
                />
            </div>

            {/* Training Setup */}
            <div>
                <label htmlFor="setup" className="block text-sm font-medium text-gray-700 mb-2">
                    Training Setup <span className="text-red-500">*</span>
                </label>
                <textarea
                    id="setup"
                    required
                    className="textarea-field"
                    placeholder="Model type, hyperparameters, data split strategy, loss function..."
                    value={formData.training_setup}
                    onChange={(e) => handleChange('training_setup', e.target.value)}
                    rows={3}
                />
            </div>

            {/* Observed Results */}
            <div>
                <label htmlFor="results" className="block text-sm font-medium text-gray-700 mb-2">
                    Observed Results <span className="text-red-500">*</span>
                </label>
                <textarea
                    id="results"
                    required
                    className="textarea-field"
                    placeholder="Metrics, loss curves, accuracy, unusual patterns observed..."
                    value={formData.observed_results}
                    onChange={(e) => handleChange('observed_results', e.target.value)}
                    rows={3}
                />
            </div>

            {/* Optional: Metrics CSV */}
            <div>
                <label htmlFor="metrics" className="block text-sm font-medium text-gray-700 mb-2">
                    Metrics Data (Optional)
                </label>
                <textarea
                    id="metrics"
                    className="textarea-field"
                    placeholder="Paste CSV data or metrics table here..."
                    value={formData.metrics_csv}
                    onChange={(e) => handleChange('metrics_csv', e.target.value)}
                    rows={2}
                />
            </div>

            {/* Optional: Training Logs */}
            <div>
                <label htmlFor="logs" className="block text-sm font-medium text-gray-700 mb-2">
                    Training Logs (Optional)
                </label>
                <textarea
                    id="logs"
                    className="textarea-field"
                    placeholder="Paste relevant training logs or additional context..."
                    value={formData.training_logs}
                    onChange={(e) => handleChange('training_logs', e.target.value)}
                    rows={2}
                />
            </div>

            {/* Submit Button */}
            <button
                type="submit"
                disabled={isLoading}
                className="btn-primary w-full"
            >
                {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Analyzing...
                    </span>
                ) : (
                    'Analyze Experiment'
                )}
            </button>
        </form>
    );
}

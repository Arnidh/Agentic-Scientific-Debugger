# Example Request/Response Payloads

## Example 1: Churn Prediction Experiment

### Request

```json
{
  "experiment_goal": "Evaluate whether user activity data can reliably predict customer churn 30 days in advance.",
  "dataset_description": "The dataset consists of time-stamped user interaction events (logins, feature usage, session duration) aggregated into daily features per user.",
  "training_setup": "Model: Gradient Boosting classifier\nLoss function: Log loss\nEvaluation metric: Accuracy\nData split: Random 80/20 train–validation split\nTraining duration: 50 epochs",
  "observed_results": "Validation accuracy consistently remains above 95%\nValidation accuracy is higher than training accuracy across most epochs\nLoss decreases smoothly without significant variance",
  "metrics_csv": null,
  "training_logs": null
}
```

### Response (Abbreviated)

```json
{
  "experiment_intent_summary": "The experiment aims to build a predictive model that can identify customers likely to churn 30 days in advance using historical user activity patterns.",
  "detected_issues": [
    {
      "title": "Severe Temporal Data Leakage",
      "severity": "CRITICAL",
      "description": "Random 80/20 train-validation split on time-series data where the prediction target is '30 days in advance'",
      "evidence": "Random splitting violates temporal causality: the model can 'see the future' during training"
    },
    {
      "title": "Validation Accuracy > Training Accuracy",
      "severity": "HIGH",
      "description": "Validation accuracy is higher than training accuracy across most epochs",
      "evidence": "In legitimate scenarios, validation accuracy should be ≤ training accuracy due to overfitting"
    },
    {
      "title": "Metric-Objective Misalignment",
      "severity": "MEDIUM",
      "description": "Using accuracy as the primary metric for a churn prediction task",
      "evidence": "Churn rates are typically 2-10% in real-world scenarios, making accuracy misleading"
    }
  ],
  "evidence_reasoning": "The combination of unrealistically high accuracy (95%+), validation > training accuracy, and random temporal splitting strongly indicates data leakage...",
  "root_causes": [
    {
      "rank": 1,
      "title": "Temporal Data Leakage",
      "confidence_percent": 95,
      "mechanism": "Random split allows future information to leak into training set",
      "impact": "All results are invalid; model will fail catastrophically in production"
    }
  ],
  "corrective_actions": [
    {
      "priority": "IMMEDIATE",
      "title": "Implement Temporal Train-Validation Split",
      "description": "Sort all data chronologically by timestamp. Use first 80% of TIME (not samples) for training. Use last 20% of TIME for validation.",
      "expected_outcome": "Accuracy will likely drop significantly (40-70% range is realistic)"
    }
  ],
  "reliability_assessments": [
    {
      "conclusion": "Model achieves 95% accuracy",
      "reliability": "UNRELIABLE",
      "reasoning": "Likely artifact of data leakage and/or class imbalance"
    }
  ],
  "overall_risk_level": "CRITICAL",
  "confidence_in_diagnosis": "99% confident in experimental invalidity",
  "raw_analysis": "# Agentic Scientific Debugger Analysis\n\n## 1. Experiment Intent Summary..."
}
```

## Example 2: Image Classification Experiment

### Request

```json
{
  "experiment_goal": "Build a CNN to classify medical images into disease categories with high accuracy for clinical deployment.",
  "dataset_description": "10,000 medical images from 5 hospitals, labeled by radiologists. Images are 512x512 RGB. Dataset includes patient metadata (age, gender, hospital ID).",
  "training_setup": "Model: ResNet-50 pretrained on ImageNet\nOptimizer: Adam (lr=0.001)\nBatch size: 32\nData split: Random 70/15/15 train/val/test\nAugmentation: Random flips, rotations, color jitter\nEpochs: 100 with early stopping",
  "observed_results": "Test accuracy: 98.5%\nPrecision: 99.1%\nRecall: 97.8%\nF1-score: 98.4%\nConfusion matrix shows near-perfect classification\nLoss converges smoothly",
  "metrics_csv": null,
  "training_logs": null
}
```

### Expected Analysis Focus

The ASD would likely detect:
- **Potential data leakage** through patient metadata or hospital-specific artifacts
- **Distribution shift risk** (5 hospitals may have different imaging equipment)
- **Overfitting concerns** despite high metrics
- **Clinical deployment risks** (need for external validation set)
- **Evaluation metric completeness** (missing calibration metrics)

## Example 3: Time Series Forecasting

### Request

```json
{
  "experiment_goal": "Forecast stock prices 7 days ahead using historical price data and trading volume.",
  "dataset_description": "5 years of daily stock data (open, high, low, close, volume) for S&P 500 companies. Total: 1,825 days × 500 stocks.",
  "training_setup": "Model: LSTM with 3 layers (128, 64, 32 units)\nLoss: MSE\nMetric: RMSE, MAE\nData split: First 80% for training, last 20% for testing\nSequence length: 30 days\nNormalization: MinMax scaling per stock",
  "observed_results": "Test RMSE: 2.3\nTest MAE: 1.8\nR²: 0.92\nPredictions closely follow actual prices\nModel performs well across all stocks",
  "metrics_csv": null,
  "training_logs": null
}
```

### Expected Analysis Focus

The ASD would likely detect:
- **Look-ahead bias** in normalization (scaling using future data)
- **Metric interpretation issues** (R² doesn't account for random walk baseline)
- **Temporal validation concerns** (need for walk-forward validation)
- **Feature leakage** (using same-day volume to predict same-day close)
- **Overfitting to market regime** (5 years may not capture regime changes)

## Testing the API Directly

### Using curl (Windows)

```powershell
curl -X POST http://localhost:8000/api/analyze `
  -H "Content-Type: application/json" `
  -d '{\"experiment_goal\":\"Predict customer churn\",\"dataset_description\":\"User activity logs\",\"training_setup\":\"Random forest, 80/20 split\",\"observed_results\":\"95% accuracy\"}'
```

### Using curl (Linux/Mac)

```bash
curl -X POST http://localhost:8000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "experiment_goal": "Predict customer churn",
    "dataset_description": "User activity logs",
    "training_setup": "Random forest, 80/20 split",
    "observed_results": "95% accuracy"
  }'
```

### Using Python

```python
import requests

payload = {
    "experiment_goal": "Predict customer churn 30 days in advance",
    "dataset_description": "Time-stamped user events",
    "training_setup": "Gradient Boosting, random 80/20 split",
    "observed_results": "95% validation accuracy, higher than training"
}

response = requests.post(
    "http://localhost:8000/api/analyze",
    json=payload
)

analysis = response.json()
print(f"Risk Level: {analysis['overall_risk_level']}")
print(f"Issues Found: {len(analysis['detected_issues'])}")
```

## Notes

- All examples use realistic ML scenarios
- The ASD will adapt its analysis based on the specific experiment details
- Response times vary (typically 5-15 seconds with Groq)
- Free tier limit: 14,400 requests/day

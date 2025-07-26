
import * as tf from '@tensorflow/tfjs-node';

interface PredictionFeatures {
  historical_roi: number[];
  bookmaker_reliability: number[];
  market_volatility: number;
  time_to_event: number;
  liquidity_score: number;
  odds_movement: number[];
}

interface PredictionResult {
  confidence: number;
  expectedROI: number;
  riskScore: number;
  timeDecayFactor: number;
  recommendedStake: number;
}

class MLPredictor {
  private model: tf.LayersModel | null = null;
  private isTraining = false;

  async initialize() {
    try {
      // In production, load pre-trained model
      this.model = await this.createModel();
      console.log('ML Predictor initialized');
    } catch (error) {
      console.error('Failed to initialize ML model:', error);
    }
  }

  private async createModel(): Promise<tf.LayersModel> {
    const model = tf.sequential({
      layers: [
        tf.layers.dense({ inputShape: [10], units: 64, activation: 'relu' }),
        tf.layers.dropout({ rate: 0.2 }),
        tf.layers.dense({ units: 32, activation: 'relu' }),
        tf.layers.dropout({ rate: 0.2 }),
        tf.layers.dense({ units: 16, activation: 'relu' }),
        tf.layers.dense({ units: 4, activation: 'linear' }) // confidence, roi, risk, decay
      ]
    });

    model.compile({
      optimizer: tf.train.adam(0.001),
      loss: 'meanSquaredError',
      metrics: ['mae']
    });

    return model;
  }

  async predictOpportunity(features: PredictionFeatures): Promise<PredictionResult> {
    if (!this.model) {
      throw new Error('ML model not initialized');
    }

    const inputTensor = tf.tensor2d([[
      ...features.historical_roi.slice(0, 5),
      ...features.bookmaker_reliability.slice(0, 3),
      features.market_volatility,
      features.time_to_event
    ]]);

    const prediction = this.model.predict(inputTensor) as tf.Tensor;
    const values = await prediction.data();

    inputTensor.dispose();
    prediction.dispose();

    return {
      confidence: Math.max(0, Math.min(1, values[0])),
      expectedROI: Math.max(0, values[1]),
      riskScore: Math.max(0, Math.min(1, values[2])),
      timeDecayFactor: Math.max(0, Math.min(1, values[3])),
      recommendedStake: this.calculateRecommendedStake(values[0], values[2])
    };
  }

  private calculateRecommendedStake(confidence: number, risk: number): number {
    // Kelly Criterion-based stake calculation
    const kellyFraction = (confidence - (1 - confidence)) / confidence;
    const riskAdjustment = 1 - risk;
    return Math.max(0, Math.min(0.25, kellyFraction * riskAdjustment));
  }

  async trainModel(trainingData: any[]) {
    if (this.isTraining || !this.model) return;
    
    this.isTraining = true;
    
    try {
      // Prepare training data
      const xs = tf.tensor2d(trainingData.map(d => d.features));
      const ys = tf.tensor2d(trainingData.map(d => d.labels));

      // Train model
      await this.model.fit(xs, ys, {
        epochs: 10,
        batchSize: 32,
        validationSplit: 0.2,
        verbose: 0
      });

      xs.dispose();
      ys.dispose();
    } finally {
      this.isTraining = false;
    }
  }
}

export const mlPredictor = new MLPredictor();

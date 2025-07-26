import { describe, it, expect, beforeAll } from 'vitest';
import { TrueProbabilityPredictor, ValueBetClassifier, AnomalyDetector, MLModelsManager } from '../../server/services/ml-models';

describe('ML Models Integration Tests', () => {
  let trueProbabilityPredictor: TrueProbabilityPredictor;
  let valueBetClassifier: ValueBetClassifier;
  let anomalyDetector: AnomalyDetector;
  let mlModelsManager: MLModelsManager;

  beforeAll(() => {
    trueProbabilityPredictor = new TrueProbabilityPredictor();
    valueBetClassifier = new ValueBetClassifier();
    anomalyDetector = new AnomalyDetector();
    mlModelsManager = new MLModelsManager();
  });

  describe('TrueProbabilityPredictor', () => {
    it('should generate realistic historical data', () => {
      const historicalData = trueProbabilityPredictor.generateMockHistoricalData();
      
      expect(historicalData).toHaveLength(20); // sequence length
      expect(historicalData[0]).toHaveLength(8); // feature count
      
      // Check odds ranges
      historicalData.forEach(dataPoint => {
        expect(dataPoint[0]).toBeGreaterThanOrEqual(1.8); // home odds
        expect(dataPoint[0]).toBeLessThanOrEqual(3.0);
        expect(dataPoint[1]).toBeGreaterThanOrEqual(3.0); // draw odds
        expect(dataPoint[1]).toBeLessThanOrEqual(4.5);
        expect(dataPoint[2]).toBeGreaterThanOrEqual(2.5); // away odds
        expect(dataPoint[2]).toBeLessThanOrEqual(4.5);
      });
    });

    it('should predict probabilities that sum to 1', async () => {
      const historicalData = trueProbabilityPredictor.generateMockHistoricalData();
      const prediction = await trueProbabilityPredictor.predict(historicalData);
      
      const total = prediction.probabilities.home + 
                   prediction.probabilities.draw + 
                   prediction.probabilities.away;
      
      expect(total).toBeCloseTo(1.0, 2); // Sum should be 1 within 2 decimal places
      expect(prediction.confidence).toBeGreaterThanOrEqual(0.6);
      expect(prediction.confidence).toBeLessThanOrEqual(0.95);
      expect(prediction.metadata.modelVersion).toContain('lstm');
    });
  });

  describe('ValueBetClassifier', () => {
    it('should classify value bets correctly with positive EV', async () => {
      const input = {
        impliedProbability: 0.45, // 2.22 odds
        trueProbability: 0.55,    // Better true probability
        odds: 2.22,
        marketLiquidity: 0.85,
        timeToEvent: 12,
        historicalAccuracy: 0.78
      };

      const classification = await valueBetClassifier.classify(input);
      
      expect(classification.expectedValue).toBeGreaterThan(0); // Positive EV
      expect(classification.kellyFraction).toBeGreaterThan(0);
      expect(classification.kellyFraction).toBeLessThanOrEqual(0.25); // Max 25%
      expect(['strong_buy', 'buy', 'hold', 'avoid']).toContain(classification.recommendation);
    });

    it('should avoid negative EV bets', async () => {
      const input = {
        impliedProbability: 0.60, // 1.67 odds
        trueProbability: 0.40,    // Worse true probability
        odds: 1.67,
        marketLiquidity: 0.85,
        timeToEvent: 12,
        historicalAccuracy: 0.78
      };

      const classification = await valueBetClassifier.classify(input);
      
      expect(classification.expectedValue).toBeLessThan(0); // Negative EV
      expect(classification.kellyFraction).toBe(0); // No bet recommended
      expect(classification.recommendation).toBe('avoid');
    });
  });

  describe('AnomalyDetector', () => {
    it('should detect normal predictions as non-anomalous', async () => {
      const normalPrediction = {
        probabilities: { home: 0.45, draw: 0.25, away: 0.30 },
        confidence: 0.85,
        processingTimeMs: 150,
        modelAccuracy: 0.82
      };

      const detection = await anomalyDetector.detectAnomaly(normalPrediction);
      
      expect(detection.isAnomaly).toBe(false);
      expect(detection.severity).toBe('low');
      expect(detection.recommendation).toContain('normal');
    });

    it('should detect anomalous predictions', async () => {
      const anomalousPrediction = {
        probabilities: { home: 0.95, draw: 0.03, away: 0.02 }, // Extreme probability
        confidence: 0.25, // Very low confidence
        processingTimeMs: 800, // Very high processing time
        modelAccuracy: 0.45 // Low accuracy
      };

      const detection = await anomalyDetector.detectAnomaly(anomalousPrediction);
      
      expect(detection.isAnomaly).toBe(true);
      expect(['medium', 'high', 'critical']).toContain(detection.severity);
      expect(detection.reasons).toHaveLength.greaterThan(0);
      expect(detection.recommendation).toContain('caution');
    });

    it('should provide model statistics', () => {
      const stats = anomalyDetector.getModelStats();
      
      expect(stats.totalSamples).toBeGreaterThan(0);
      expect(stats.contaminationRate).toBe(0.1);
      expect(stats.isHealthy).toBe(true);
      expect(stats.lastTrainingTime).toBeInstanceOf(Date);
    });
  });

  describe('MLModelsManager Integration', () => {
    it('should provide comprehensive prediction with all models', async () => {
      const prediction = await mlModelsManager.getComprehensivePrediction('test_match_001');
      
      // Check structure
      expect(prediction.eventId).toBe('test_match_001');
      expect(prediction.trueProbability).toBeDefined();
      expect(prediction.valueBet).toBeDefined();
      expect(prediction.anomalyDetection).toBeDefined();
      expect(prediction.overallRecommendation).toBeDefined();
      
      // Check true probability
      const totalProb = prediction.trueProbability.probabilities.home + 
                       prediction.trueProbability.probabilities.draw + 
                       prediction.trueProbability.probabilities.away;
      expect(totalProb).toBeCloseTo(1.0, 2);
      
      // Check value bet analysis
      expect(typeof prediction.valueBet.isValueBet).toBe('boolean');
      expect(prediction.valueBet.confidence).toBeGreaterThan(0);
      expect(prediction.valueBet.confidence).toBeLessThanOrEqual(1);
      
      // Check anomaly detection
      expect(typeof prediction.anomalyDetection.isAnomaly).toBe('boolean');
      expect(['low', 'medium', 'high', 'critical']).toContain(prediction.anomalyDetection.severity);
      
      // Check overall recommendation
      expect(['strong_recommend', 'recommend', 'neutral', 'caution', 'avoid'])
        .toContain(prediction.overallRecommendation);
    });

    it('should provide health status for all models', async () => {
      const health = await mlModelsManager.getModelHealth();
      
      expect(health.trueProbabilityPredictor.status).toBe('healthy');
      expect(health.trueProbabilityPredictor.version).toContain('lstm');
      
      expect(health.valueBetClassifier.status).toBe('healthy');
      expect(health.valueBetClassifier.accuracy).toBeGreaterThan(0.8);
      
      expect(health.anomalyDetector.status).toBe('healthy');
      expect(health.anomalyDetector.samples).toBeGreaterThan(0);
      
      expect(health.overall.healthy).toBe(true);
      expect(health.overall.lastCheck).toBeInstanceOf(Date);
    });

    it('should handle multiple concurrent predictions', async () => {
      const eventIds = ['match_001', 'match_002', 'match_003'];
      
      const predictions = await Promise.all(
        eventIds.map(id => mlModelsManager.getComprehensivePrediction(id))
      );
      
      expect(predictions).toHaveLength(3);
      predictions.forEach((prediction, index) => {
        expect(prediction.eventId).toBe(eventIds[index]);
        expect(prediction.trueProbability).toBeDefined();
        expect(prediction.valueBet).toBeDefined();
        expect(prediction.anomalyDetection).toBeDefined();
      });
    });
  });

  describe('Error Handling and Resilience', () => {
    it('should handle invalid input gracefully', async () => {
      const invalidInput = {
        impliedProbability: -0.5, // Invalid negative probability
        trueProbability: 1.5,     // Invalid > 1 probability
        odds: -1,                 // Invalid negative odds
        marketLiquidity: 2,       // Invalid > 1 liquidity
        timeToEvent: -5,          // Invalid negative time
        historicalAccuracy: 1.2   // Invalid > 1 accuracy
      };

      // Should not throw, but handle gracefully
      const classification = await valueBetClassifier.classify(invalidInput);
      expect(classification).toBeDefined();
      expect(classification.recommendation).toBe('avoid');
    });

    it('should maintain performance under load', async () => {
      const startTime = Date.now();
      
      // Run 10 predictions simultaneously
      const promises = Array.from({ length: 10 }, (_, i) => 
        mlModelsManager.getComprehensivePrediction(`load_test_${i}`)
      );
      
      const results = await Promise.all(promises);
      const duration = Date.now() - startTime;
      
      expect(results).toHaveLength(10);
      expect(duration).toBeLessThan(5000); // Should complete within 5 seconds
      
      // All results should be valid
      results.forEach(result => {
        expect(result.eventId).toMatch(/^load_test_\d+$/);
        expect(result.trueProbability).toBeDefined();
        expect(result.valueBet).toBeDefined();
        expect(result.anomalyDetection).toBeDefined();
      });
    });
  });
});
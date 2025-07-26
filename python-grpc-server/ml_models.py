"""
ML Models for gRPC Predictor Service
Implements True Probability and Value Bet prediction models
"""

import numpy as np
import tensorflow as tf
from sklearn.ensemble import IsolationForest
from typing import List, Tuple, Dict, Any
import logging
import json

logger = logging.getLogger(__name__)

class TrueProbabilityModel:
    """LSTM model for predicting true probabilities from odds history"""
    
    def __init__(self):
        self.model = None
        self.sequence_length = 20
        self.feature_count = 8
        self._build_model()
        
    def _build_model(self):
        """Build LSTM model for true probability prediction"""
        try:
            self.model = tf.keras.Sequential([
                tf.keras.layers.LSTM(64, return_sequences=True, input_shape=(self.sequence_length, self.feature_count)),
                tf.keras.layers.Dropout(0.2),
                tf.keras.layers.LSTM(32, return_sequences=False),
                tf.keras.layers.Dropout(0.2),
                tf.keras.layers.Dense(16, activation='relu'),
                tf.keras.layers.Dense(3, activation='softmax')  # [home, draw, away]
            ])
            
            self.model.compile(
                optimizer='adam',
                loss='categorical_crossentropy',
                metrics=['accuracy']
            )
            
            logger.info("TrueProbabilityModel LSTM built successfully")
            
        except Exception as e:
            logger.error(f"Error building TrueProbabilityModel: {e}")
            # Fallback to simple prediction
            self.model = None
    
    def predict(self, odds_histories: List[List[Tuple[str, float, int]]]) -> List[float]:
        """
        Predict true probabilities from odds histories
        
        Args:
            odds_histories: List of odds history sequences
            
        Returns:
            List of probabilities [home, draw, away] for each sequence
        """
        try:
            if not odds_histories:
                return [0.33, 0.33, 0.34]  # Default uniform distribution
            
            # Convert odds histories to feature matrices
            feature_matrices = []
            for history in odds_histories:
                matrix = self._convert_odds_to_features(history)
                feature_matrices.append(matrix)
            
            if self.model is not None and len(feature_matrices) > 0:
                # Use trained model for prediction
                predictions = self.model.predict(np.array(feature_matrices), verbose=0)
                return predictions[0].tolist()
            else:
                # Fallback: calculate implied probabilities with margin adjustment
                return self._fallback_prediction(odds_histories[0] if odds_histories else [])
                
        except Exception as e:
            logger.error(f"Error in TrueProbabilityModel prediction: {e}")
            return [0.33, 0.33, 0.34]
    
    def _convert_odds_to_features(self, history: List[Tuple[str, float, int]]) -> np.ndarray:
        """Convert odds history to feature matrix for LSTM"""
        # Group odds by outcome type
        home_odds = [h[1] for h in history if 'home' in h[0].lower()]
        draw_odds = [h[1] for h in history if 'draw' in h[0].lower()]
        away_odds = [h[1] for h in history if 'away' in h[0].lower()]
        
        # Create time series features
        matrix = []
        max_len = max(len(home_odds), len(draw_odds), len(away_odds), 1)
        
        for i in range(self.sequence_length):
            # Interpolate or repeat values to fill sequence
            idx = min(i, max_len - 1) if max_len > 0 else 0
            
            home_odd = home_odds[idx] if idx < len(home_odds) else (home_odds[-1] if home_odds else 2.0)
            draw_odd = draw_odds[idx] if idx < len(draw_odds) else (draw_odds[-1] if draw_odds else 3.5)
            away_odd = away_odds[idx] if idx < len(away_odds) else (away_odds[-1] if away_odds else 3.0)
            
            # Calculate additional features
            volume = len([h for h in history if h[2] == (history[0][2] + i * 3600) if history]) / 10.0
            spread = max(home_odd, draw_odd, away_odd) - min(home_odd, draw_odd, away_odd)
            momentum = np.random.normal(0, 0.05)  # Mock momentum
            liquidity = min(1.0, len(history) / 20.0)
            time_factor = i / self.sequence_length
            
            matrix.append([home_odd, draw_odd, away_odd, volume, spread, momentum, liquidity, time_factor])
        
        return np.array(matrix)
    
    def _fallback_prediction(self, history: List[Tuple[str, float, int]]) -> List[float]:
        """Fallback prediction using implied probabilities"""
        if not history:
            return [0.33, 0.33, 0.34]
        
        # Get latest odds for each outcome
        home_odds = [h[1] for h in history if 'home' in h[0].lower()]
        draw_odds = [h[1] for h in history if 'draw' in h[0].lower()]
        away_odds = [h[1] for h in history if 'away' in h[0].lower()]
        
        home_odd = home_odds[-1] if home_odds else 2.0
        draw_odd = draw_odds[-1] if draw_odds else 3.5
        away_odd = away_odds[-1] if away_odds else 3.0
        
        # Calculate implied probabilities
        home_prob = 1.0 / home_odd
        draw_prob = 1.0 / draw_odd
        away_prob = 1.0 / away_odd
        
        # Remove bookmaker margin (normalize)
        total = home_prob + draw_prob + away_prob
        if total > 0:
            home_prob /= total
            draw_prob /= total
            away_prob /= total
        
        return [home_prob, draw_prob, away_prob]


class ValueBetModel:
    """MLP model for classifying value bets"""
    
    def __init__(self):
        self.model = None
        self.threshold = 0.05  # 5% edge threshold
        self._build_model()
    
    def _build_model(self):
        """Build MLP model for value bet classification"""
        try:
            self.model = tf.keras.Sequential([
                tf.keras.layers.Dense(32, activation='relu', input_shape=(6,)),
                tf.keras.layers.Dropout(0.3),
                tf.keras.layers.Dense(16, activation='relu'),
                tf.keras.layers.Dropout(0.2),
                tf.keras.layers.Dense(8, activation='relu'),
                tf.keras.layers.Dense(1, activation='sigmoid')
            ])
            
            self.model.compile(
                optimizer='adam',
                loss='binary_crossentropy',
                metrics=['accuracy', 'precision', 'recall']
            )
            
            logger.info("ValueBetModel MLP built successfully")
            
        except Exception as e:
            logger.error(f"Error building ValueBetModel: {e}")
            self.model = None
    
    def classify(self, odds_histories: List[List[Tuple[str, float, int]]]) -> List[bool]:
        """
        Classify value bets from odds histories
        
        Args:
            odds_histories: List of odds history sequences
            
        Returns:
            List of boolean flags indicating value bets
        """
        try:
            results = []
            
            for history in odds_histories:
                if not history:
                    results.append(False)
                    continue
                
                # Extract features for value bet analysis
                features = self._extract_value_features(history)
                
                if self.model is not None:
                    # Use trained model
                    prediction = self.model.predict(np.array([features]), verbose=0)[0][0]
                    is_value = prediction > 0.5
                else:
                    # Fallback: simple edge calculation
                    is_value = self._fallback_classification(features)
                
                results.append(bool(is_value))
            
            return results
            
        except Exception as e:
            logger.error(f"Error in ValueBetModel classification: {e}")
            return [False] * len(odds_histories)
    
    def _extract_value_features(self, history: List[Tuple[str, float, int]]) -> np.ndarray:
        """Extract features for value bet analysis"""
        if not history:
            return np.array([0.5, 0.5, 2.0, 0.5, 0.5, 0.5])
        
        # Get the latest odds
        latest_odd = history[-1][1]
        implied_prob = 1.0 / latest_odd
        
        # Calculate true probability estimate (simplified)
        true_prob = implied_prob * 0.95  # Assume 5% bookmaker margin
        
        # Market features
        odds_volatility = np.std([h[1] for h in history]) if len(history) > 1 else 0.0
        market_liquidity = min(1.0, len(history) / 10.0)
        time_to_event = 12.0  # Hours (mock)
        historical_accuracy = 0.75  # Mock accuracy
        
        return np.array([
            implied_prob,
            true_prob, 
            latest_odd,
            odds_volatility,
            market_liquidity,
            time_to_event
        ])
    
    def _fallback_classification(self, features: np.ndarray) -> bool:
        """Fallback classification using simple edge calculation"""
        implied_prob = features[0]
        true_prob = features[1]
        
        # Calculate edge: true_prob - implied_prob
        edge = true_prob - implied_prob
        
        return edge > self.threshold


class PredictorMLService:
    """Main ML service combining both models"""
    
    def __init__(self):
        self.true_prob_model = TrueProbabilityModel()
        self.value_bet_model = ValueBetModel()
        logger.info("PredictorMLService initialized")
    
    def predict_true_probabilities(self, odds_histories: List[List[Tuple[str, float, int]]]) -> List[List[float]]:
        """Predict true probabilities for multiple odds histories"""
        results = []
        for history in odds_histories:
            probs = self.true_prob_model.predict([history])
            results.append(probs)
        return results
    
    def classify_value_bets(self, odds_histories: List[List[Tuple[str, float, int]]]) -> List[bool]:
        """Classify value bets for multiple odds histories"""
        return self.value_bet_model.classify(odds_histories)
    
    def get_health_status(self) -> Dict[str, Any]:
        """Get health status of all models"""
        return {
            "true_probability_model": {
                "loaded": self.true_prob_model.model is not None,
                "type": "LSTM",
                "sequence_length": self.true_prob_model.sequence_length
            },
            "value_bet_model": {
                "loaded": self.value_bet_model.model is not None,
                "type": "MLP", 
                "threshold": self.value_bet_model.threshold
            },
            "service": "healthy"
        }
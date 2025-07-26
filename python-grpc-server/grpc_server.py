#!/usr/bin/env python3
"""
Python gRPC Server for ML Predictions
Implements the Predictor service with TrueProbability and ValueBet models
"""

import grpc
from concurrent import futures
import logging
import time
import sys
import os
from typing import List, Tuple

# Add generated proto files to path
sys.path.append(os.path.join(os.path.dirname(__file__), 'generated'))

try:
    import predict_pb2
    import predict_pb2_grpc
except ImportError:
    print("Error: Generated protobuf files not found. Run generate_proto.py first.")
    sys.exit(1)

from ml_models import PredictorMLService

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


class PredictorServicer(predict_pb2_grpc.PredictorServicer):
    """Implementation of the Predictor gRPC service"""
    
    def __init__(self):
        """Initialize the predictor service with ML models"""
        logger.info("Initializing PredictorServicer...")
        self.ml_service = PredictorMLService()
        logger.info("PredictorServicer initialized successfully")
    
    def PredictTrueProbability(self, request, context):
        """
        Predict true probabilities from odds history
        
        Args:
            request: PredictRequest with odds_history
            context: gRPC context
            
        Returns:
            PredictResponse with probabilities array
        """
        try:
            logger.info(f"PredictTrueProbability request received with {len(request.odds_history)} odds entries")
            
            # Convert gRPC request to internal format
            odds_history = self._convert_odds_history(request.odds_history)
            
            # Get prediction from ML model
            probabilities = self.ml_service.predict_true_probabilities([odds_history])
            
            # Create response
            response = predict_pb2.PredictResponse()
            if probabilities and len(probabilities) > 0:
                response.probabilities.extend(probabilities[0])
            else:
                # Default uniform probabilities
                response.probabilities.extend([0.33, 0.33, 0.34])
            
            logger.info(f"PredictTrueProbability returning: {list(response.probabilities)}")
            return response
            
        except Exception as e:
            logger.error(f"Error in PredictTrueProbability: {e}")
            context.set_code(grpc.StatusCode.INTERNAL)
            context.set_details(f"Prediction failed: {str(e)}")
            return predict_pb2.PredictResponse()
    
    def ClassifyValueBet(self, request, context):
        """
        Classify value bets from odds history
        
        Args:
            request: PredictRequest with odds_history
            context: gRPC context
            
        Returns:
            ClassifyResponse with is_value_bet flags
        """
        try:
            logger.info(f"ClassifyValueBet request received with {len(request.odds_history)} odds entries")
            
            # Convert gRPC request to internal format
            odds_history = self._convert_odds_history(request.odds_history)
            
            # Group by bookmaker and create individual histories
            bookmaker_histories = self._group_by_bookmaker(odds_history)
            
            # Classify each bookmaker's odds as value bet
            classifications = self.ml_service.classify_value_bets(list(bookmaker_histories.values()))
            
            # Create response
            response = predict_pb2.ClassifyResponse()
            response.is_value_bet.extend(classifications)
            
            logger.info(f"ClassifyValueBet returning: {list(response.is_value_bet)}")
            return response
            
        except Exception as e:
            logger.error(f"Error in ClassifyValueBet: {e}")
            context.set_code(grpc.StatusCode.INTERNAL)
            context.set_details(f"Classification failed: {str(e)}")
            return predict_pb2.ClassifyResponse()
    
    def _convert_odds_history(self, grpc_odds_history) -> List[Tuple[str, float, int]]:
        """Convert gRPC OddsHistory to internal format"""
        history = []
        for odds_entry in grpc_odds_history:
            history.append((
                odds_entry.bookmaker,
                float(odds_entry.odd),
                int(odds_entry.timestamp)
            ))
        return history
    
    def _group_by_bookmaker(self, odds_history: List[Tuple[str, float, int]]) -> dict:
        """Group odds history by bookmaker"""
        groups = {}
        for bookmaker, odd, timestamp in odds_history:
            if bookmaker not in groups:
                groups[bookmaker] = []
            groups[bookmaker].append((bookmaker, odd, timestamp))
        return groups


def serve(port: int = 50051, max_workers: int = 4):
    """
    Start the gRPC server
    
    Args:
        port: Port to listen on
        max_workers: Maximum number of worker threads
    """
    # Create gRPC server
    server = grpc.server(futures.ThreadPoolExecutor(max_workers=max_workers))
    
    # Add service to server
    predictor_servicer = PredictorServicer()
    predict_pb2_grpc.add_PredictorServicer_to_server(predictor_servicer, server)
    
    # Bind to port
    listen_addr = f'[::]:{port}'
    server.add_insecure_port(listen_addr)
    
    # Start server
    logger.info(f"Starting gRPC server on {listen_addr}")
    server.start()
    
    try:
        logger.info("gRPC server started successfully. Waiting for termination...")
        server.wait_for_termination()
    except KeyboardInterrupt:
        logger.info("Received shutdown signal")
        server.stop(5)
        logger.info("gRPC server stopped")


def main():
    """Main entry point"""
    import argparse
    
    parser = argparse.ArgumentParser(description='Python gRPC ML Predictor Server')
    parser.add_argument('--port', type=int, default=50051, help='Port to listen on')
    parser.add_argument('--workers', type=int, default=4, help='Number of worker threads')
    parser.add_argument('--log-level', default='INFO', help='Logging level')
    
    args = parser.parse_args()
    
    # Set logging level
    logging.getLogger().setLevel(getattr(logging, args.log_level.upper()))
    
    # Start server
    serve(port=args.port, max_workers=args.workers)


if __name__ == '__main__':
    main()
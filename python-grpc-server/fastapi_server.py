#!/usr/bin/env python3
"""
FastAPI server that runs alongside gRPC server
Provides REST API endpoints and health checks
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import asyncio
import threading
import uvicorn
import logging
from typing import List, Dict, Any, Optional
import time

from grpc_server import serve as grpc_serve
from ml_models import PredictorMLService

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# FastAPI app
app = FastAPI(
    title="ML Predictor Service",
    description="FastAPI + gRPC ML Prediction Service for Sports Betting",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global ML service instance
ml_service = None
grpc_server_thread = None


# Pydantic models for API
class OddsEntry(BaseModel):
    bookmaker: str
    odd: float
    timestamp: int


class PredictionRequest(BaseModel):
    odds_history: List[OddsEntry]


class PredictionResponse(BaseModel):
    probabilities: List[float]
    success: bool
    processing_time_ms: float


class ClassificationResponse(BaseModel):
    is_value_bet: List[bool]
    success: bool
    processing_time_ms: float


class HealthResponse(BaseModel):
    status: str
    grpc_running: bool
    models: Dict[str, Any]
    timestamp: float


@app.on_event("startup")
async def startup_event():
    """Initialize services on startup"""
    global ml_service, grpc_server_thread
    
    logger.info("Starting FastAPI + gRPC ML Predictor Service...")
    
    # Initialize ML service
    ml_service = PredictorMLService()
    
    # Start gRPC server in background thread
    grpc_server_thread = threading.Thread(
        target=grpc_serve,
        kwargs={"port": 50051, "max_workers": 4},
        daemon=True
    )
    grpc_server_thread.start()
    
    # Wait a moment for gRPC server to start
    await asyncio.sleep(2)
    
    logger.info("FastAPI + gRPC service started successfully")


@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "service": "ML Predictor Service",
        "version": "1.0.0",
        "description": "FastAPI + gRPC ML prediction service for sports betting",
        "endpoints": {
            "health": "/health",
            "predict": "/predict",
            "classify": "/classify",
            "docs": "/docs"
        }
    }


@app.get("/health", response_model=HealthResponse)
async def health_check():
    """Health check endpoint"""
    global ml_service, grpc_server_thread
    
    grpc_running = grpc_server_thread is not None and grpc_server_thread.is_alive()
    
    health_data = {
        "status": "healthy" if ml_service and grpc_running else "unhealthy",
        "grpc_running": grpc_running,
        "models": ml_service.get_health_status() if ml_service else {},
        "timestamp": time.time()
    }
    
    return health_data


@app.post("/predict", response_model=PredictionResponse)
async def predict_true_probability(request: PredictionRequest):
    """
    Predict true probabilities via REST API
    
    Args:
        request: PredictionRequest with odds history
        
    Returns:
        PredictionResponse with probabilities
    """
    start_time = time.time()
    
    try:
        if not ml_service:
            raise HTTPException(status_code=503, detail="ML service not available")
        
        # Convert request to internal format
        odds_history = [
            (entry.bookmaker, entry.odd, entry.timestamp)
            for entry in request.odds_history
        ]
        
        # Get prediction
        probabilities = ml_service.predict_true_probabilities([odds_history])
        
        processing_time = (time.time() - start_time) * 1000  # Convert to ms
        
        return PredictionResponse(
            probabilities=probabilities[0] if probabilities else [0.33, 0.33, 0.34],
            success=True,
            processing_time_ms=processing_time
        )
        
    except Exception as e:
        logger.error(f"Error in predict endpoint: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/classify", response_model=ClassificationResponse)
async def classify_value_bet(request: PredictionRequest):
    """
    Classify value bets via REST API
    
    Args:
        request: PredictionRequest with odds history
        
    Returns:
        ClassificationResponse with value bet flags
    """
    start_time = time.time()
    
    try:
        if not ml_service:
            raise HTTPException(status_code=503, detail="ML service not available")
        
        # Convert request to internal format
        odds_history = [
            (entry.bookmaker, entry.odd, entry.timestamp)
            for entry in request.odds_history
        ]
        
        # Group by bookmaker for classification
        bookmaker_groups = {}
        for bookmaker, odd, timestamp in odds_history:
            if bookmaker not in bookmaker_groups:
                bookmaker_groups[bookmaker] = []
            bookmaker_groups[bookmaker].append((bookmaker, odd, timestamp))
        
        # Classify each group
        classifications = ml_service.classify_value_bets(list(bookmaker_groups.values()))
        
        processing_time = (time.time() - start_time) * 1000  # Convert to ms
        
        return ClassificationResponse(
            is_value_bet=classifications,
            success=True,
            processing_time_ms=processing_time
        )
        
    except Exception as e:
        logger.error(f"Error in classify endpoint: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/models/status")
async def models_status():
    """Get detailed model status"""
    if not ml_service:
        raise HTTPException(status_code=503, detail="ML service not available")
    
    return ml_service.get_health_status()


if __name__ == "__main__":
    # Run FastAPI server
    uvicorn.run(
        app,
        host="0.0.0.0",
        port=8000,
        log_level="info"
    )
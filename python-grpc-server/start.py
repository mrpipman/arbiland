#!/usr/bin/env python3
"""
Startup script for Python gRPC + FastAPI ML Service
"""

import os
import sys
import subprocess
import logging
import time
from pathlib import Path

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


def generate_protobuf_files():
    """Generate Python protobuf files from proto definition"""
    logger.info("Generating Python protobuf files...")
    
    try:
        # Run the generate script
        result = subprocess.run([
            sys.executable, "generate_proto.py"
        ], capture_output=True, text=True, cwd=os.path.dirname(__file__))
        
        if result.returncode != 0:
            logger.error(f"Failed to generate protobuf files: {result.stderr}")
            return False
        
        logger.info("Protobuf files generated successfully")
        return True
        
    except Exception as e:
        logger.error(f"Error generating protobuf files: {e}")
        return False


def start_fastapi_server():
    """Start the FastAPI server (which includes gRPC)"""
    logger.info("Starting FastAPI + gRPC ML Service...")
    
    try:
        # Import and run FastAPI server
        from fastapi_server import app
        import uvicorn
        
        # Run server
        uvicorn.run(
            app,
            host="0.0.0.0",
            port=8000,
            log_level="info"
        )
        
    except Exception as e:
        logger.error(f"Error starting FastAPI server: {e}")
        return False


def main():
    """Main startup function"""
    logger.info("Starting Python ML Predictor Service...")
    
    # Step 1: Generate protobuf files
    if not generate_protobuf_files():
        logger.error("Failed to generate protobuf files, exiting")
        sys.exit(1)
    
    # Step 2: Start FastAPI server (with gRPC)
    start_fastapi_server()


if __name__ == "__main__":
    main()
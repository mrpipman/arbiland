#!/usr/bin/env python3
"""
Multi-server startup script for ML services
Starts both gRPC and FastAPI servers concurrently
"""

import asyncio
import logging
import multiprocessing
import os
import signal
import sys
from typing import List

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('/app/logs/servers.log'),
        logging.StreamHandler(sys.stdout)
    ]
)

logger = logging.getLogger(__name__)

class ServerManager:
    def __init__(self):
        self.processes: List[multiprocessing.Process] = []
        self.running = True
        
    def signal_handler(self, signum, frame):
        """Handle shutdown signals gracefully"""
        logger.info(f"Received signal {signum}, shutting down servers...")
        self.running = False
        self.shutdown()
        
    def start_grpc_server(self):
        """Start gRPC server in separate process"""
        try:
            import grpc_server
            port = int(os.getenv('GRPC_PORT', 50052))
            logger.info(f"Starting gRPC server on port {port}")
            grpc_server.serve(port)
        except Exception as e:
            logger.error(f"gRPC server failed: {e}")
            sys.exit(1)
            
    def start_fastapi_server(self):
        """Start FastAPI server in separate process"""
        try:
            import uvicorn
            import fastapi_server
            
            host = os.getenv('FASTAPI_HOST', '0.0.0.0')
            port = int(os.getenv('FASTAPI_PORT', 8000))
            
            logger.info(f"Starting FastAPI server on {host}:{port}")
            uvicorn.run(
                "fastapi_server:app",
                host=host,
                port=port,
                log_level="info",
                access_log=True
            )
        except Exception as e:
            logger.error(f"FastAPI server failed: {e}")
            sys.exit(1)
            
    async def start_servers(self):
        """Start both servers concurrently"""
        logger.info("Starting ML service servers...")
        
        # Register signal handlers
        signal.signal(signal.SIGTERM, self.signal_handler)
        signal.signal(signal.SIGINT, self.signal_handler)
        
        # Start gRPC server process
        grpc_process = multiprocessing.Process(
            target=self.start_grpc_server,
            name="gRPC-Server"
        )
        grpc_process.start()
        self.processes.append(grpc_process)
        
        # Start FastAPI server process
        fastapi_process = multiprocessing.Process(
            target=self.start_fastapi_server,
            name="FastAPI-Server"
        )
        fastapi_process.start()
        self.processes.append(fastapi_process)
        
        logger.info(f"Started {len(self.processes)} server processes")
        
        # Monitor processes
        try:
            while self.running:
                for process in self.processes:
                    if not process.is_alive():
                        logger.error(f"Process {process.name} died unexpectedly")
                        self.shutdown()
                        sys.exit(1)
                        
                # Check every 5 seconds
                import time
                time.sleep(5)
                
        except KeyboardInterrupt:
            logger.info("Received keyboard interrupt")
            self.shutdown()
            
    def shutdown(self):
        """Gracefully shutdown all processes"""
        logger.info("Shutting down servers...")
        
        for process in self.processes:
            if process.is_alive():
                logger.info(f"Terminating {process.name}")
                process.terminate()
                
        # Wait for graceful shutdown
        for process in self.processes:
            process.join(timeout=10)
            if process.is_alive():
                logger.warning(f"Force killing {process.name}")
                process.kill()
                
        logger.info("All servers stopped")

async def main():
    """Main entry point"""
    manager = ServerManager()
    await manager.start_servers()

if __name__ == "__main__":
    # Create logs directory if it doesn't exist
    os.makedirs('/app/logs', exist_ok=True)
    
    # For multiprocessing in containers
    multiprocessing.set_start_method('spawn', force=True)
    
    try:
        asyncio.run(main())
    except Exception as e:
        logger.error(f"Failed to start servers: {e}")
        sys.exit(1)
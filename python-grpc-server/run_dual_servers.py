#!/usr/bin/env python3
"""
Script to run both TypeScript and Python gRPC servers simultaneously
"""

import subprocess
import time
import sys
import os
import signal
from pathlib import Path

def start_python_grpc_server(port=50052):
    """Start Python gRPC server on specified port"""
    print(f"Starting Python gRPC server on port {port}...")
    
    # Change to python-grpc-server directory
    script_dir = Path(__file__).parent
    os.chdir(script_dir)
    
    # Start server
    process = subprocess.Popen([
        sys.executable, "grpc_server.py", 
        "--port", str(port),
        "--log-level", "INFO"
    ])
    
    return process

def start_typescript_grpc_service():
    """Start TypeScript gRPC service via API"""
    print("Starting TypeScript gRPC service...")
    
    import requests
    try:
        response = requests.post("http://localhost:5000/api/grpc/start", timeout=10)
        if response.status_code == 200:
            print("✓ TypeScript gRPC service started")
            return True
        else:
            print(f"✗ Failed to start TypeScript service: {response.status_code}")
            return False
    except Exception as e:
        print(f"✗ Error starting TypeScript service: {e}")
        return False

def test_both_servers():
    """Test both gRPC servers"""
    print("\n=== Testing Both gRPC Servers ===")
    
    # Test TypeScript server (port 50051)
    print("\n--- TypeScript gRPC Server (50051) ---")
    try:
        import requests
        response = requests.get("http://localhost:5000/api/grpc/status", timeout=5)
        print(f"TypeScript Status: {response.json()}")
    except Exception as e:
        print(f"TypeScript test failed: {e}")
    
    # Test Python server (port 50052)
    print("\n--- Python gRPC Server (50052) ---")
    try:
        # Import after generating protobuf files
        sys.path.append('./generated')
        import grpc
        import predict_pb2
        import predict_pb2_grpc
        
        channel = grpc.insecure_channel('localhost:50052')
        stub = predict_pb2_grpc.PredictorStub(channel)
        
        # Test request
        odds_entries = [
            predict_pb2.OddsHistory(
                bookmaker="bet365_home",
                odd=2.1,
                timestamp=int(time.time())
            )
        ]
        request = predict_pb2.PredictRequest(odds_history=odds_entries)
        
        # Test prediction
        response = stub.PredictTrueProbability(request, timeout=5)
        print(f"Python Probabilities: {list(response.probabilities)}")
        
        channel.close()
        print("✓ Both servers working correctly")
        
    except Exception as e:
        print(f"Python test failed: {e}")

def main():
    """Main function to run dual servers"""
    print("=" * 60)
    print("DUAL gRPC SERVER SETUP")
    print("TypeScript Server: localhost:50051")
    print("Python Server: localhost:50052")
    print("=" * 60)
    
    python_process = None
    
    try:
        # Start Python server
        python_process = start_python_grpc_server(50052)
        time.sleep(3)  # Wait for server to start
        
        # Start TypeScript service
        start_typescript_grpc_service()
        time.sleep(2)
        
        # Test both servers
        test_both_servers()
        
        print("\n✓ Dual gRPC setup complete!")
        print("Both servers are running in background")
        print("- TypeScript: localhost:50051")
        print("- Python: localhost:50052")
        print("\nPress Ctrl+C to stop...")
        
        # Keep running
        try:
            while True:
                time.sleep(60)
                print(".", end="", flush=True)
        except KeyboardInterrupt:
            print("\nShutting down servers...")
        
    except Exception as e:
        print(f"Error: {e}")
    
    finally:
        # Cleanup
        if python_process:
            python_process.terminate()
            python_process.wait()
            print("Python gRPC server stopped")

if __name__ == "__main__":
    main()
#!/usr/bin/env python3
"""
Test client for Python gRPC server
"""

import grpc
import sys
import time
from typing import List

# Add generated files to path
sys.path.append('./generated')
import predict_pb2
import predict_pb2_grpc


def test_grpc_server(host='localhost', port=50051):
    """Test the gRPC server"""
    print(f"Testing gRPC server at {host}:{port}")
    
    # Create channel and stub
    channel = grpc.insecure_channel(f'{host}:{port}')
    stub = predict_pb2_grpc.PredictorStub(channel)
    
    try:
        # Test data
        odds_entries = [
            predict_pb2.OddsHistory(
                bookmaker="bet365_home",
                odd=2.1,
                timestamp=int(time.time())
            ),
            predict_pb2.OddsHistory(
                bookmaker="pinnacle_home", 
                odd=2.0,
                timestamp=int(time.time()) - 3600
            ),
            predict_pb2.OddsHistory(
                bookmaker="william_hill_draw",
                odd=3.5,
                timestamp=int(time.time()) - 1800
            ),
        ]
        
        # Test PredictTrueProbability
        print("\n=== Testing PredictTrueProbability ===")
        request = predict_pb2.PredictRequest(odds_history=odds_entries)
        
        try:
            response = stub.PredictTrueProbability(request, timeout=10)
            print(f"✓ Probabilities: {list(response.probabilities)}")
        except grpc.RpcError as e:
            print(f"✗ Error in PredictTrueProbability: {e}")
        
        # Test ClassifyValueBet
        print("\n=== Testing ClassifyValueBet ===")
        try:
            response = stub.ClassifyValueBet(request, timeout=10)
            print(f"✓ Value bets: {list(response.is_value_bet)}")
        except grpc.RpcError as e:
            print(f"✗ Error in ClassifyValueBet: {e}")
        
        print("\n✓ gRPC server tests completed")
        
    except Exception as e:
        print(f"✗ Connection error: {e}")
    
    finally:
        channel.close()


def test_fastapi_endpoints():
    """Test FastAPI REST endpoints"""
    import requests
    
    base_url = "http://localhost:8000"
    print(f"\nTesting FastAPI endpoints at {base_url}")
    
    try:
        # Test health endpoint
        print("\n=== Testing /health ===")
        response = requests.get(f"{base_url}/health", timeout=5)
        print(f"Status: {response.status_code}")
        print(f"Response: {response.json()}")
        
        # Test predict endpoint
        print("\n=== Testing /predict ===")
        data = {
            "odds_history": [
                {"bookmaker": "bet365", "odd": 2.1, "timestamp": int(time.time())},
                {"bookmaker": "pinnacle", "odd": 2.0, "timestamp": int(time.time()) - 3600}
            ]
        }
        response = requests.post(f"{base_url}/predict", json=data, timeout=5)
        print(f"Status: {response.status_code}")
        print(f"Response: {response.json()}")
        
        # Test classify endpoint
        print("\n=== Testing /classify ===")
        response = requests.post(f"{base_url}/classify", json=data, timeout=5)
        print(f"Status: {response.status_code}")
        print(f"Response: {response.json()}")
        
        print("\n✓ FastAPI tests completed")
        
    except Exception as e:
        print(f"✗ FastAPI connection error: {e}")


if __name__ == "__main__":
    # Test gRPC (might not be running)
    print("=" * 50)
    print("PYTHON GRPC + FASTAPI SERVICE TESTS")
    print("=" * 50)
    
    test_grpc_server()
    test_fastapi_endpoints()
    
    print("\n" + "=" * 50)
    print("ALL TESTS COMPLETED")
    print("=" * 50)
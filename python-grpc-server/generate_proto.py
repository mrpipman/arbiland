#!/usr/bin/env python3
"""
Script to generate Python gRPC code from proto file
"""

import subprocess
import os
import sys

def generate_grpc_code():
    """Generate Python gRPC code from proto file"""
    proto_file = "../proto/predict.proto"
    output_dir = "./generated"
    
    # Create output directory
    os.makedirs(output_dir, exist_ok=True)
    
    # Generate Python code from proto
    cmd = [
        sys.executable, "-m", "grpc_tools.protoc",
        f"--proto_path=../proto",
        f"--python_out={output_dir}",
        f"--grpc_python_out={output_dir}",
        "predict.proto"
    ]
    
    print(f"Running: {' '.join(cmd)}")
    result = subprocess.run(cmd, capture_output=True, text=True)
    
    if result.returncode != 0:
        print(f"Error generating gRPC code: {result.stderr}")
        return False
    
    print("Successfully generated Python gRPC code")
    return True

if __name__ == "__main__":
    generate_grpc_code()
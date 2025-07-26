# Multi-stage Docker build for Python ML gRPC Server
FROM python:3.11-slim as base

# Build argument for GPU support
ARG ENABLE_GPU=false

# Set working directory
WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    gcc \
    g++ \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements first for better caching
COPY requirements.txt .

# Install Python dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Conditional GPU support
RUN if [ "$ENABLE_GPU" = "true" ]; then \
    pip install --no-cache-dir tensorflow-gpu; \
    else \
    pip install --no-cache-dir tensorflow-cpu; \
    fi

# Production stage
FROM python:3.11-slim as production

WORKDIR /app

# Copy system dependencies from base
COPY --from=base /usr/local/lib/python3.11/site-packages /usr/local/lib/python3.11/site-packages
COPY --from=base /usr/local/bin /usr/local/bin

# Create non-root user for security
RUN useradd --create-home --shell /bin/bash mluser && \
    mkdir -p /app/models /app/logs && \
    chown -R mluser:mluser /app

# Copy application code
COPY . .

# Generate protobuf files
RUN python generate_proto.py

# Set proper permissions
RUN chown -R mluser:mluser /app

# Switch to non-root user
USER mluser

# Create models directory and set permissions
RUN mkdir -p models logs

# Environment variables
ENV PYTHONPATH=/app
ENV TF_CPP_MIN_LOG_LEVEL=2
ENV GRPC_PORT=50052
ENV FASTAPI_PORT=8000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=60s --retries=3 \
    CMD python -c "import grpc; grpc.channel_ready_future(grpc.insecure_channel('localhost:${GRPC_PORT}')).result(timeout=5)" || exit 1

# Expose ports
EXPOSE 50052 8000

# Start both gRPC and FastAPI servers
CMD ["python", "start_servers.py"]
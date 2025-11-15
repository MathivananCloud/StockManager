#!/bin/bash

# Stock Manager - GCP Cloud Run Deployment Script
# This script deploys the Stock Manager application to Google Cloud Run

set -e

# Configuration
PROJECT_ID=${GCP_PROJECT_ID:-"your-gcp-project-id"}
REGION=${GCP_REGION:-"us-central1"}
SERVICE_NAME="stock-manager"
IMAGE_NAME="gcr.io/${PROJECT_ID}/${SERVICE_NAME}"

# JWT Secret (generate a strong secret for production)
JWT_SECRET=${JWT_SECRET:-"mySecretKeyForJWTTokenGenerationAndValidation1234567890"}

echo "=================================="
echo "Stock Manager - GCP Deployment"
echo "=================================="
echo "Project ID: ${PROJECT_ID}"
echo "Region: ${REGION}"
echo "Service Name: ${SERVICE_NAME}"
echo ""

# Check if gcloud is installed
if ! command -v gcloud &> /dev/null; then
    echo "Error: gcloud CLI is not installed"
    echo "Please install it from: https://cloud.google.com/sdk/docs/install"
    exit 1
fi

# Set the project
echo "Setting GCP project..."
gcloud config set project ${PROJECT_ID}

# Enable required APIs
echo "Enabling required APIs..."
gcloud services enable cloudbuild.googleapis.com
gcloud services enable run.googleapis.com
gcloud services enable containerregistry.googleapis.com

# Build the Docker image
echo "Building Docker image..."
docker build -t ${IMAGE_NAME}:latest .

# Push to Google Container Registry
echo "Pushing image to GCR..."
docker push ${IMAGE_NAME}:latest

# Deploy to Cloud Run
echo "Deploying to Cloud Run..."
gcloud run deploy ${SERVICE_NAME} \
  --image ${IMAGE_NAME}:latest \
  --region ${REGION} \
  --platform managed \
  --allow-unauthenticated \
  --set-env-vars "JWT_SECRET=${JWT_SECRET},CORS_ORIGINS=*" \
  --memory 512Mi \
  --port 8080

# Get the service URL
SERVICE_URL=$(gcloud run services describe ${SERVICE_NAME} --region ${REGION} --format 'value(status.url)')

echo ""
echo "=================================="
echo "Deployment completed successfully!"
echo "=================================="
echo "Service URL: ${SERVICE_URL}"
echo ""
echo "Login page: ${SERVICE_URL}/login.html"
echo ""
echo ""

# GharBata – Deployment Guide

## 1. Overview

GharBata is deployed on an Ubuntu Amazon EC2 instance using Docker Compose.

GitHub Actions automates the process of building, scanning, publishing and deploying application images.

## 2. Deployment Requirements

The deployment environment requires:

- An AWS account.
- An EC2 Ubuntu instance.
- Docker Engine.
- Docker Compose.
- An attached EC2 IAM role with ECR read permissions.
- Amazon ECR repositories for frontend and backend images.
- AWS Systems Manager configured on the EC2 instance.
- Application environment configuration.
- A configured domain and HTTPS reverse proxy.

## 3. Application Configuration

Production environment variables are maintained on the EC2 instance.

The backend requires configuration for:

- MongoDB connection.
- Authentication.
- Session management.
- Payment integration.
- Cloudinary.
- OpenRouteService.
- Frontend and backend URLs.

Sensitive credentials must be configured securely and must never be committed to Git.

## 4. Container Deployment

The production Docker Compose configuration defines:

- Backend service.
- Frontend service.
- Caddy service.
- Container networking.
- Environment configuration.
- Persistent Caddy volumes.
- Container logging configuration.

Backend and frontend images are pulled from Amazon ECR using their commit-specific tags.

## 5. Automated Deployment

The normal deployment process is triggered by pushing changes to the GitHub `main` branch.

The workflow:

1. Builds backend and frontend Docker images.
2. Scans images with Trivy.
3. Authenticates with AWS through GitHub OIDC.
4. Pushes images to Amazon ECR.
5. Sends deployment commands through AWS Systems Manager.
6. Pulls the new images on EC2.
7. Updates the backend and frontend containers.
8. Performs an application health check.

## 6. Deployment Verification

The application health endpoint is:

https://gharbata.duckdns.org/health

A successful response includes:

- `status`: `healthy`
- `application`: `GharBata`
- `database`: `connected`

The running image versions can also be checked on EC2 using:

```bash
cd /home/ubuntu/gharbata
sudo docker compose images
```

The backend and frontend image tags should match the commit SHA deployed by GitHub Actions.

## 7. Important Operational Notes

- Verify the GitHub Actions workflow after each deployment.
- Check the application health endpoint.
- Review container logs when troubleshooting.
- Keep production environment variables secure.
- Preserve named Caddy volumes when updating containers.
- Update DuckDNS if the EC2 public IP changes.

## 8. Result

The deployment process provides a repeatable method for updating GharBata through GitHub Actions, Amazon ECR and AWS Systems Manager.

# GharBata – Dockerization and Container Management

## 1. Overview

Docker is used to containerize the GharBata frontend and backend applications.

Docker Compose manages the application services, their networking, persistent volumes and container configurations.

Containerization provides a consistent environment for building, testing and deploying the application.

## 2. Docker Architecture

GharBata uses three primary containers:

| Container | Technology | Responsibility |
|---|---|---|
| Frontend | Nginx | Serves the React application and proxies API requests |
| Backend | Node.js and Express | Handles application APIs and business logic |
| Caddy | Caddy | Provides HTTPS and reverse proxy functionality |

## 3. Frontend Dockerfile

The frontend uses a multi-stage Docker build.

### Build Stage

- Uses Node.js Alpine as the build environment.
- Installs dependencies using `npm ci`.
- Builds the React application using Vite.
- Supports build-time frontend environment variables.

### Runtime Stage

- Uses Nginx Alpine.
- Copies the generated frontend build into the Nginx web directory.
- Uses a custom Nginx configuration to serve the frontend and proxy backend requests.

Multi-stage builds keep the final frontend image smaller by excluding the Node.js build environment.

## 4. Backend Dockerfile

The backend also uses a multi-stage Docker build.

### Build Stage

- Uses Node.js Alpine.
- Installs application dependencies.

### Runtime Stage

- Uses a separate Node.js Alpine image.
- Installs production dependencies.
- Runs the application using `node server.js`.

The backend receives its runtime configuration and sensitive environment variables from the production environment rather than embedding secrets in the image.

## 5. Docker Compose

Docker Compose defines and manages the three application services.

It provides:

- Container configuration.
- Internal service networking.
- Image references from Amazon ECR.
- Environment configuration.
- Port mappings.
- Caddy configuration and persistent data volumes.
- Container log rotation.

The backend and frontend images use commit-specific tags during automated deployment.

## 6. Container Networking

The containers communicate through the Docker Compose network.

- Caddy receives external HTTP and HTTPS traffic.
- Nginx serves the frontend and proxies application requests.
- The backend processes API requests and communicates with MongoDB and external services.

## 7. Persistent Volumes

Docker named volumes preserve Caddy data and configuration across container updates.

The deployment process updates application containers without removing these persistent volumes.

## 8. Image Security and Optimization

The project uses:

- Multi-stage Docker builds.
- Alpine-based runtime images.
- Production-only backend dependencies.
- Trivy image vulnerability scanning.
- Docker log rotation.
- Commit-specific image tags.

## 9. Result

Docker and Docker Compose provide a consistent and manageable runtime environment for GharBata across local development and AWS deployment.

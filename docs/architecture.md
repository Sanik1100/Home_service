# GharBata – System Architecture

## 1. Overview

GharBata uses a containerized web application architecture deployed on Amazon Web Services (AWS).

The system consists of a React frontend, Node.js backend, MongoDB database, and supporting third-party services.

Docker Compose manages the application containers, while Caddy provides HTTPS and reverse-proxy functionality.

## 2. High-Level Architecture

The main components are:

- **Users:** Customers and service providers access GharBata through a web browser.
- **Domain:** DuckDNS provides the application domain.
- **HTTPS:** Caddy handles HTTPS certificates through Let's Encrypt.
- **Frontend:** React application served by Nginx.
- **Backend:** Node.js and Express.js application.
- **Database:** MongoDB stores application data.
- **Containerization:** Docker and Docker Compose manage application services.
- **Cloud Infrastructure:** Amazon EC2 hosts the application.

### 2.1 Visual Architecture Diagram

The following diagram illustrates the application runtime architecture and the supporting AWS deployment and monitoring workflow.

```mermaid
flowchart TB
    USER["Customers and Service Providers"]
    BROWSER["Web Browser"]
    DNS["DuckDNS Domain"]
    HTTPS["HTTPS - Let's Encrypt"]

    subgraph AWS["AWS ap-southeast-2 - EC2 Instance"]
        subgraph DOCKER["Docker Compose"]
            CADDY["Caddy Reverse Proxy"]
            NGINX["Frontend Container - Nginx"]
            BACKEND["Backend Container - Node.js / Express"]
        end
    end

    DB[("MongoDB Database")]
    SERVICES["External Services<br/>Google OAuth, Khalti,<br/>Cloudinary, OpenRouteService"]

    USER --> BROWSER
    BROWSER --> DNS
    DNS --> HTTPS
    HTTPS --> CADDY
    CADDY --> NGINX
    NGINX --> BACKEND
    BACKEND --> DB
    BACKEND --> SERVICES

    subgraph CICD["CI/CD - GitHub Actions"]
        GIT["GitHub Repository"]
        BUILD["Build and Test"]
        TRIVY["Trivy Security Scan"]
        OIDC["GitHub OIDC"]
        ECR[("Amazon ECR")]
        SSM["AWS Systems Manager"]
    end

    GIT --> BUILD
    BUILD --> TRIVY
    TRIVY --> OIDC
    OIDC --> ECR
    OIDC --> SSM
    ECR -->|"Pull container images"| BACKEND
    ECR -->|"Pull container images"| NGINX
    SSM -->|"Deployment commands"| AWS

    subgraph MONITORING["Monitoring and Alerting"]
        CW["Amazon CloudWatch"]
        SNS["Amazon SNS"]
        EMAIL["Email Notifications"]
    end

    AWS -->|"EC2 metrics"| CW
    DOCKER -->|"Container metrics"| CW
    BACKEND -->|"Application health"| CW
    CW --> SNS
    SNS --> EMAIL
```

## 3. Application Architecture
### Frontend

- Built with React and Vite.
- Styled using Tailwind CSS.
- Served through Nginx.
- Communicates with the backend through API requests.
- Uses Socket.IO for real-time communication.

### Backend

- Built with Node.js and Express.js.
- Provides REST APIs and application business logic.
- Handles authentication and authorization.
- Integrates payment, image management and mapping services.
- Connects to MongoDB.

### Database

- MongoDB stores users, service providers, bookings and other application data.
- Mongoose provides object data modeling.

## 4. Deployment Architecture

The application runs on an Amazon EC2 Ubuntu instance.

The deployment consists of three primary containers:

| Container | Responsibility |
|---|---|
| Frontend | Serves the React application through Nginx |
| Backend | Handles APIs and application logic |
| Caddy | Provides HTTPS and reverse proxy |

Docker Compose manages the containers and their networking.

## 5. CI/CD Architecture

GitHub Actions automates the deployment workflow.

1. Developer pushes changes to the GitHub main branch.
2. GitHub Actions starts the workflow.
3. Frontend and backend images are built.
4. Trivy scans the container images.
5. GitHub authenticates with AWS using OpenID Connect (OIDC).
6. Images are pushed to Amazon ECR.
7. AWS Systems Manager executes deployment commands on EC2.
8. EC2 pulls the new images and updates the application containers.
9. An application health check verifies deployment success.

## 6. Monitoring Architecture

Amazon CloudWatch monitors the EC2 instance, Docker containers and application health.

- EC2 CPU, memory, disk and swap metrics.
- Docker container CPU and memory metrics.
- Application health and database connectivity.
- CloudWatch alarms for abnormal conditions.
- Amazon SNS email notifications for alerts.

## 7. External Integrations

GharBata uses the following external services:

- Google OAuth for authentication.
- Khalti for payment integration.
- Cloudinary for profile image management.
- OpenRouteService for location and routing functionality.
- MongoDB for persistent application data.

## 8. Infrastructure Region

AWS Region: `ap-southeast-2` (Asia Pacific – Sydney)

## 9. Architecture Summary

The architecture combines containerization, automated CI/CD, AWS infrastructure, HTTPS security and monitoring to provide a repeatable deployment process for GharBata.

# GharBata – Home Service Platform

GharBata is a web-based home service platform developed to connect customers with service providers. It allows customers to discover and book home services while enabling service providers to manage their service offerings and bookings.

The project was initially developed as a semester project and later extended with real-world DevOps practices, including containerization, CI/CD automation, AWS deployment, security scanning, HTTPS and monitoring.

## Project Objectives

- Build a platform connecting customers and home service providers.
- Provide service discovery and booking functionality.
- Support communication between customers and service providers.
- Integrate online payment functionality.
- Implement a reliable and repeatable deployment workflow.
- Apply practical DevOps and cloud infrastructure practices.

## Key Application Features

- Customer and service provider authentication.
- Service discovery and booking management.
- Real-time communication using Socket.IO.
- Google OAuth authentication.
- Khalti payment integration.
- Cloudinary profile image management.
- Location-based services and route integration.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Real-time Communication | Socket.IO |
| Authentication | Passport.js, Google OAuth |
| Payment Integration | Khalti |
| Image Management | Cloudinary |
| Mapping | OpenRouteService |
| Web Server | Nginx |
| Containerization | Docker, Docker Compose |
| Cloud Platform | AWS |
| CI/CD | GitHub Actions |
| Container Registry | Amazon ECR |
| Security Scanning | Trivy |
| Deployment | AWS Systems Manager (SSM) |
| Monitoring | Amazon CloudWatch |
| Domain & HTTPS | DuckDNS, Caddy, Let's Encrypt |

## DevOps Implementation

The application has been extended with a practical DevOps workflow:

- Dockerized frontend and backend services.
- Automated CI/CD pipeline using GitHub Actions.
- AWS authentication using GitHub OIDC.
- Container image vulnerability scanning with Trivy.
- Container image storage in Amazon ECR.
- Automated EC2 deployment using AWS Systems Manager.
- HTTPS configuration using Caddy and Let's Encrypt.
- Application and infrastructure monitoring using CloudWatch.
- CloudWatch alarms and email notifications through SNS.

## Live Application

https://gharbata.duckdns.org

## Repository

GitHub: https://github.com/Sanik1100/Home_service

## Documentation

Detailed technical documentation is available in the [`docs/`](docs/README.md) directory.

The documentation covers:

- System architecture and infrastructure.
- AWS services and IAM configuration.
- CI/CD pipeline implementation.
- Dockerization and container management.
- Domain configuration and HTTPS.
- Monitoring and alerting.
- Security implementation.
- Deployment and troubleshooting.

Start with the [Documentation Index](docs/README.md).

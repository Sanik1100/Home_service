# GharBata – Security Implementation

## 1. Overview

Security is an important part of the GharBata DevOps implementation.

The project incorporates security practices across application configuration, container images, AWS permissions, CI/CD authentication and network access.

## 2. Secrets Management

Sensitive application credentials are managed through environment variables.

Examples include:

- MongoDB connection URI.
- Google OAuth credentials.
- Khalti payment credentials.
- Cloudinary API credentials.
- OpenRouteService API key.
- Session secrets.

Security practices include:

- Environment files are excluded from Git using `.gitignore`.
- Secrets are not hardcoded into application source code.
- Production environment configuration is maintained on the EC2 instance.
- Sensitive values are not included in Docker images.

## 3. AWS IAM Security

IAM roles provide controlled access to AWS services.

### GitHub Actions

GitHub Actions assumes an AWS IAM role through OIDC.

This avoids storing long-term AWS access keys in GitHub repository secrets.

### EC2 Instance

The EC2 instance uses an attached IAM role to access required AWS services.

Its permissions support ECR image pulls, Systems Manager communication and CloudWatch monitoring.

### Least Privilege

IAM policies restrict permissions to the resources and actions required by the deployment workflow.

## 4. Container Image Security

Trivy is integrated into the CI/CD pipeline to scan backend and frontend Docker images.

The pipeline checks for high and critical vulnerabilities according to its configured scanning policy.

Additional practices include:

- Multi-stage Docker builds.
- Alpine-based runtime images.
- Production-only backend dependencies.
- Regular dependency updates.
- Image scanning before deployment.

## 5. Application Security

Application-level security practices include:

- Google OAuth authentication through Passport.js.
- Session-based authentication.
- Environment-based CORS configuration.
- Backend-side handling of external API credentials.
- HTTPS for encrypted communication.

## 6. Network Security

AWS Security Groups control inbound network access to the EC2 instance.

The application uses Caddy as the public HTTPS entry point.

Frontend and backend services communicate through internal Docker networking.

SSH access should remain restricted to trusted administrative IP addresses.

## 7. CI/CD Security

The deployment pipeline incorporates:

- GitHub OIDC authentication.
- Scoped IAM permissions.
- Trivy vulnerability scanning.
- Commit-specific image tags.
- Runtime secrets maintained outside container images.
- AWS Systems Manager for deployment instead of runner-based SSH access.

## 8. Result

These security practices reduce unnecessary credential exposure, improve container image security and provide controlled access to AWS resources.

They form an important part of the GharBata production deployment architecture.

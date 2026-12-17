# GharBata – Troubleshooting and Lessons Learned

## 1. Overview

During the development and deployment of GharBata, several technical challenges were encountered across Docker, AWS, CI/CD, application configuration and monitoring.

This document records important issues and their resolutions.

## 2. Docker and Containerization

### Frontend and Backend Communication

**Challenge:** The frontend needed to communicate with the backend after containerization.

**Resolution:**
- Configured the frontend API base URL through environment variables.
- Configured Nginx as a reverse proxy for backend API requests.
- Used Docker Compose networking for internal service communication.

### Docker Image Vulnerabilities

**Challenge:** Trivy detected vulnerabilities in container images.

**Resolution:**
- Updated vulnerable base-image packages.
- Used multi-stage Docker builds.
- Updated the frontend Alpine packages.
- Rebuilt and rescanned the images before deployment.

## 3. AWS Authentication and Permissions

### GitHub Actions AWS Authentication

**Challenge:** GitHub Actions needed secure access to AWS without storing long-term access keys.

**Resolution:**
- Configured an AWS OIDC identity provider.
- Created the `GitHubActionsHomeServiceRole` IAM role.
- Configured its trust policy for the GitHub repository and main branch.
- Added scoped permissions for ECR and Systems Manager.

### EC2 Access to Amazon ECR

**Challenge:** EC2 needed permission to pull private Docker images.

**Resolution:**
- Created the `GharBataEC2ECRReadOnlyRole` IAM role.
- Attached the required ECR read-only permissions.
- Used the EC2 instance role for registry authentication.

### Expired ECR Authentication Token

**Challenge:** Docker image pulls failed after the ECR authorization token expired.

**Resolution:**
- Re-authenticated Docker with Amazon ECR.
- Integrated ECR login into the deployment script so authentication is refreshed during deployment.

## 4. AWS Systems Manager

### Managed Node Registration

**Challenge:** The EC2 instance initially did not appear as a managed node in Systems Manager.

**Resolution:**
- Installed and verified the SSM Agent.
- Attached the required Systems Manager instance permissions.
- Verified that the instance registered successfully.
- Tested Run Command execution.

## 5. Application Configuration

### Google OAuth Callback

**Challenge:** Google OAuth required the correct production callback URL.

**Resolution:**
- Configured the production domain and callback URL.
- Updated the backend Passport configuration.
- Verified the Google OAuth configuration.

### MongoDB and Mongoose Compatibility

**Challenge:** Mongoose 9 required updates to certain middleware implementations.

**Resolution:**
- Updated affected pre-save middleware.
- Verified backend syntax and application database connectivity.

## 6. HTTPS Configuration

**Challenge:** The production application needed secure HTTPS access.

**Resolution:**
- Configured DuckDNS for domain resolution.
- Used Caddy as the reverse proxy.
- Integrated Let's Encrypt for automatic TLS certificate management.
- Verified HTTPS access to the application.

## 7. Monitoring Challenges

**Challenge:** Basic EC2 monitoring did not provide enough visibility into individual Docker containers and application health.

**Resolution:**
- Installed CloudWatch Agent.
- Developed custom Docker metrics collection using Python and Boto3.
- Created a scheduled application health-check script.
- Configured systemd services and timers.
- Created CloudWatch dashboards and alarms.
- Integrated SNS email notifications.

## 8. Lessons Learned

The project provided practical experience in:

- Building multi-stage Docker images.
- Managing multi-container applications using Docker Compose.
- Designing AWS IAM roles and least-privilege policies.
- Configuring GitHub OIDC authentication.
- Implementing automated CI/CD pipelines.
- Scanning container images for vulnerabilities.
- Deploying applications through AWS Systems Manager.
- Configuring HTTPS and reverse proxies.
- Monitoring infrastructure and containers with CloudWatch.
- Troubleshooting real deployment and application issues.

## 9. Conclusion

GharBata evolved from a semester application into a practical DevOps deployment project.

The implementation brought together containerization, CI/CD automation, AWS infrastructure, security scanning, HTTPS, monitoring and alerting.

The project provided hands-on experience with the tools and practices used to deploy and operate modern web applications.

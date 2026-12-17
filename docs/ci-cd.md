# GharBata – CI/CD Pipeline

## 1. Overview

GharBata uses GitHub Actions to automate the Continuous Integration and Continuous Deployment (CI/CD) process.

The pipeline builds Docker images, performs vulnerability scanning, pushes images to Amazon ECR and deploys application updates to Amazon EC2.

## 2. CI/CD Tools

| Tool | Purpose |
|---|---|
| GitHub Actions | Workflow automation |
| Docker | Container image building |
| Trivy | Vulnerability scanning |
| Amazon ECR | Container image registry |
| AWS IAM OIDC | Secure GitHub-to-AWS authentication |
| AWS Systems Manager | Remote deployment |
| Amazon EC2 | Application hosting |

## 3. Pipeline Workflow

The pipeline is triggered when code is pushed to the `main` branch.

The workflow consists of the following stages:

### Stage 1: Source Code

- Developers push changes to the GitHub repository.
- GitHub Actions detects the push and starts the workflow.

### Stage 2: Build

- Backend Docker image is built.
- Frontend Docker image is built.
- Images are tagged using the Git commit SHA.

### Stage 3: Security Scanning

- Trivy scans the backend and frontend images.
- High and critical vulnerabilities are checked.
- The pipeline fails when the configured security checks fail.

### Stage 4: AWS Authentication

GitHub Actions authenticates with AWS using OpenID Connect (OIDC).

The workflow assumes the `GitHubActionsHomeServiceRole` IAM role without storing long-term AWS access keys in GitHub repository secrets.

### Stage 5: Push Images to Amazon ECR

After successful scanning:

- Backend image is pushed to `ghar-bata-backend`.
- Frontend image is pushed to `ghar-bata-frontend`.
- Commit-specific tags identify the exact image versions.

### Stage 6: Deployment

AWS Systems Manager Run Command executes the deployment script on the EC2 instance.

The script:

1. Changes to the application directory.
2. Authenticates Docker with Amazon ECR using the EC2 instance role.
3. Pulls backend and frontend images using the current commit SHA.
4. Updates the application containers using Docker Compose.
5. Checks application health.

### Stage 7: Deployment Verification

The workflow checks the application health endpoint.

The deployment is considered successful when the application reports:

- Application status: healthy.
- Database status: connected.

The workflow also checks the result of the SSM deployment command.

## 4. Security in CI/CD

The pipeline incorporates several security practices:

- GitHub OIDC authentication instead of long-term AWS access keys.
- IAM permissions scoped to the required ECR repositories and EC2 deployment target.
- Trivy vulnerability scanning before deployment.
- Commit-specific Docker image tags for traceability.
- Runtime application secrets are maintained on the EC2 instance rather than included in the Docker images.

## 5. Deployment Flow

The deployment process connects GitHub Actions, Amazon ECR, AWS Systems Manager and EC2.

A successful workflow automatically updates the running application containers.

## 6. Result

The CI/CD pipeline reduces manual deployment work and provides a repeatable process for building, scanning, publishing and deploying GharBata.

# GharBata – AWS Infrastructure

## 1. Overview

GharBata is deployed on Amazon Web Services (AWS) using an EC2 instance.

AWS provides the compute infrastructure, container image registry, identity and access management, and deployment automation required to run the application.

**AWS Region:** `ap-southeast-2` (Sydney)

## 2. Amazon EC2

An Ubuntu EC2 instance hosts the GharBata application.

| Configuration | Value |
|---|---|
| Service | Amazon EC2 |
| Operating System | Ubuntu |
| Instance Type | t3.small |
| Architecture | x86_64 |
| Application | GharBata |
| Container Runtime | Docker |
| Orchestration | Docker Compose |

The EC2 instance runs the frontend, backend and Caddy containers.

## 3. Networking

The application runs inside an AWS VPC.

The networking configuration includes:

- Default VPC.
- Public subnet.
- Internet Gateway.
- Public route table.
- Security group controlling inbound access.

The public subnet and Internet Gateway provide internet connectivity to the EC2 instance.

## 4. Security Group

The `gharbata-app-sg` security group controls network access to the instance.

It permits the required application traffic:

- SSH for administrative access.
- HTTP for web traffic and HTTPS redirection.
- HTTPS for secure application access.

SSH access should be restricted to trusted administrative IP addresses.

## 5. Amazon ECR

Amazon Elastic Container Registry (ECR) stores the Docker images.

Two repositories were created:

| Repository | Purpose |
|---|---|
| `ghar-bata-backend` | Backend container images |
| `ghar-bata-frontend` | Frontend container images |

Images are tagged with the Git commit SHA to identify the exact application version deployed.

Image scanning on push is enabled for the repositories.

## 6. IAM and Authentication

IAM provides secure access between GitHub Actions and AWS.

### GitHub Actions IAM Role

The `GitHubActionsHomeServiceRole` role allows GitHub Actions to authenticate with AWS using OpenID Connect (OIDC).

Its permissions support:

- Pushing container images to ECR.
- Sending deployment commands through AWS Systems Manager.
- Retrieving deployment command results.

### EC2 IAM Role

The `GharBataEC2ECRReadOnlyRole` role is attached to the EC2 instance.

It provides permissions for:

- Pulling images from Amazon ECR.
- Communicating with AWS Systems Manager.
- Publishing monitoring metrics to CloudWatch.

## 7. AWS Systems Manager

AWS Systems Manager (SSM) is used to deploy application updates to EC2.

The GitHub Actions workflow sends commands through SSM Run Command.

The deployment process:

1. Authenticates with AWS.
2. Sends a deployment command to the EC2 instance.
3. Authenticates Docker with Amazon ECR.
4. Pulls the required image versions.
5. Updates the backend and frontend containers.
6. Performs an application health check.

This avoids requiring SSH access from the GitHub Actions runner.

## 8. Infrastructure Summary

The AWS infrastructure uses:

- Amazon EC2 for application hosting.
- Amazon ECR for container image storage.
- IAM and OIDC for access management.
- AWS Systems Manager for deployment automation.
- Amazon CloudWatch for monitoring.
- Amazon SNS for email notifications.

Together, these services provide the cloud infrastructure supporting the GharBata application.

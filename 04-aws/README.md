# AWS Engineering Portfolio

Hands-on AWS learning and implementation focused on cloud architecture, serverless development, security, deployment, and practical engineering.

## Learning Objectives

- Understand AWS core services and cloud architecture.
- Deploy and manage applications using AWS.
- Build serverless APIs using AWS Lambda and API Gateway.
- Work with DynamoDB for data persistence.
- Apply IAM security and least-privilege principles.
- Document architecture, testing, and cost considerations.

## Repository Structure

```text
04-aws/
├── aws-foundations/
│   ├── s3-storage/
│   ├── cloudfront-cdn/
│   ├── iam-security/
│   ├── lambda-basics/
│   ├── api-gateway/
│   ├── dynamodb/
│   └── aws-cli/
├── docs/
│   ├── architecture/
│   ├── security/
│   └── cost-management/
├── scripts/
└── README.md
```

## AWS Services

| Service | Learning Focus |
|---|---|
| Amazon S3 | Object storage and static hosting |
| Amazon CloudFront | Content delivery and caching |
| AWS IAM | Identity and access management |
| AWS Lambda | Serverless computing |
| API Gateway | API management and integration |
| DynamoDB | NoSQL database |
| AWS CLI | Cloud resource management |

## Serverless API Lab

The [Hello Lambda lab](./aws-foundations/lambda-basics/01-hello-lambda/README.md)
documents a Lambda handler using the API Gateway HTTP API payload format
version 2.0. It demonstrates creating and retrieving an employee response.
The current implementation is a local exercise: it does not provision API
Gateway, persist employee records, or expose a deployed endpoint.

## Engineering Practices

- Least-privilege access.
- Secure configuration and secret management.
- Error handling and testing.
- Architecture documentation.
- AWS budget monitoring and resource cleanup.
- Git-based version control.

## Progress

This repository is being developed incrementally through hands-on exercises. Only completed and verified implementations will be marked as complete.

## Flagship Project

**AI Job Intelligence Platform** — planned implementation combining Angular, AWS serverless services, database integration, and AI-powered resume/job description analysis.

Detailed implementation and progress will be documented separately as the project develops.

---

*Part of my 90-Day Engineering Career Development Journey.*
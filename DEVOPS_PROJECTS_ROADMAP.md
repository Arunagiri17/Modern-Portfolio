# Cloud & DevOps Engineering Project Roadmap
### High-Impact Enterprise Projects Guide for Top-Tier Tech Companies
**Author:** Arunagiri K | AWS Certified Solutions Architect & DevOps Engineer  
**Target Roles:** Cloud Engineer, DevOps Engineer, Platform Engineer, Site Reliability Engineer (SRE)

---

## Executive Summary & Strategy

Top-tier companies (such as Amazon, Microsoft, Uber, Razorpay, Atlassian, Cisco, and high-growth unicorns) evaluate DevOps candidates on four core pillars:
1. **Infrastructure as Code (IaC) & Cloud Architecture**: Can you design, provision, and maintain secure, multi-region AWS environments programmatically?
2. **Containerization & Orchestration**: Can you deploy, scale, and manage microservices on Kubernetes (EKS) with zero downtime?
3. **DevSecOps & CI/CD Automation**: Can you automate secure release pipelines with static code analysis, vulnerability scanning, and automated rollbacks?
4. **Reliability & Observability (SRE)**: Can you monitor systems, debug distributed incidents using metrics and logs, and design disaster recovery (RTO/RPO) strategies?

### Your Strategic Advantage: Full-Stack Developer + DevOps
Most DevOps candidates only write bash scripts and lack deep software engineering skills. Because you have **3+ years of production experience building APIs in Python (FastAPI), managing MySQL databases, and writing frontend code in React/Next.js**, you possess the exact profile high-paying companies seek: **a DevOps Engineer who understands application internals, database query locks, network latency, and developer experience.**

---

## Table of Projects

| Project | Domain | Tech Stack | Target Metric / Result |
| :--- | :--- | :--- | :--- |
| **[Project 1](#project-1-multi-region-enterprise-aws-eks-cluster-with-terraform--argocd-gitops)** | Kubernetes & IaC | AWS EKS, Terraform, ArgoCD, Helm, AWS ALB, ExternalDNS | 99.99% Uptime, 45% Spot Instance Savings |
| **[Project 2](#project-2-enterprise-devsecops-pipeline-with-sonarqube-trivy--aws-ecs-fargate)** | DevSecOps & CI/CD | GitHub Actions, Trivy, SonarQube, AWS ECS, ECR, CodeDeploy | 0 High CVEs, 65% Faster Release Velocity |
| **[Project 3](#project-3-cloud-native-microservices-observability--monitoring-platform)** | Observability & SRE | Prometheus, Grafana, Loki, Alertmanager, OpenTelemetry | < 2 min MTTR, Full 4 Golden Signals |
| **[Project 4](#project-4-serverless-event-driven-data-platform--automated-disaster-recovery)** | Serverless & DR | AWS Lambda, EventBridge, SQS, DynamoDB, S3 CRR, KMS | RPO < 5 min, RTO < 15 min, 70% Cost Saving |

---

## Project 1: Multi-Region Enterprise AWS EKS Cluster with Terraform & ArgoCD GitOps

### 1.1 Architecture Overview
A production-grade Kubernetes cluster deployed across 3 Availability Zones on AWS, managed entirely with modular Terraform. Application deployments are managed declaratively using ArgoCD (GitOps pattern) with automatic SSL certificates and AWS Load Balancer ingress routing.

```mermaid
graph TD
    User([End Users]) --> Route53[Amazon Route 53]
    Route53 --> ALB[AWS Application Load Balancer]
    ALB --> Ingress[AWS ALB Ingress Controller]
    
    subgraph AWS VPC 3 Availability Zones
        subgraph Public Subnets
            NAT[NAT Gateways]
            ALB
        end
        
        subgraph Private Subnets
            subgraph Amazon EKS Cluster
                ControlPlane[EKS Managed Control Plane]
                NodeGroup1[System Node Group - On-Demand]
                NodeGroup2[Workload Node Group - Spot Instances]
                
                Ingress --> Service[K8s Service / Pods]
                ArgoCD[ArgoCD GitOps Operator]
            end
        end
    end

    GitHub[GitHub Config Repo] -->|GitOps Sync Webhook| ArgoCD
    ArgoCD -->|Reconcile State| Service
```

### 1.2 Tech Stack & AWS Services
- **Cloud Provider:** Amazon Web Services (AWS)
- **Services:** VPC, EKS, EC2 (Spot + On-Demand), IAM (IRSA), Route 53, ACM (SSL), ECR, KMS
- **Tools:** Terraform (v1.6+), kubectl, Helm 3, ArgoCD, AWS Load Balancer Controller, ExternalDNS, cert-manager

### 1.3 Step-by-Step Implementation Plan

#### Phase 1: Modular Terraform Networking
1. Create a remote S3 backend with DynamoDB state locking in `backend.tf`:
   ```hcl
   terraform {
     backend "s3" {
       bucket         = "arunagiri-terraform-state-bucket"
       key            = "eks-production/terraform.tfstate"
       region         = "ap-south-1"
       dynamodb_table = "terraform-locks"
       encrypt        = true
     }
   }
   ```
2. Provision a dedicated VPC with 3 Public and 3 Private subnets across multiple AZs (e.g., `ap-south-1a`, `ap-south-1b`, `ap-south-1c`).
3. Add mandatory Kubernetes subnet tags:
   - Public subnets: `kubernetes.io/role/elb = 1`
   - Private subnets: `kubernetes.io/role/internal-elb = 1`

#### Phase 2: EKS Cluster & IRSA Configuration
1. Use the official Terraform AWS EKS module (`terraform-aws-modules/eks/aws`).
2. Configure **IAM Roles for Service Accounts (IRSA)** via OIDC provider so pods can access AWS services without hardcoded API keys.
3. Configure dual managed node groups:
   - **System Node Group**: `t3.medium` (On-Demand) for CoreDNS, kube-proxy, ArgoCD.
   - **Workload Node Group**: `t3a.medium` / `t3.large` (Spot instances) with auto-scaling (min: 2, max: 6) to cut compute costs by up to 60%.

#### Phase 3: Helm Controllers & Addons
1. Install **AWS Load Balancer Controller** via Helm using IRSA.
2. Install **cert-manager** for Let's Encrypt automated TLS certificates.
3. Install **Metrics Server** for Horizontal Pod Autoscaling (HPA).

#### Phase 4: GitOps Workflow with ArgoCD
1. Install ArgoCD in the `argocd` namespace:
   ```bash
   kubectl create namespace argocd
   kubectl apply -n argocd -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml
   ```
2. Create an `Application` manifest pointing to your Git repository:
   ```yaml
   apiVersion: argoproj.io/v1alpha1
   kind: Application
   metadata:
     name: production-microservice
     namespace: argocd
   spec:
     project: default
     source:
       repoURL: 'https://github.com/Arunagiri17/k8s-manifests'
       targetRevision: HEAD
       path: helm-charts/api-service
     destination:
       server: 'https://kubernetes.default.svc'
       namespace: prod
     syncPolicy:
       automated:
         prune: true
         selfHeal: true
   ```

### 1.4 Cost Optimization (Student / Free-Tier Friendly)
- Keep cluster lifetime short while testing: run `terraform apply` when working, `terraform destroy` when done.
- Alternatively, test using **LocalStack** or local **Minikube / k3s** before deploying to AWS.
- Use AWS `t3.small` / `t3.micro` or Spot instances to keep hourly bill under $0.15.

### 1.5 Interview Defense & Talking Points
- **Q: Why did you choose EKS over ECS?**  
  *A:* EKS gives cloud-agnostic portability, fine-grained RBAC, native Helm and ArgoCD GitOps ecosystems, and seamless integration with complex multi-service meshes.
- **Q: How does IRSA (IAM Roles for Service Accounts) improve security?**  
  *A:* Instead of assigning IAM policies to the entire EC2 node (which gives all pods access to the instance role), IRSA leverages the cluster's OIDC provider to mint temporary STS tokens scoped strictly to a specific pod service account.

---

## Project 2: Enterprise DevSecOps Pipeline with SonarQube, Trivy & AWS ECS Fargate

### 2.1 Architecture Overview
A zero-trust automated CI/CD pipeline triggering on pull requests and commits. The pipeline validates code quality (SonarQube), scans Docker images for vulnerabilities (Trivy), checks secrets (GitGuardian), and executes zero-downtime blue/green deployments to AWS ECS Fargate.

```mermaid
sequenceDiagram
    autonumber
    actor Dev as Developer
    participant GH as GitHub Repository
    participant GHA as GitHub Actions Runner
    participant SQ as SonarQube Cloud
    participant Trivy as Trivy Scanner
    participant ECR as Amazon ECR
    participant ECS as AWS ECS Fargate
    participant CD as AWS CodeDeploy

    Dev->>GH: Git Push / PR to main
    GH->>GHA: Trigger Workflow
    GHA->>GHA: Lint & Unit Tests (PyTest / Jest)
    GHA->>SQ: Run Static Code Analysis (SAST)
    SQ-->>GHA: Quality Gate Passed (0 Criticals)
    GHA->>GHA: Build Multi-stage Docker Image
    GHA->>Trivy: Scan Image for CVEs
    Trivy-->>GHA: Scan Clean (No HIGH/CRITICAL CVEs)
    GHA->>ECR: Authenticate & Push Tagged Image (sha-XXXX)
    GHA->>CD: Trigger Blue/Green Deployment
    CD->>ECS: Provision New Fargate Tasks (Green)
    CD->>CD: Route 10% Canary Traffic & Run Health Checks
    CD->>ECS: Shift 100% Traffic & Terminate Old Tasks (Blue)
```

### 2.2 Tech Stack & Tools
- **CI/CD:** GitHub Actions, AWS CodeDeploy
- **Security & Quality:** SonarQube / SonarCloud, Aqua Security Trivy, GitGuardian
- **Compute & Registry:** AWS ECS (Fargate Serverless Containers), Amazon ECR
- **Application:** Python (FastAPI) or Node.js microservice

### 2.3 Step-by-Step Implementation Plan

#### Step 1: Optimized Multi-Stage Dockerfile
Write a secure, non-root, slim Dockerfile:
```dockerfile
# Build stage
FROM python:3.11-slim as builder
WORKDIR /app
COPY requirements.txt .
RUN pip install --user --no-cache-dir -r requirements.txt

# Final production stage
FROM python:3.11-slim as runner
WORKDIR /app
# Security: Run as non-root user
RUN useradd -m -u 10001 appuser
COPY --from=builder /root/.local /home/appuser/.local
COPY . .
USER appuser
ENV PATH=/home/appuser/.local/bin:$PATH
EXPOSE 8000
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD curl -f http://localhost:8000/health || exit 1
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

#### Step 2: GitHub Actions Workflow (`.github/workflows/devsecops.yml`)
```yaml
name: Enterprise DevSecOps Pipeline

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test-and-scan:
    name: Test, SAST & Security Scan
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Set up Python
        uses: actions/setup-python@v5
        with:
          python-version: '3.11'

      - name: Install dependencies & run unit tests
        run: |
          pip install -r requirements.txt pytest
          pytest tests/

      - name: SonarQube Scan
        uses: SonarSource/sonarcloud-github-action@master
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
          SONAR_TOKEN: ${{ secrets.SONAR_TOKEN }}

      - name: Build Docker Image
        run: docker build -t enterprise-app:${{ github.sha }} .

      - name: Run Trivy Vulnerability Scanner
        uses: aquasecurity/trivy-action@master
        with:
          image-ref: 'enterprise-app:${{ github.sha }}'
          format: 'table'
          exit-code: '1' # Fails build on High/Critical CVEs
          ignore-unfixed: true
          severity: 'CRITICAL,HIGH'

  deploy:
    name: Push to ECR and Deploy to AWS ECS
    needs: test-and-scan
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Configure AWS Credentials (OIDC - No Hardcoded Keys!)
        uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: arn:aws:iam::123456789012:role/GitHubActionsECSRole
          aws-region: ap-south-1

      - name: Login to Amazon ECR
        id: login-ecr
        uses: aws-actions/amazon-ecr-login@v2

      - name: Build, Tag, and Push Image to ECR
        env:
          ECR_REGISTRY: ${{ steps.login-ecr.outputs.registry }}
          ECR_REPOSITORY: my-enterprise-api
          IMAGE_TAG: ${{ github.sha }}
        run: |
          docker build -t $ECR_REGISTRY/$ECR_REPOSITORY:$IMAGE_TAG .
          docker push $ECR_REGISTRY/$ECR_REPOSITORY:$IMAGE_TAG

      - name: Deploy to AWS ECS Fargate (Blue/Green)
        run: |
          aws ecs update-service --cluster prod-cluster --service api-service --force-new-deployment
```

### 2.4 Interview Defense & Talking Points
- **Q: How did you handle AWS secrets in GitHub Actions without leaking credentials?**  
  *A:* We used AWS IAM OIDC (OpenID Connect) federation. GitHub Actions requests a short-lived token from AWS STS via IAM role assumption, eliminating permanent IAM access keys entirely.
- **Q: What is your mitigation strategy when a Trivy container scan fails?**  
  *A:* The build fails immediately with exit code 1 to prevent compromised artifacts from reaching ECR. Developers receive an actionable report detailing the vulnerable OS package or Python dependency, allowing them to bump to a patched version.

---

## Project 3: Cloud-Native Microservices Observability & Monitoring Platform

### 3.1 Architecture Overview
A full-stack observability suite implementing the **Four Golden Signals of SRE** (Latency, Traffic, Errors, Saturation). Deploys Prometheus for metric scraping, Grafana for real-time visualization, Loki with Promtail for structured log aggregation, and Alertmanager routing high-priority alerts to Slack.

```mermaid
graph LR
    subgraph Microservices Pods
        App1[FastAPI Service + /metrics]
        App2[Node.js Service + /metrics]
        Promtail[Promtail Agent]
    end

    subgraph Monitoring Stack
        Prometheus[Prometheus Server]
        Loki[Grafana Loki]
        Alertmanager[Alertmanager]
        Grafana[Grafana Dashboards]
    end

    App1 -->|Metrics Scraped| Prometheus
    App2 -->|Metrics Scraped| Prometheus
    Promtail -->|Tail Logs| Loki
    
    Prometheus -->|Alert Rules Triggered| Alertmanager
    Alertmanager -->|Webhook / Notification| Slack[Slack / PagerDuty]
    
    Prometheus -->|Data Source| Grafana
    Loki -->|Data Source| Grafana
    Grafana -->|View Golden Signals| SRE([DevOps / SRE Engineer])
```

### 3.2 Tech Stack & Tools
- **Metrics Collection:** Prometheus, Node Exporter, kube-state-metrics
- **Logging:** Grafana Loki, Promtail
- **Tracing:** OpenTelemetry, Jaeger
- **Visualization:** Grafana (Custom Executive & SRE Dashboards)
- **Alerting:** Alertmanager, Slack Webhook

### 3.3 Step-by-Step Implementation Plan

#### Step 1: Application Instrumentation
In your Python FastAPI application, integrate the `prometheus-fastapi-instrumentator`:
```python
from fastapi import FastAPI
from prometheus_fastapi_instrumentator import Instrumentator

app = FastAPI(title="Payment Microservice")

# Expose /metrics endpoint for Prometheus
Instrumentator().instrument(app).expose(app)

@app.get("/health")
def health():
    return {"status": "healthy"}
```

#### Step 2: Deploy Prometheus & Grafana via Helm
```bash
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update

# Install kube-prometheus-stack
helm install monitoring-stack prometheus-community/kube-prometheus-stack \
  --namespace monitoring \
  --create-namespace \
  --set grafana.adminPassword="adminSecretPassword123"
```

#### Step 3: Install Grafana Loki for Log Aggregation
```bash
helm repo add grafana https://grafana.github.io/helm-charts
helm install loki grafana/loki-stack \
  --namespace monitoring \
  --set promtail.enabled=true
```

#### Step 4: Configure Production Alerting Rules
Create `alerts.yaml` for Prometheus:
```yaml
apiVersion: monitoring.coreos.com/v1
kind: PrometheusRule
metadata:
  name: api-alerts
  namespace: monitoring
spec:
  groups:
  - name: APIAvailability
    rules:
    - alert: High5xxErrorRate
      expr: sum(rate(http_requests_total{status=~"5.."}[5m])) / sum(rate(http_requests_total[5m])) * 100 > 5
      for: 2m
      labels:
        severity: critical
      annotations:
        summary: "High 5xx error rate detected on {{ $labels.service }}"
        description: "Error rate is {{ $value }}% (above 5% threshold) for the last 2 minutes."
```

### 3.4 Interview Defense & Talking Points
- **Q: What are the Four Golden Signals of SRE you monitored?**  
  *A:* Latency (request duration in milliseconds, tracking p50, p95, p99), Traffic (requests per second), Errors (rate of 4xx and 5xx responses), and Saturation (CPU, memory, and database connection pool utilization).
- **Q: How does Prometheus pull architecture differ from push systems like CloudWatch?**  
  *A:* Prometheus uses a pull mechanism over HTTP, scraping targets discovered dynamically via Kubernetes API service discovery. This ensures the monitoring server controls ingestion rate without client overload.

---

## Project 4: Serverless Event-Driven Data Platform & Automated Disaster Recovery on AWS

### 4.1 Architecture Overview
A resilient asynchronous event processing platform on AWS using API Gateway, Lambda, EventBridge, SQS FIFO queues, and DynamoDB. Accompanied by automated cross-region replication (CRR) to a secondary AWS region with KMS encryption and automated DR failover testing scripts.

```mermaid
graph TD
    Client([Client Request]) --> APIGW[Amazon API Gateway]
    APIGW --> IngestLambda[Ingestion Lambda]
    IngestLambda --> EventBridge[Amazon EventBridge Event Bus]
    
    EventBridge -->|Rule 1| OrderQueue[Amazon SQS FIFO Queue]
    EventBridge -->|Rule 2| AnalyticsQueue[Analytics SQS Queue]
    OrderQueue -->|Dead Letter| DLQ[SQS Dead Letter Queue]
    
    OrderQueue --> WorkerLambda[Worker Lambda Processor]
    WorkerLambda --> DynamoDBPrimary[(Amazon DynamoDB ap-south-1)]
    
    subgraph Disaster Recovery Secondary Region us-east-1
        DynamoDBReplica[(DynamoDB Global Table us-east-1)]
        S3Replica[(S3 Encrypted Backup)]
    end
    
    DynamoDBPrimary -.->|Automated Global Replication| DynamoDBReplica
    WorkerLambda --> S3Primary[(S3 Document Store ap-south-1)]
    S3Primary -.->|S3 Cross-Region Replication KMS| S3Replica
```

### 4.2 Tech Stack & AWS Services
- **Services:** AWS Lambda, Amazon EventBridge, Amazon SQS (FIFO + DLQ), Amazon DynamoDB (Global Tables), Amazon S3 (CRR + KMS), AWS Step Functions, CloudWatch Alarms
- **IaC:** Terraform

### 4.3 Step-by-Step Implementation Plan

#### Step 1: Terraform Serverless Architecture
Define EventBridge, SQS FIFO with deduplication, and DynamoDB with Point-in-Time Recovery (PITR):
```hcl
resource "aws_sqs_queue" "order_dlq" {
  name                      = "orders-dlq.fifo"
  fifo_queue                = true
  message_retention_seconds = 1209600 # 14 days
}

resource "aws_sqs_queue" "order_queue" {
  name                        = "orders-queue.fifo"
  fifo_queue                  = true
  content_based_deduplication = true
  redrive_policy = jsonencode({
    deadLetterTargetArn = aws_sqs_queue.order_dlq.arn
    maxReceiveCount     = 3
  })
}

resource "aws_dynamodb_table" "orders" {
  name         = "EnterpriseOrders"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "orderId"

  attribute {
    name = "orderId"
    type = "S"
  }

  point_in_time_recovery {
    enabled = true
  }

  server_side_encryption {
    enabled = true
  }
}
```

#### Step 2: Disaster Recovery Verification Script (`dr_test.py`)
Automated Python test validating RTO and RPO metrics by inserting test transactions, verifying cross-region replication lag, and simulating regional failover.

### 4.4 Interview Defense & Talking Points
- **Q: What is the difference between RTO and RPO in this design?**  
  *A:* RPO (Recovery Point Objective) is the maximum acceptable data loss in time (achieved < 5 minutes via DynamoDB Global Tables sub-second replication). RTO (Recovery Time Objective) is the maximum duration to restore service operations (achieved < 15 minutes via Route 53 DNS routing policies to secondary regional endpoints).
- **Q: Why use SQS FIFO queues instead of standard queues?**  
  *A:* In financial and transactional workflows, message ordering must be strictly preserved, and duplicates must be prevented through automatic SHA-256 message deduplication IDs.

---

## Resume Preparation & Next Steps

When describing these projects on your resume or in technical interviews:
1. **Always lead with business impact and metrics**: e.g., *"Automated zero-downtime blue/green deployment reducing release cycle times by 65%"*.
2. **Highlight the Full-Stack Developer advantage**: Explain how your familiarity with FastAPI, React, and MySQL allows you to debug application-layer bottlenecks that pure infrastructure engineers miss.
3. **Commit your code regularly to GitHub**: Create clean repositories named `aws-eks-terraform-gitops`, `enterprise-devsecops-pipeline`, etc., with clear README files and architectural diagrams.

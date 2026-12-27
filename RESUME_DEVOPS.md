# Arunagiri K
**DevOps & Cloud Engineer | AWS Certified Solutions Architect**  
arunagiri1706@gmail.com | Tirupur, Tamil Nadu, India  
[Portfolio](https://arunagiri.dev) | [LinkedIn](https://www.linkedin.com/in/arunagiri17/) | [GitHub](https://github.com/Arunagiri17)

---

## PROFESSIONAL SUMMARY
Results-driven DevOps & Cloud Platform Engineer and **AWS Certified Solutions Architect – Associate** with 3+ years of production full-stack engineering background (Python/FastAPI, Next.js, MySQL). Proven track record in designing multi-AZ resilient cloud architectures on AWS, automating zero-downtime CI/CD pipelines, provisioning infrastructure via Terraform, and managing containerized workloads on Kubernetes (EKS). Possesses unique cross-functional depth to troubleshoot application code, optimize database performance, and eliminate infrastructure bottlenecks.

---

## CERTIFICATIONS & COURSEWORK
- **AWS Certified Solutions Architect – Associate (SAA-C03)** — Amazon Web Services (2026)
- **Relevant Coursework:** Distributed Cloud Architecture, Database Management Systems, Data Structures & Algorithms, Object-Oriented System Design, Linux Systems Administration.

---

## TECHNICAL SKILLS
- **Cloud Computing & Platforms:** Amazon Web Services (AWS) — VPC, EC2, S3, RDS, IAM, EKS, ECS, Lambda, CloudFront, Route 53, CloudWatch, KMS, ECR.
- **Infrastructure as Code (IaC):** Terraform (Modular IaC, S3 Backend, Remote State Locking), Helm 3.
- **Containerization & Orchestration:** Docker (Multi-stage builds, Rootless containers), Kubernetes (EKS, Pods, Services, Ingress, HPA, IRSA), ArgoCD (GitOps).
- **CI/CD & DevSecOps:** GitHub Actions, Jenkins, SonarQube (SAST), Aqua Security Trivy, GitGuardian, HashiCorp Vault.
- **Monitoring & Observability:** Prometheus, Grafana (Golden Signals Dashboards), Loki, Grafana Alloy, Alertmanager, AWS CloudWatch.
- **Development & Scripting:** Python (FastAPI, PyTest, Boto3 SDK), Bash/Shell Scripting, Linux Internals, TypeScript, JavaScript, React.js, Next.js, MySQL, PostgreSQL.

---

## PROFESSIONAL EXPERIENCE

### **U2 Breakthrough Technology** | *Full Stack & Cloud Infrastructure Developer*
*Apr 2024 – Present | Coimbatore, Tamil Nadu*
- Spearheaded web application development with React and Next.js while leading automated deployment workflows on AWS.
- Containerized frontend and backend services using Docker multi-stage builds, reducing image footprint by 40% and standardizing dev/prod parity.
- Constructed automated GitHub Actions CI/CD pipelines for testing, linting, and staging deployments, cutting manual deployment overhead by 50%.
- Troubleshot complex production technical incidents, resolving latency bottlenecks and increasing overall service reliability and uptime.

### **Seyyone Software Solutions** | *Full Stack Developer & Backend Architect*
*Oct 2023 – Mar 2024 | Coimbatore, Tamil Nadu*
- Architected high-throughput backend services and server-side REST APIs using Python (FastAPI), resulting in a 30% improvement in system efficiency and reducing API error rates by 15%.
- Designed and optimized normalized MySQL databases, profiling complex queries, implementing indexing strategies, and guaranteeing data integrity.
- Automated API test suites and integrated automated health probe endpoints to support continuous monitoring and zero-downtime rollouts.

---

## FULL-STACK, CLOUD & DEVOPS PROJECTS

### **MedTrack: Full-Stack Hospital Equipment Tracker**  
*Next.js | TypeScript | FastAPI | PostgreSQL | AWS Lambda | CloudFront | Terraform | GitHub Actions*  
[Live demo](https://medtrack.arunagiri.dev) | [Code](https://github.com/Arunagiri17/medtrack)
- Built and deployed a live full-stack application for tracking medical device calibration, breakdowns and repairs by QR code, with role-based access for ward staff, technicians and admins and an audit history for every device.
- Automated releases with GitHub Actions: Trivy and Gitleaks scans, API and Playwright browser tests, a staging release, manual approval, and automatic API rollback if a health check fails.
- Provisioned Lambda, CloudFront, EventBridge Scheduler and IAM with Terraform through a separate pipeline that plans each change and applies it after approval.
- Used GitHub OIDC for short-lived AWS access, so no AWS keys are stored in GitHub, and kept database credentials in SSM Parameter Store.

### **Multi-AZ AWS EKS Cluster with Terraform & ArgoCD GitOps**  
*AWS (EKS, VPC, ALB, Route 53) | Terraform | Kubernetes | ArgoCD | Helm | Spot Instances*
- Built a multi-AZ Kubernetes cluster design for AWS in modular Terraform with S3 remote state and DynamoDB locking.
- Configured IAM Roles for Service Accounts (IRSA), eliminating long-lived credentials and ensuring zero-trust pod security.
- Deployed ArgoCD to enforce declarative GitOps continuous delivery with automated reconciliation, self-healing, and rollback mechanisms.
- Combined On-Demand and Spot node groups with auto-scaling to lower compute cost.

### **Microservices Observability & Monitoring Platform**  
*Prometheus | Grafana | Loki | Grafana Alloy | Alertmanager | Python | OpenTelemetry*
- Deployed a centralized cloud-native observability stack with Docker Compose monitoring the 4 Golden Signals of SRE (Latency, Traffic, Errors, Saturation).
- Instrumented Python (FastAPI) and Node.js microservices with Prometheus metrics exporters and OpenTelemetry distributed tracing.
- Built Grafana executive and operational dashboards visualizing P99 latency, container resource saturation, and HTTP 5xx error budgets.
- Configured Prometheus alert rules and Alertmanager routing for high error rates, slow responses, and failed uptime probes; error-rate and latency alerts arrived in under 60 seconds in fault-injection drills.

### **Serverless Event-Driven Data Platform & Automated Disaster Recovery**  
*AWS Lambda | Amazon EventBridge | Amazon SQS FIFO | DynamoDB Global Tables | S3 CRR*
- Architected an asynchronous event-driven data pipeline decoupling microservices using Amazon EventBridge and SQS FIFO dead-letter queues.
- Configured automated cross-region replication (CRR) with AWS KMS envelope encryption for Amazon S3 and multi-region DynamoDB Global Tables.
- Developed an automated Python/Boto3 disaster recovery drill against a local AWS emulator: with the primary region killed under load, traffic failed over in 25 seconds and no replicated order was lost.

---

## EDUCATION
- **KPR Institute of Engineering and Technology** | *Bachelor's Degree in Biomedical Engineering*  
  *CGPA: 8.1 / 10 | Graduated: April 2024 | Coimbatore, Tamil Nadu*
- **Vidhya Vikashni Matriculation Higher Secondary School** | *Class XII (Higher Secondary)*  
  *Percentage: 81% | Tirupur, Tamil Nadu*

---

## LANGUAGES & INTERESTS
- **Languages:** English (Professional Proficiency), Tamil (Native)
- **Interests:** Cloud Architecture, Infrastructure Automation, Open Source DevOps Tooling, Volleyball

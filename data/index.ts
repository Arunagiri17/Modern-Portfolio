export const navItems = [
  { name: "About", link: "#about" },
  { name: "Certification", link: "#certification" },
  { name: "Cloud Projects", link: "#projects" },
  { name: "Experience", link: "#experience" },
  { name: "Skills", link: "#skills" },
  { name: "Resume", link: "/resume.html" },
  { name: "Contact", link: "#contact" },
];

export const heroData = {
  badge: "AWS Certified Solutions Architect – Associate",
  tagline: "ARCHITECTING RESILIENT CLOUD INFRASTRUCTURE & AUTOMATION",
  title: "DevOps & Cloud Engineer with Full-Stack Development Depth",
  description:
    "Hi, I'm Arunagiri K. I design, automate, and scale cloud infrastructure on AWS. Blending 3+ years of production full-stack engineering (FastAPI, React, Next.js, MySQL) with enterprise DevOps (Terraform, Kubernetes, Docker, CI/CD, Observability) to build resilient, cost-efficient, and secure platforms.",
};

export const certificationData = {
  title: "AWS Certified Solutions Architect – Associate",
  issuer: "Amazon Web Services (AWS)",
  status: "Certified",
  scoreDescription: "Validated expertise in designing resilient, high-performing, secure, and cost-optimized cloud architectures.",
  badgeImage: "https://images.credly.com/size/340x340/images/0e284c47-3ce8-48b8-8f63-88ba84fd29c0/image.png",
  skillsValidated: [
    "Multi-Tier High Availability Architecture",
    "Infrastructure as Code (Terraform / CloudFormation)",
    "VPC Networking, Security Groups, IAM Zero-Trust",
    "Cost Optimization & Auto-Scaling Strategies",
    "Containerized Deployments (ECS & EKS)",
    "Disaster Recovery (RTO / RPO) & S3 Cross-Region",
  ],
  pillars: [
    {
      title: "Reliability & HA",
      desc: "Multi-AZ topologies, auto-scaling groups, Route 53 health-check DNS failover, and self-healing systems.",
    },
    {
      title: "Security & IAM",
      desc: "Principle of least privilege, IAM roles for service accounts (IRSA), KMS envelope encryption, and VPC endpoint private peering.",
    },
    {
      title: "Performance & Scalability",
      desc: "Container orchestration on Kubernetes (EKS), CloudFront CDN edge caching, and ElastiCache Redis acceleration.",
    },
    {
      title: "Cost Optimization",
      desc: "Spot instance fleet utilization, S3 lifecycle tiering, right-sizing workloads, and AWS FinOps telemetry.",
    },
  ],
};

export const projects = [
  {
    id: 1,
    title: "MedTrack: Full-Stack Hospital Equipment Tracker on Serverless AWS",
    des: "Live full-stack app where hospital staff scan a QR tag to see if a device is safe to use, report breakdowns and track calibration. Built with Next.js, FastAPI and PostgreSQL, provisioned with Terraform, and released through GitHub Actions with staging tests and manual approval.",
    img: "/p2.svg",
    category: "Full Stack & CI/CD",
    architectureBadge: "Next.js + FastAPI + AWS Lambda",
    iconLists: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "AWS", "Terraform", "GitHub Actions"],
    link: "https://medtrack.arunagiri.dev",
    live: "https://medtrack.arunagiri.dev",
    screenshot: "/medtrack.png",
    github: "https://github.com/Arunagiri17/medtrack",
    metrics: "Live demo, no sign-up • Tested on every release • No stored AWS keys",
    highlights: [
      "One pipeline tests and releases the API and web app, and restores the previous API version if a health check fails.",
      "Terraform changes are planned, approved and applied in GitHub Actions, which signs in to AWS with short-lived OIDC tokens.",
      "Role-based access for ward staff, technicians and admins, with a full audit history for every device.",
    ],
  },
  {
    id: 2,
    title: "Multi-AZ AWS EKS Cluster with Terraform & ArgoCD GitOps",
    des: "Multi-AZ Kubernetes infrastructure on AWS defined in modular Terraform. Uses ArgoCD for GitOps deployment, AWS ALB Ingress Controller, ExternalDNS, cert-manager SSL, and a mix of Spot and On-Demand worker nodes to lower compute cost.",
    img: "/p1.svg",
    category: "Cloud Infrastructure & GitOps",
    architectureBadge: "Terraform + AWS EKS + ArgoCD",
    iconLists: ["AWS", "Terraform", "Kubernetes", "Docker", "ArgoCD", "GitHub Actions"],
    link: "https://github.com/Arunagiri17/aws-eks-terraform-gitops",
    github: "https://github.com/Arunagiri17/aws-eks-terraform-gitops",
    metrics: "Multi-AZ by design • Spot nodes to lower cost • GitOps sync",
    highlights: [
      "VPC across 3 Availability Zones with public/private subnet segmentation and NAT Gateways.",
      "Managed EKS cluster using the Terraform AWS EKS module with IRSA (IAM Roles for Service Accounts).",
      "Configured ArgoCD for declarative GitOps continuous delivery with automated pull-request preview environments.",
    ],
  },
  {
    id: 3,
    title: "Microservices Observability & Monitoring Platform (Prometheus, Grafana, Loki)",
    des: "Metrics, logs and traces for two microservices, with alerting and a drill that breaks one on purpose to time how fast the problem is noticed. Uses Prometheus, Grafana, Loki, Jaeger and Alertmanager, and runs locally with Docker Compose.",
    img: "/p3.svg",
    category: "Observability & SRE",
    architectureBadge: "Prometheus + Grafana + Loki + Jaeger",
    iconLists: ["Prometheus", "Grafana", "Docker", "Python"],
    link: "https://github.com/Arunagiri17/cloud-microservices-observability",
    github: "https://github.com/Arunagiri17/cloud-microservices-observability",
    metrics: "Alerts in under 60 s in drills • Logs linked to traces",
    highlights: [
      "Instrumented FastAPI and Node.js microservices with OpenTelemetry for distributed tracing across distributed endpoints.",
      "Built a Grafana dashboard visualizing traffic, 5xx error rate, p50/p99 latency, CPU, memory, and error budget burn.",
      "Configured proactive alert rules for high error rates, slow responses, disk saturation, and failed uptime probes.",
    ],
  },
  {
    id: 4,
    title: "Serverless Order Platform with Automated Disaster Recovery",
    des: "Two-region order API that keeps working when a region fails, tested on a local AWS emulator. Defined in Terraform with API Gateway, Lambda, EventBridge, SQS FIFO queues, DynamoDB and S3 replication, plus a repeatable failover drill.",
    img: "/p4.svg",
    category: "Serverless & Cloud Architecture",
    architectureBadge: "AWS Lambda + EventBridge + SQS + DynamoDB",
    iconLists: ["AWS", "Python", "Terraform", "GitHub Actions"],
    link: "https://github.com/Arunagiri17/aws-serverless-event-driven-dr",
    github: "https://github.com/Arunagiri17/aws-serverless-event-driven-dr",
    metrics: "25 s failover in local drills • No replicated order lost",
    highlights: [
      "Architected decoupling of traffic spikes using Amazon SQS dead-letter queues (DLQ) and an EventBridge event bus.",
      "Automated cross-region S3 replication with KMS customer-managed keys (CMK) and versioning safeguards.",
      "Defined 100% of the serverless architecture in Terraform, verified against a local AWS emulator.",
    ],
  },
];

export const workExperience = [
  {
    id: 1,
    company: "U2 Breakthrough Technology",
    title: "Full Stack & Cloud Infrastructure Engineer",
    period: "Apr 2024 - Present | Coimbatore, Tamil Nadu",
    desc: "Built production web applications with React and Next.js and led their cloud integration on AWS. Dockerized microservices using multi-stage builds (reducing image sizes by 40%), built automated GitHub Actions CI/CD pipelines cutting deployment rollouts by 50%, and resolved complex production issues to optimize latency and reliability.",
    skills: ["Next.js", "React", "Docker", "AWS", "CI/CD", "Performance Tuning"],
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
  },
  {
    id: 2,
    company: "Seyyone Software Solutions",
    title: "Full Stack Developer & Backend Architect",
    period: "Oct 2023 - Mar 2024 | Coimbatore, Tamil Nadu",
    desc: "Architected high-throughput backend services and REST APIs with Python (FastAPI), achieving a 30% increase in system efficiency and reducing API error rates by 15%. Designed normalized MySQL database schemas, implemented query caching, and streamlined staging deployments.",
    skills: ["Python", "FastAPI", "MySQL", "React", "Angular", "API Security"],
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 3,
    company: "KPR Institute of Engineering & Technology",
    title: "Education: B.E. in Biomedical Engineering",
    period: "2020 - 2024 | Coimbatore, Tamil Nadu",
    desc: "Graduated with a GPA of 8.1/10. Studied Data Structures, Object-Oriented Programming, Database Management Systems and Linux, and used Python scripting to automate workflows.",
    skills: ["Linux Shell", "Data Structures", "Python Scripting", "Networking"],
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
];

export const skillsCategories = [
  {
    category: "Cloud Platforms & Services",
    items: [
      { name: "AWS", level: "Advanced", desc: "EC2, S3, RDS, VPC, IAM, EKS, ECS, Lambda, CloudFront, Route 53, CloudWatch" },
      { name: "AWS Architecture", level: "Certified", desc: "Well-Architected Framework, High Availability, Disaster Recovery" },
    ],
  },
  {
    category: "IaC & Container Orchestration",
    items: [
      { name: "Terraform", level: "Proficient", desc: "Modular IaC, state management, multi-environment provisioning" },
      { name: "Docker", level: "Advanced", desc: "Multi-stage builds, rootless containers, minimal image optimization" },
      { name: "Kubernetes (EKS)", level: "Proficient", desc: "Deployments, Services, Ingress, Helm Charts, ConfigMaps, HPA" },
      { name: "ArgoCD", level: "Practitioner", desc: "Declarative GitOps sync, rollback strategies, canary releases" },
    ],
  },
  {
    category: "CI/CD & DevSecOps",
    items: [
      { name: "GitHub Actions", level: "Advanced", desc: "Automated test, build, security scan, and deploy workflows" },
      { name: "Jenkins", level: "Proficient", desc: "Declarative pipelines, webhook triggers, distributed agents" },
      { name: "Security & SAST", level: "Proficient", desc: "Trivy container scanning, SonarQube code quality gates, Vault" },
    ],
  },
  {
    category: "Observability & SRE",
    items: [
      { name: "Prometheus & Grafana", level: "Proficient", desc: "4 Golden Signals monitoring, custom metric exporters, Alertmanager rules to Slack" },
      { name: "CloudWatch & Loki", level: "Proficient", desc: "Centralized logging, metric filters, incident notification" },
    ],
  },
  {
    category: "Full-Stack Development & Scripting",
    items: [
      { name: "Python / FastAPI", level: "Advanced", desc: "High-performance async APIs, automation scripts, Boto3 SDK" },
      { name: "Linux / Bash", level: "Advanced", desc: "Shell automation, system administration, networking, SSH" },
      { name: "TypeScript / JavaScript", level: "Advanced", desc: "Production frontend and backend application logic" },
      { name: "React & Next.js", level: "Advanced", desc: "Modern UI rendering, SSR, API routes, state management" },
      { name: "MySQL / PostgreSQL", level: "Proficient", desc: "Schema design, indexing, query optimization, connection pooling" },
    ],
  },
];

export const skills = [
  { id: 1, name: "AWS Cloud", icon: "aws" },
  { id: 2, name: "Terraform", icon: "terraform" },
  { id: 3, name: "Kubernetes", icon: "kubernetes" },
  { id: 4, name: "Docker", icon: "docker" },
  { id: 5, name: "GitHub Actions", icon: "githubactions" },
  { id: 6, name: "Python", icon: "python" },
  { id: 7, name: "Prometheus", icon: "prometheus" },
  { id: 8, name: "Grafana", icon: "grafana" },
  { id: 9, name: "ArgoCD", icon: "argocd" },
  { id: 10, name: "Linux", icon: "linux" },
  { id: 11, name: "Next.js", icon: "nextjs" },
  { id: 12, name: "React", icon: "react" },
  { id: 13, name: "FastAPI", icon: "fastapi" },
  { id: 14, name: "MySQL", icon: "mysql" },
  { id: 15, name: "TypeScript", icon: "typescript" },
];

export const socialMedia = [
  {
    id: 1,
    name: "GitHub",
    img: "/git.svg",
    link: "https://github.com/Arunagiri17",
  },
  {
    id: 2,
    name: "LinkedIn",
    img: "/link.svg",
    link: "https://www.linkedin.com/in/arunagiri17/",
  },
  {
    id: 3,
    name: "Resume",
    img: "/arrow.svg",
    link: "/resume.html",
  },
];

export const gridItems = [
  {
    id: 1,
    title: "Resilient Multi-AZ Cloud Architecture on AWS",
    description: "Designing fault-tolerant, scalable VPCs and high-availability Kubernetes platforms.",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "Global Collaboration & Distributed SRE Mindset",
    description: "Experienced with remote team workflows and production on-call operations.",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "DevOps & Cloud Tech Stack",
    description: "Terraform, Kubernetes, Docker, CI/CD, AWS, Python",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Zero-Trust Security & DevSecOps Automated Scanning",
    description: "Enforcing quality gates with SonarQube, Trivy, and least-privilege IAM.",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "Bridging Full-Stack Code with Cloud Infrastructure",
    description: "FastAPI, React, and MySQL depth accelerates root-cause debugging.",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Ready to scale your cloud engineering velocity?",
    description: "Let's connect and build reliable distributed platforms together.",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

# Modern DevOps & Cloud Engineering Portfolio
### AWS Certified Solutions Architect & DevOps Platform Engineer

Welcome to the repository for **Arunagiri K's** professional portfolio website. This project showcases enterprise cloud architecture, Infrastructure as Code (Terraform), container orchestration (Kubernetes/EKS), automated DevSecOps CI/CD pipelines, and full-stack software development experience.

---

## 🌟 Key Highlights & Certifications

- **AWS Certified Solutions Architect – Associate (SAA-C03)**: Validated expertise in designing resilient, high-performing, secure, and cost-optimized architectures on AWS.
- **Full-Stack Engineering Depth**: 3+ years of production experience with Python (FastAPI), React, Next.js, and MySQL, bridging application code with automated cloud infrastructure.
- **Enterprise DevOps Toolchain**: Terraform, Docker, Kubernetes (EKS), ArgoCD, GitHub Actions, Prometheus, Grafana, Loki.

---

## 📁 Repository Structure & Key Documents

| Document | Description |
| :--- | :--- |
| **[`SERVER_SETUP.md`](./SERVER_SETUP.md)** | **Complete step-by-step server guide** for setting up Ubuntu, DNS for `arunagiri.dev`, GitHub Self-Hosted Runner systemd service, Docker, and Let's Encrypt SSL. |
| **[`DEVOPS_PROJECTS_ROADMAP.md`](./DEVOPS_PROJECTS_ROADMAP.md)** | **Comprehensive implementation guide** with architectural diagrams (Mermaid), Terraform code, GitHub Actions workflows, cost-optimization tips, and interview defense questions for all 4 enterprise cloud projects. |
| **[`RESUME_DEVOPS.md`](./RESUME_DEVOPS.md)** | ATS-friendly Markdown resume refactored specifically for Cloud & DevOps Engineer roles. |
| **[`public/resume.html`](./public/resume.html)** | Pixel-perfect, print-to-PDF ready 1-page resume matching Arunagiri's attached resume layout. |
| **[`docker-compose.yml`](./docker-compose.yml)** | Multi-container production stack (Next.js 14 Standalone + Caddy Reverse Proxy with automated Let's Encrypt SSL). |
| **[`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml)** | Production CI/CD workflow executing on self-hosted Ubuntu runner with container health check and automated prune. |
| **[`data/index.ts`](./data/index.ts)** | Centralized portfolio data: projects, experience, skills categories, certification credentials. |
| **[`components/Certification.tsx`](./components/Certification.tsx)** | High-impact AWS Certified Solutions Architect credentials showcase with 4 Well-Architected Framework pillars. |
| **[`components/RecentProjects.tsx`](./components/RecentProjects.tsx)** | Featured cloud and infrastructure projects with interactive 3D pin cards and impact metrics. |

---

## 🌐 Live Production Deployment

- **Production Domain**: [https://arunagiri.dev](https://arunagiri.dev) (and `https://www.arunagiri.dev`)
- **Hosting Environment**: Dedicated Ubuntu Linux Server (`ubuntu@arunagiri-dev`)
- **CI/CD Orchestration**: GitHub Actions with persistent Self-Hosted Runner (Systemd)
- **Container Runtime**: Docker & Docker Compose with multi-stage Alpine build
- **SSL / TLS Termination**: Let's Encrypt (Automated ACME HTTP-01 challenge with auto-renewal via Caddy / Nginx)
- **Deployment Strategy**: Automated rolling container swap on `git push` to `main` with health-check gating

👉 **For the complete, copy-paste server setup guide, see [SERVER_SETUP.md](./SERVER_SETUP.md).**

---

## 🚀 Featured Cloud & DevOps Projects

1. **[MedTrack](https://medtrack.arunagiri.dev): Full-Stack Hospital Equipment Tracker**: Live Next.js, FastAPI and PostgreSQL app on AWS Lambda, provisioned with Terraform and released through GitHub Actions with staging tests, manual approval and automatic API rollback ([code](https://github.com/Arunagiri17/medtrack)).
2. **Multi-AZ AWS EKS Cluster with Terraform & ArgoCD GitOps**: Multi-AZ Kubernetes design for AWS in modular Terraform with ArgoCD GitOps, AWS ALB Ingress, and Spot and On-Demand worker nodes.
3. **Microservices Observability & Monitoring Platform**: End-to-end telemetry stack with Prometheus, Grafana, Loki, Grafana Alloy, and Alertmanager monitoring the 4 Golden Signals of SRE, with alerts in under 60 s in fault-injection drills.
4. **Serverless Event-Driven Data Platform & Automated Disaster Recovery**: Asynchronous event processing on AWS (API Gateway, Lambda, EventBridge, SQS FIFO, DynamoDB) with automated cross-region S3 disaster recovery (25 s failover in local drills, no replicated order lost).

*For step-by-step blueprints, see [DEVOPS_PROJECTS_ROADMAP.md](./DEVOPS_PROJECTS_ROADMAP.md).*

---

## 🛠️ Tech Stack & Production Architecture

- **Framework**: Next.js 14 (App Router) & React 18 (Standalone output)
- **Styling**: Tailwind CSS & Framer Motion
- **UI Components**: Aceternity UI, 3D Pin, Spotlight, Moving Borders, Infinite Moving Cards
- **Icons**: React Icons (Simple Icons & FontAwesome 6)
- **Reverse Proxy**: Caddy (HTTP/3, Auto HTTPS) / Nginx
- **SSL Provider**: Let's Encrypt (Automated ACME TLS)
- **Containerization**: Docker Multi-Stage build (Alpine Linux runner, non-root user)
- **CI/CD Engine**: GitHub Actions Self-Hosted Runner (Systemd Daemon)

---

## 💻 Local Development

```bash
# Clone the repository
git clone https://github.com/Arunagiri17/Modern-Portfolio.git
cd Modern-Portfolio

# Install dependencies
npm install

# Run the development server
npm run dev

# Open http://localhost:3000 in your browser
```

---

## 📬 Contact & Connect

- **Email**: [arunagiri1706@gmail.com](mailto:arunagiri1706@gmail.com)
- **Location**: Tirupur / Coimbatore, Tamil Nadu, India
- **LinkedIn**: [linkedin.com/in/arunagiri17](https://www.linkedin.com/in/arunagiri17/)
- **GitHub**: [github.com/Arunagiri17](https://github.com/Arunagiri17)

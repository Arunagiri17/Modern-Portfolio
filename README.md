# Modern DevOps & Cloud Engineering Portfolio
### AWS Certified Solutions Architect & DevOps Platform Engineer

Welcome to the repository for **Arunagiri K's** professional portfolio website. This project showcases enterprise cloud architecture, Infrastructure as Code (Terraform), container orchestration (Kubernetes/EKS), automated DevSecOps CI/CD pipelines, and full-stack software development experience.

---

## 🌟 Key Highlights & Certifications

- **AWS Certified Solutions Architect – Associate (SAA-C03)**: Validated expertise in designing resilient, high-performing, secure, and cost-optimized architectures on AWS.
- **Full-Stack Engineering Depth**: 3+ years of production experience with Python (FastAPI), React, Next.js, and MySQL, bridging application code with automated cloud infrastructure.
- **Enterprise DevOps Toolchain**: Terraform, Docker, Kubernetes (EKS), ArgoCD, GitHub Actions, Prometheus, Grafana, Loki.

---

## 📁 What is where

| Path | Description |
| :--- | :--- |
| [`data/index.ts`](./data/index.ts) | Projects, experience, skills and certification text |
| [`components/`](./components) | Page sections |
| [`public/resume.html`](./public/resume.html) | One-page resume, also saved as [`Arunagiri_K_Resume.pdf`](./public/Arunagiri_K_Resume.pdf) |
| [`RESUME_DEVOPS.md`](./RESUME_DEVOPS.md) | Resume in Markdown |
| [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) | Builds and publishes the site |

After changing `resume.html`, open it in a browser, print it to PDF and replace the PDF file.

---

## 🌐 Deployment

The site is a static Next.js export on **GitHub Pages** at [arunagiri.dev](https://arunagiri.dev). Every
push to `prod` builds and publishes it with GitHub Actions.

`SERVER_SETUP.md`, `docs/`, the Docker files, `Caddyfile` and `nginx/` are from an earlier self-hosted setup
and are not used by the live site.

---

## 🚀 Featured Projects

1. **[MedTrack](https://medtrack.arunagiri.dev)**: Live hospital equipment tracker built with Next.js, FastAPI and PostgreSQL on AWS Lambda, provisioned with Terraform and released through GitHub Actions with staging tests, manual approval and automatic API rollback ([code](https://github.com/Arunagiri17/medtrack)).
2. **[Microservices Observability](https://github.com/Arunagiri17/cloud-microservices-observability)**: Metrics, logs, traces and alerts with Prometheus, Grafana, Loki and Jaeger. Alerts arrived in under 60 s in local drills.
3. **[Serverless Disaster Recovery](https://github.com/Arunagiri17/aws-serverless-event-driven-dr)**: Two-region order API in Terraform, tested on a local AWS emulator with a 25 s failover.

---

## 🛠️ Tech Stack

Next.js 14, React 18, TypeScript, Tailwind CSS, Framer Motion and React Icons.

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

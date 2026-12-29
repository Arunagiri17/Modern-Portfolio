export const navItems = [
  { name: "Journey", link: "#journey", wideOnly: true },
  { name: "Projects", link: "#projects" },
  { name: "Certification", link: "#certification", wideOnly: true },
  { name: "Experience", link: "#experience" },
  { name: "Skills", link: "#skills", wideOnly: true },
  { name: "Resume", link: "/resume.html" },
  { name: "Contact", link: "#contact" },
];

export const certificationData = {
  title: "AWS Certified Solutions Architect – Associate",
  issuer: "Amazon Web Services",
  exam: "SAA-C03",
  covers: "designing secure, resilient, high-performing and cost-optimized architectures",
  link: "https://www.credly.com/badges/eeaa183f-8132-4987-ae4d-97039dd3fb82/public_url",
};

// The first project is shown full width.
export const projects = [
  {
    id: 1,
    title: "MedTrack",
    des: "Hospital staff scan a QR tag to see if a device is safe to use, report breakdowns and track calibration. Pick a role and try it. No sign-up needed.",
    iconLists: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "AWS", "Terraform", "GitHub Actions"],
    live: "https://medtrack.arunagiri.dev",
    screenshot: "/medtrack.png",
    github: "https://github.com/Arunagiri17/medtrack",
    highlights: [
      "Role-based access for ward staff, technicians and admins, with an audit history for every device.",
      "AWS resources are defined in Terraform. Changes are planned, approved and applied in GitHub Actions.",
      "GitHub signs in to AWS with short-lived tokens, so no AWS keys are stored.",
    ],
  },
  {
    id: 2,
    title: "Microservices Observability",
    metrics: "Alerts in under 60 seconds in drills",
    des: "Metrics, logs and traces for two microservices, with a drill that breaks one on purpose to time how fast it is noticed. Runs locally with Docker Compose.",
    iconLists: ["Prometheus", "Grafana", "Docker", "Python"],
    github: "https://github.com/Arunagiri17/cloud-microservices-observability",
    highlights: [
      "FastAPI and Node.js services instrumented with OpenTelemetry.",
      "Grafana links each log line to its trace across both services.",
      "Alerts for errors, slow responses and failed uptime checks.",
    ],
  },
  {
    id: 3,
    title: "Serverless Disaster Recovery",
    metrics: "25-second failover in local drills",
    des: "A two-region order API that keeps working when a region fails. Defined in Terraform and tested on a local AWS emulator.",
    iconLists: ["AWS", "Python", "Terraform"],
    github: "https://github.com/Arunagiri17/aws-serverless-event-driven-dr",
    highlights: [
      "Built with API Gateway, Lambda, SQS FIFO, EventBridge and DynamoDB.",
      "Orders stuck in the failed region are recovered in the other one.",
      "No order that had time to replicate was lost in the drills.",
    ],
  },
];

// `scene` picks the matching illustration in components/Journey/Scenes.tsx and `color` a --c-* value in app/globals.css.
export const journey = [
  {
    scene: "heartbeat",
    label: "Biomedical",
    color: "danger",
    stage: "Where it began",
    title: "I studied heartbeats before I wrote code",
    text: "My degree is in Biomedical Engineering at KPR Institute of Engineering and Technology. I moved into software and was working as a developer before I graduated.",
  },
  {
    scene: "frontend",
    label: "Front end",
    color: "info",
    stage: "Front end, Seyyone Software Solutions",
    title: "First, I built what people see",
    text: "I started as a front-end developer, turning ideas into screens people could click, scroll and use. Then I wanted to know more.",
  },
  {
    scene: "backend",
    label: "Backend",
    color: "purple",
    stage: "Full stack",
    title: "Then I went behind the screen",
    text: "I was curious about what happened after the click, so I taught myself APIs and databases and became a full stack developer.",
  },
  {
    scene: "pipeline",
    label: "First deploy",
    color: "ok",
    stage: "First deployments, U2 Breakthrough Technology",
    title: "A small task opened a big door",
    text: "At a startup, you build it, test it and ship it. My first part in deployment was small: merge the code and check that the pipeline passed. I wanted to know what that pipeline was really doing.",
  },
  {
    scene: "cloud",
    label: "AWS",
    color: "aws",
    stage: "AWS Certified Solutions Architect – Associate",
    title: "So I learned the cloud",
    text: "I studied AWS alongside my job and earned my Solutions Architect – Associate certification. Along the way, I began managing deployments to the dev environment on my own.",
  },
  {
    scene: "production",
    label: "Production",
    color: "danger",
    stage: "Production",
    title: "Production taught me the most",
    text: "In production, real issues affect real users, so I look for evidence before I fix anything. I work the same way in dev: when a Spring Boot service restarted with no clear error, I traced it to an out-of-memory kill and resized its heap and memory limits.",
  },
  {
    scene: "loop",
    label: "Today",
    color: "purple",
    stage: "Today",
    title: "Now I write the code and ship it",
    text: "With 3 years of experience, I take applications from the first line of code to production. AI tools help me move faster, and I review and test everything before it ships.",
  },
] as const;

export const workExperience = [
  {
    id: 1,
    company: "U2 Breakthrough Technology",
    title: "Full Stack & Cloud Developer",
    period: "Apr 2024 - Present | Coimbatore, Tamil Nadu",
    desc: "Built production web applications with React and Next.js and led their cloud integration on AWS. Dockerized microservices with multi-stage builds to keep images small, automated testing and deployment with GitHub Actions, and resolved production issues affecting latency and reliability.",
    skills: ["Next.js", "React", "Docker", "AWS", "CI/CD", "Performance Tuning"],
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
  },
  {
    id: 2,
    company: "Seyyone Software Solutions",
    title: "Front-End Developer → Full Stack Developer",
    period: "Oct 2023 - Mar 2024 | Coimbatore, Tamil Nadu",
    desc: "Built backend services and REST APIs with Python (FastAPI). Designed normalized MySQL database schemas, implemented query caching, and streamlined staging deployments.",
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
      { name: "AWS", desc: "EC2, S3, RDS, VPC, IAM, EKS, ECS, Lambda, CloudFront, Route 53, CloudWatch" },
      { name: "Architecture", desc: "Well-Architected Framework, high availability, disaster recovery" },
    ],
  },
  {
    category: "IaC & Container Orchestration",
    items: [
      { name: "Terraform", desc: "Modular IaC, state management, multi-environment provisioning" },
      { name: "Docker", desc: "Multi-stage builds, rootless containers, minimal image optimization" },
      { name: "Kubernetes (EKS)", desc: "Deployments, Services, Ingress, Helm Charts, ConfigMaps, HPA" },
      { name: "ArgoCD", desc: "Declarative GitOps sync, rollback strategies, canary releases" },
    ],
  },
  {
    category: "CI/CD, Security & Observability",
    items: [
      { name: "GitHub Actions", desc: "Automated test, build, security scan, and deploy workflows" },
      { name: "Jenkins", desc: "Declarative pipelines, webhook triggers, distributed agents" },
      { name: "Security & SAST", desc: "Trivy container scanning, SonarQube code quality gates, Vault" },
      { name: "Prometheus & Grafana", desc: "4 Golden Signals monitoring, custom metric exporters, Alertmanager rules to Slack" },
      { name: "CloudWatch & Loki", desc: "Centralized logging, metric filters, incident notification" },
    ],
  },
  {
    category: "Full-Stack Development & Scripting",
    items: [
      { name: "Python / FastAPI", desc: "High-performance async APIs, automation scripts, Boto3 SDK" },
      { name: "Linux / Bash", desc: "Shell automation, system administration, networking, SSH" },
      { name: "TypeScript / JavaScript", desc: "Production frontend and backend application logic" },
      { name: "React & Next.js", desc: "Modern UI rendering, SSR, API routes, state management" },
      { name: "MySQL / PostgreSQL", desc: "Schema design, indexing, query optimization, connection pooling" },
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

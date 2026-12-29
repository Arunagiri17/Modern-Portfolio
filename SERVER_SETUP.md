# Ubuntu Server Deployment & GitHub Self-Hosted Runner Setup Guide
### Domain: [arunagiri.dev](https://arunagiri.dev) | Next.js 14 | Docker | Let's Encrypt SSL

This guide walks you through setting up your Ubuntu server (`ubuntu@arunagiri-dev`), configuring your domain DNS, installing the GitHub Actions Self-Hosted Runner, and enabling automated CI/CD deployments with Let's Encrypt SSL.

---

## 🏗️ Architecture Overview

```mermaid
graph TD
    User["🌐 Visitor (Browser)"] -->|HTTPS :443| DNS["DNS: arunagiri.dev"]
    DNS -->|A Record| IP["Ubuntu Server (Public IP)"]
    
    subgraph "Ubuntu Server (ubuntu@arunagiri-dev)"
        FW["UFW Firewall (80, 443, 22)"]
        
        subgraph "Docker Compose Network"
            Caddy["Caddy Reverse Proxy (portfolio-caddy)\n• Auto Let's Encrypt SSL\n• HTTP to HTTPS Redirect\n• HTTP/2 & HTTP/3 Support"]
            App["Next.js App (portfolio-app)\n• Node 20 Standalone Server\n• Internal Port 3000"]
        end
        
        Runner["GitHub Actions Self-Hosted Runner\n(systemd service: actions.runner.service)"]
    end
    
    LE["🔒 Let's Encrypt CA"] <-->|ACME Challenge| Caddy
    IP --> FW
    FW --> Caddy
    Caddy -->|Reverse Proxy| App

    subgraph "GitHub Cloud"
        Repo["GitHub Repo (Arunagiri17/Modern-Portfolio)\nPush to 'main' branch"]
        Workflow[".github/workflows/deploy.yml"]
    end

    Repo --> Workflow
    Workflow -->|Long-polling HTTPS| Runner
    Runner -->|docker compose up -d --build| App
```

---

## 📋 Table of Contents

1. [Step 1: Point Domain DNS to Your Server IP](#step-1-point-domain-dns-to-your-server-ip)
2. [Step 2: Server Firewall & Docker Permissions](#step-2-server-firewall--docker-permissions)
3. [Step 3: Install & Configure GitHub Self-Hosted Runner](#step-3-install--configure-github-self-hosted-runner)
4. [Step 4: Initial Bootstrap Deployment](#step-4-initial-bootstrap-deployment)
5. [Step 5: Verify SSL Certificate (Let's Encrypt)](#step-5-verify-ssl-certificate-lets-encrypt)
6. [Step 6: Test Automated CI/CD Deployment](#step-6-test-automated-cicd-deployment)
7. [Alternative: Using Host Nginx + Certbot](#alternative-using-host-nginx--certbot)
8. [Maintenance & Useful Operations](#maintenance--useful-operations)

---

## Step 1: Point Domain DNS to Your Server IP

Before requesting a Let's Encrypt SSL certificate, your domain **must** resolve to your Ubuntu server's public IPv4 address.

1. Go to your domain registrar (e.g., Namecheap, Cloudflare, GoDaddy, Hostinger, AWS Route53).
2. Open DNS Management for **`arunagiri.dev`** and add the following records:

| Record Type | Name / Host | Target / Value | TTL |
| :--- | :--- | :--- | :--- |
| **A** | `@` | `<YOUR_SERVER_PUBLIC_IP>` | Auto / 300s |
| **A** (or CNAME) | `www` | `<YOUR_SERVER_PUBLIC_IP>` (or `arunagiri.dev`) | Auto / 300s |

> [!TIP]
> Find your server's public IP on your server by running:
> ```bash
> curl -s https://ifconfig.me
> ```

3. Verify DNS propagation from your terminal:
```bash
# Check DNS resolution
dig +short arunagiri.dev
dig +short www.arunagiri.dev

# Or using nslookup
nslookup arunagiri.dev
```

---

## Step 2: Server Firewall & Docker Permissions

Connect to your server via SSH:
```bash
ssh ubuntu@<YOUR_SERVER_PUBLIC_IP>
```

### 1. Allow Traffic in UFW Firewall
Ensure ports **22** (SSH), **80** (HTTP for ACME challenges), and **443** (HTTPS for SSL) are open:
```bash
sudo ufw allow 22/tcp comment 'SSH'
sudo ufw allow 80/tcp comment 'HTTP Let Encrypt'
sudo ufw allow 443/tcp comment 'HTTPS'
sudo ufw allow 443/udp comment 'HTTP3 QUIC'
sudo ufw enable
sudo ufw status
```

> [!NOTE]
> If your server is hosted on AWS EC2, Lightsail, or Oracle Cloud, also ensure your **Security Group** allows inbound traffic for Port **80 (HTTP)**, Port **443 (HTTPS)**, and Port **22 (SSH)**.

### 2. Configure Docker Permissions for `ubuntu` User
Ensure the `ubuntu` user can execute Docker commands without typing `sudo`:
```bash
# Add ubuntu user to the docker group
sudo usermod -aG docker ubuntu

# Apply group changes immediately
newgrp docker

# Verify Docker works without sudo
docker ps
docker compose version
```

---

## Step 3: Install & Configure GitHub Self-Hosted Runner

A self-hosted runner executes jobs directly on your Ubuntu server without needing to expose SSH keys or port 22 to GitHub.

### 1. Get Runner Token from GitHub
1. Open your repository in your browser: `https://github.com/Arunagiri17/Modern-Portfolio`
2. Navigate to **Settings** > **Actions** > **Runners**.
3. Click the green button **"New self-hosted runner"**.
4. Select **Runner image**: `Linux`, **Architecture**: `x64`.

### 2. Download and Configure the Runner on Ubuntu
Run the following commands on your server as the `ubuntu` user:

```bash
# 1. Create a dedicated directory for the runner
mkdir -p ~/actions-runner && cd ~/actions-runner

# 2. Download the latest GitHub Actions runner package (check GitHub UI for latest version number)
curl -o actions-runner-linux-x64-2.321.0.tar.gz -L https://github.com/actions/runner/releases/download/v2.321.0/actions-runner-linux-x64-2.321.0.tar.gz

# 3. Extract the installer
tar xzf ./actions-runner-linux-x64-2.321.0.tar.gz

# 4. Configure the runner (Replace <YOUR_TOKEN> with the token from GitHub UI)
./config.sh --url https://github.com/Arunagiri17/Modern-Portfolio --token <YOUR_TOKEN> --name arunagiri-dev-runner --work _work --unattended
```

### 3. Install and Run the Runner as a Systemd Service
To ensure the runner runs 24/7 in the background and restarts automatically on server reboot:

```bash
# Install systemd service
sudo ./svc.sh install ubuntu

# Start the service
sudo ./svc.sh start

# Check runner service status
sudo ./svc.sh status
```

You should now see the runner listed with an **"Idle"** (green) status under **GitHub Settings > Actions > Runners**! 🎉

---

## Step 4: Initial Bootstrap Deployment

You can do an initial manual clone to verify everything builds and runs cleanly before relying solely on the workflow:

```bash
# Clone the repository to the server
git clone https://github.com/Arunagiri17/Modern-Portfolio.git ~/Modern-Portfolio
cd ~/Modern-Portfolio

# Start the containers in background
docker compose up -d --build
```

Check running containers:
```bash
docker compose ps
```
Output should show:
```
NAME              IMAGE                     COMMAND                  SERVICE      STATUS
portfolio-app     arunagiri-portfolio:latest "docker-entrypoint.s…"   portfolio    Up (healthy)
portfolio-caddy   caddy:2.8-alpine          "caddy run --config …"   caddy        Up
```

---

## Step 5: Verify SSL Certificate (Let's Encrypt)

Watch the Caddy logs to confirm Let's Encrypt certificate issuance:
```bash
docker compose logs -f caddy
```

Look for lines indicating:
```text
[INFO] [arunagiri.dev] Certificate obtained successfully
[INFO] [www.arunagiri.dev] Certificate obtained successfully
[INFO] Serving HTTPS on :443
```

Now visit **[https://arunagiri.dev](https://arunagiri.dev)** in your browser!
- Notice the secure padlock icon 🔒
- Click the padlock to view certificate details: Issuer **Let's Encrypt**.
- Automatic HTTP to HTTPS redirection is active.

---

## Step 6: Test Automated CI/CD Deployment

Whenever you push to the `main` branch, the deployment pipeline executes automatically:

1. Push a change to `main`:
   ```bash
   git add .
   git commit -m "feat: setup docker deployment with letsencrypt and self-hosted runner"
   git push origin main
   ```
2. In GitHub, go to the **Actions** tab.
3. Watch the workflow **"Deploy Portfolio to Production"** run:
   - Runner picks up job
   - Checks out latest code
   - Builds the production image with standalone Next.js
   - Swaps containers with zero downtime
   - Runs automated health check
   - Prunes unused Docker cache to maintain disk space
   - Generates deployment summary with link to [arunagiri.dev](https://arunagiri.dev)

### Manual 1-Click Trigger:
You can also manually deploy anytime:
- Go to GitHub **Actions** tab.
- Click **"Deploy Portfolio to Production"** on the left.
- Click **"Run workflow"** > Select branch `main` > Click **"Run workflow"**.

---

## Alternative: Using Host Nginx + Certbot

If you prefer running Nginx directly on the Ubuntu host instead of in a container:

1. Stop Caddy in Docker:
   ```bash
   cd ~/Modern-Portfolio
   docker stop portfolio-caddy
   ```
2. Expose portfolio app port to `127.0.0.1:3000` in `docker-compose.yml`:
   ```yaml
   ports:
     - "127.0.0.1:3000:3000"
   ```
3. Install Nginx and Certbot on Ubuntu:
   ```bash
   sudo apt update
   sudo apt install -y nginx certbot python3-certbot-nginx
   ```
4. Copy the provided Nginx configuration:
   ```bash
   sudo cp ~/Modern-Portfolio/nginx/default.conf /etc/nginx/sites-available/arunagiri.dev
   sudo ln -s /etc/nginx/sites-available/arunagiri.dev /etc/nginx/sites-enabled/
   sudo rm -f /etc/nginx/sites-enabled/default
   ```
5. Obtain Let's Encrypt certificate:
   ```bash
   sudo certbot --nginx -d arunagiri.dev -d www.arunagiri.dev --non-interactive --agree-tos -m arunagiri1706@gmail.com
   sudo systemctl reload nginx
   ```
6. Certbot sets up an automatic systemd timer for renewals:
   ```bash
   sudo systemctl status certbot.timer
   ```

---

## Maintenance & Useful Operations

### Checking Service Logs
```bash
# View portfolio application logs
docker compose logs -f portfolio

# View Caddy reverse proxy / SSL logs
docker compose logs -f caddy
```

### Checking System Resources
```bash
# Check memory and CPU usage of containers
docker stats --no-stream

# Check disk space
df -h /
```

### GitHub Runner Maintenance
```bash
# Check runner status
sudo systemctl status actions.runner.*

# Restart runner
sudo ~/actions-runner/svc.sh stop
sudo ~/actions-runner/svc.sh start

# View runner logs
journalctl -u actions.runner.* -f
```

### Force SSL Certificate Renewal (if ever needed)
Caddy automatically renews certificates 30 days before expiration. To force renewal manually:
```bash
docker exec -it portfolio-caddy caddy reload
```

### Cleaning Up Unused Docker Objects
The workflow already runs `docker image prune -f`. If you ever want a full cleanup:
```bash
docker system prune -a --volumes -f
```

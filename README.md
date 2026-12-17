# DOOMSDAY — Multiverse Command Center

An Avengers: Doomsday-inspired DevOps and DevSecOps project deployed on AWS EC2.

## Architecture

```mermaid
flowchart TD
    A[GitHub] --> B[GitHub Actions]
    B --> C[Application Tests and Gitleaks]
    C --> D[Docker Build]
    D --> E[Trivy Security Scan]
    E --> F[Docker Hub]
    F -->|Manual Deployment| G[AWS EC2]
    G --> H[Nginx]
    H --> I[Flask Application]
    J[Blackbox Exporter] --> H
    K[Prometheus] --> J
    L[Grafana] --> K
```

## Technology Stack

| Category | Technologies |
|---|---|
| Cloud | AWS EC2 |
| OS | Ubuntu 26.04 LTS |
| Application | Flask, Gunicorn |
| Containerization | Docker, Docker Compose |
| Reverse Proxy | Nginx |
| CI | GitHub Actions |
| Registry | Docker Hub |
| DevSecOps | Gitleaks, Trivy |
| Observability | Prometheus, Blackbox Exporter, Grafana |

## Features

- Multi-stage Docker builds
- Non-root container execution
- Application health checks
- Nginx reverse proxy
- Automated testing and image publishing
- Secret detection and vulnerability scanning
- Versioned container images
- Application availability and latency monitoring

## Deployment Instructions

### Prerequisites

- Ubuntu EC2 instance
- Docker
- Docker Compose
- Git
- Docker Hub access

### Install dependencies

```bash
sudo apt update
sudo apt install -y git docker.io docker-compose-v2 curl openssl
sudo systemctl enable --now docker
```

### Clone repository

```bash
git clone https://github.com/akhilantotharayil/doomsday-command-center.git
cd doomsday-command-center
```

### Pull the scanned application image

Select the commit SHA from a successful GitHub Actions pipeline.

```bash
read -rp "Enter successful CI commit SHA: " IMAGE_TAG

IMAGE="docker.io/akhilanto/doomsday-command-center:$IMAGE_TAG"

sudo docker login -u akhilanto
sudo docker pull "$IMAGE"
```

### Configure environment

For a fresh deployment:

```bash
umask 077
printf 'DOOMSDAY_IMAGE=%s\nGRAFANA_ADMIN_PASSWORD=%s\n' \
"$IMAGE" "$(openssl rand -hex 20)" > .env

chmod 600 .env
```

Never commit the `.env` file.

### Start application and monitoring services

```bash
sudo docker compose up -d --no-build --wait
sudo docker compose ps
sudo docker logout
```

### Verify application health

```bash
curl http://127.0.0.1:8080/health
curl http://127.0.0.1:8080/api/status
```

### Access services using SSH tunnelling

From your local computer:

```bash
ssh -i /path/to/key.pem \
-L 8081:127.0.0.1:8080 \
-L 9090:127.0.0.1:9090 \
-L 3000:127.0.0.1:3000 \
-N ubuntu@EC2_PUBLIC_IP
```

| Service | URL |
|---|---|
| Application | http://localhost:8081 |
| Prometheus | http://localhost:9090 |
| Grafana | http://localhost:3000 |

Grafana username: `admin`

Use the password generated in your local `.env` file.

## DevSecOps Implementation

Gitleaks scans Git history for exposed credentials.

Trivy scans the application container image for known vulnerabilities.

| Severity | Initial Scan | After Remediation |
|---|---:|---:|
| HIGH | 60 | 49 |
| CRITICAL | 0 | 0 |

Operating system package remediation reduced HIGH findings by approximately 18.3%.

The pipeline blocks all CRITICAL vulnerabilities and HIGH vulnerabilities with available fixes. Remaining unfixed HIGH findings are documented for further review.

## Observability

Blackbox Exporter performs HTTP probes against the application.

Prometheus collects metrics and Grafana visualizes:

- Application availability
- HTTP response codes
- Response latency
- Historical probe success

## Incident Simulation

Stop only the application container:

```bash
sudo docker compose stop app
```

Observe failed probes in Grafana.

Restore the application:

```bash
sudo docker compose start app
```

Verify recovery:

```bash
curl http://127.0.0.1:8080/health
```

## Project Scope

This project is a private, production-oriented learning environment.

CI and image publishing are automated. EC2 deployment is manual. Terraform, automated remote deployment and public HTTPS are not currently implemented.

## Author

Akhil Anto Tharayil

## Disclaimer

This is an independent fan-inspired technical project.
It is not affiliated with Marvel Studios or Disney and uses original concept artwork.

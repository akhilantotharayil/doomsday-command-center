# DOOMSDAY — Multiverse Command Center

An independent Avengers: Doomsday-inspired DevOps portfolio project by Akhil Anto Tharayil. This is not affiliated with Marvel Studios or Disney. Original artwork and non-canon fictional mission content are used; this is neither an official movie site nor a source of film spoilers.

## Phase 1: application foundation

Responsive HTML/CSS/JavaScript frontend, a lightweight Flask API, locally hosted fonts, and a small automated test suite. The application displays real browser-measured status-request latency, release version, and responding worker uptime. The fictional mission briefings are clearly labelled and do not represent live infrastructure.

## Run locally

Requirements: Python 3.12+.

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

Open http://127.0.0.1:8000 in your browser.

```bash
curl -i http://127.0.0.1:8000/health
curl http://127.0.0.1:8000/api/status
python -m unittest discover -s tests -v
```

The local Flask development server binds only to loopback. For a production-style local test, stop it and run:

```bash
gunicorn --bind 127.0.0.1:8000 --workers 1 app:app
```

The status endpoint reports the worker's age, not machine uptime or external service availability. With multiple Gunicorn workers, the reported uptime can differ from one request to the next.

## Endpoints

| Route | Purpose |
| --- | --- |
| `/` | Website |
| `/health` | HTTP liveness probe |
| `/api/status` | Current worker uptime and build version |

## Roadmap (not implemented yet)

1. Git version control and Docker packaging.
2. Manual AWS EC2 deployment with Nginx.
3. Terraform provisioning and GitHub Actions CI/CD.
4. Gitleaks, Trivy and additional security testing.
5. Prometheus, Grafana and incident demonstrations.
6. Document the architecture and deployment, and prepare a LinkedIn showcase.

No AWS resources need to be created for Phase 1.

## Font licenses

Bebas Neue and Space Grotesk are distributed under the SIL Open Font License; copies are in static/fonts. Hero artwork is an original concept image for this project.

### Hero artwork provenance

The built-in image generation tool produced the original concept art at `static/img/eclipse.webp`. Prompt: “A monumental dark silver orbital citadel with ominous angular crown-like architecture floats over a broken city, a gigantic luminous emerald-green cosmic eclipse/ring and crystalline space-time fractures behind it, storm clouds and subtle sparks. Original cinematic production design, darkest left third for website headline, no humans, actors, logos, existing posters, text or watermarks.”

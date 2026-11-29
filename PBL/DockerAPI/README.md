# PBL Assignment – DockerAPI (Containerized FastAPI Service)

**Student:** Avnish Bhatt  
**SAP / Roll No:** 590016871  
**Course:** Backend Development (`CSFS3008P`) | UPES, Dehradun

## Overview
A stateless Student Management API built with **FastAPI**, tested automatically with **pytest** (`TestClient`), containerized using **Docker** (`python:3.12-slim`) + **Docker Compose**, and wired with a **GitHub Actions** CI workflow.

## Directory Structure
```text
PBL/DockerAPI/
├── main.py
├── automationTesting.py
├── requirements.txt
├── Dockerfile
├── docker-compose.yml
└── .github/workflows/ActionsYaml.yaml
```

## What Was Implemented
- **FastAPI Application (`main.py`):** Student Management API with `/`, `/health`, and full CRUD routes under `/students`, plus structured request logging middleware.
- **Automated Route Testing (`automationTesting.py`):** Verifies all endpoints and `404` error handling using FastAPI `TestClient` and `pytest`.
- **Containerization (`Dockerfile` & `docker-compose.yml`):** Packages the service on `python:3.12-slim` with a `/health` probe and single-command orchestration.
- **CI Pipeline (`.github/workflows/ActionsYaml.yaml`):** Runs `pytest automationTesting.py` and builds the Docker image on push/PR to `main`.

## How to Run Locally
```bash
cd PBL/DockerAPI
pip install -r requirements.txt
pytest automationTesting.py -v
uvicorn main:app --reload --port 8000
```
Or with Docker Compose:
```bash
docker compose up --build
```

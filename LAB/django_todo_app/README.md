# Experiment 15: Dockerized Django To-Do Application (with Static Files & Modular Templates)

**Student:** Avnish Bhatt  
**SAP / Roll No:** 590016871  
**Source Code:** [`LAB/django_todo_app/`](https://github.com/avnishb545-sketch/backend/tree/main/LAB/django_todo_app)

> **Execution Note:** GitHub Pages hosts only static documentation (`index.html`). To run the Django server or Docker container, open this repository locally in **desktop VS Code** (`code .`) and use the VS Code integrated terminal.

## Project Structure
- `manage.py` — Django CLI entry point.
- `todo_project/` — Project config (`settings.py` supports `DB_PATH`, `DJANGO_ALLOWED_HOSTS`, `STATICFILES_DIRS`, `STATIC_ROOT`, and WhiteNoise; `urls.py` includes `todo.urls`).
- `static/todo/style.css` — Static stylesheet served via Django's `static` template tag and `STATICFILES_DIRS`.
- `todo/models.py` — `Task` model (`title`, `completed`, `created_at`).
- `todo/views.py` & `todo/urls.py` — Full CRUD (`task_list`, `add_task`, `edit_task`, `toggle_task`, `delete_task`) with 404 safety.
- `todo/admin.py` — Registers `Task` in Django Admin (`/admin/`).
- `todo/templates/todo/` — Modular templates using Django template inheritance (`extends 'todo/base.html'`) and `include` partials (`partials/_navbar.html`, `partials/_task_item.html`, `partials/_footer.html`), plus `add_task.html` and `edit_task.html`.
- `Dockerfile`, `docker-compose.yml`, `.dockerignore`, `requirements.txt`, `docker-data/` — Container packaging using `python:3.12-slim`, Gunicorn on port `8000`, and `/app/data/db.sqlite3` volume persistence.

---

## Option 1: Run Locally in Desktop VS Code (Python / Django)

1. Open the repository root in desktop VS Code (`File -> Open Folder...` or `code .`).
2. Open a PowerShell terminal in VS Code and run:
```powershell
cd LAB\django_todo_app
.\venv\Scripts\activate
python manage.py migrate
python manage.py runserver
```
3. Open **`http://127.0.0.1:8000/`** in your browser.

### Run Automated Django Tests
```powershell
.\venv\Scripts\python.exe manage.py test todo --verbosity=2
```

### Optional: Create Admin User
```powershell
python manage.py createsuperuser
```
Then visit `http://127.0.0.1:8000/admin/`.

---

## Option 2: Run with Docker (Persistent SQLite)

> Requires **Docker Desktop** running on your machine.

### Build the Docker Image
```powershell
cd LAB\django_todo_app
docker build -t django-todo:v1 .
```

### Run Container with Port Mapping & Persistent Volume
```powershell
docker run -d --name django-todo -p 8080:8000 -v "${PWD}/docker-data:/app/data" django-todo:v1
```
Open **`http://localhost:8080/`** in your browser.

Or use Docker Compose:
```powershell
docker compose up --build
```

### Inspect Container & Verify Persistence
```powershell
# Check running container status and port mapping
docker ps

# View Gunicorn & migration logs
docker logs django-todo

# Run Django system checks inside the container
docker exec django-todo python manage.py check

# Stop and remove container, then recreate with the same bind mount
docker stop django-todo
docker rm django-todo
docker run -d --name django-todo -p 8080:8000 -v "${PWD}/docker-data:/app/data" django-todo:v1
```
Tasks stored in `./docker-data/db.sqlite3` persist across container stop/remove/recreate cycles.

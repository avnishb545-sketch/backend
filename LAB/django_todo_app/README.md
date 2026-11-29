# Experiment 15: Django To-Do Application (with Static Files & Modular Templates)

**Student:** Avnish Bhatt  
**SAP / Roll No:** 590016871

## Project Structure
- `manage.py` — Django CLI entry point.
- `todo_project/` — Project config (`settings.py` registers `'todo'` and `STATICFILES_DIRS`, `urls.py` includes `todo.urls`).
- `static/todo/style.css` — Static stylesheet served via Django's `static` template tag and `STATICFILES_DIRS`.
- `todo/models.py` — `Task` model (`title`, `completed`, `created_at`).
- `todo/views.py` & `todo/urls.py` — Full CRUD (`task_list`, `add_task`, `toggle_task`, `delete_task`) with 404 safety.
- `todo/admin.py` — Registers `Task` in Django Admin (`/admin/`).
- `todo/templates/todo/` — Modular templates using Django template inheritance (`extends 'todo/base.html'`) and `include` partials (`partials/_navbar.html`, `partials/_task_item.html`, `partials/_footer.html`).

## How to Run in VS Code
```powershell
.\venv\Scripts\activate
python manage.py runserver
```
Open `http://127.0.0.1:8000/` in your browser.

### Optional: Create Admin User
```powershell
python manage.py createsuperuser
```
Then visit `http://127.0.0.1:8000/admin/`.

### Run Automated Tests
```powershell
python manage.py test
```

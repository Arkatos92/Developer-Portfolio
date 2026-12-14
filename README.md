# Developer Portfolio

A personal portfolio web application created during my career transition to software development. It combines a Django REST backend, SQLite and a responsive HTML/CSS/JavaScript frontend.

## Features

- Project data served through a REST API
- Django admin for managing projects and skills
- Contact form with server-side validation and basic request throttling
- Responsive dark design and cursor glow effect

## Run locally (Windows PowerShell)

Install a Python version compatible with the requirements (Python 3.12 recommended for a fresh environment). If you already have a working Windows virtual environment named venv, you can reuse it instead of creating .venv. From the repository root:

```powershell
cd backend
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
$env:DJANGO_DEBUG = "1"
.\.venv\Scripts\python.exe manage.py migrate
.\.venv\Scripts\python.exe manage.py loaddata portfolio
.\.venv\Scripts\python.exe manage.py runserver
```

Open http://127.0.0.1:8000/ in your browser. The frontend and API are served from the same origin. To access the administration interface, run `manage.py createsuperuser` with the virtual environment's Python and visit `/admin/`.

Run the included tests using ` .\.venv\Scripts\python.exe manage.py test ` while `DJANGO_DEBUG` is set for local development.

## API

- `GET /api/projects/` — project list
- `GET /api/skills/` — skill list (managed in admin; frontend skills are static)
- `POST /api/contact/` — store a contact message; does not send email

## Deployment and privacy

This repository is a local demonstration, not a production deployment. GitHub Pages cannot run the Django backend. Before hosting publicly, configure a strong `DJANGO_SECRET_KEY`, `DJANGO_ALLOWED_HOSTS`, HTTPS, secure cookies, a production server and static file handling, and run Django's deployment checks. Keep debug disabled. Review dependencies, privacy notices, legal requirements and contact-message retention, add appropriate abuse protection and persistent shared cache for throttling. The local database, virtual environment and secrets must not be committed. Review public contact details and screenshots before publication.

## Development note

Original project by Andre Waltnitzki. The portfolio preparation included AI-assisted configuration, documentation, frontend safety improvements and initial tests. The original architecture and visual design were retained.

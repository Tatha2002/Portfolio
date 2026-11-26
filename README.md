# Developer Portfolio - Django + Bootstrap 5

A responsive one-page portfolio built with Django and Bootstrap 5. GitHub repositories are loaded dynamically through the public GitHub API, and contact form submissions are stored in SQLite through Django's ORM.

## Quick start

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Open `http://127.0.0.1:8000/`.

## Personalize

Set the variables shown in `.env.example` in your shell before starting the server. For example:

```bash
export GITHUB_USERNAME="your-github-username"
export PORTFOLIO_NAME="Your Name"
export PORTFOLIO_EMAIL="you@example.com"
python manage.py runserver
```

You can also edit the skills, certifications, and services in `portfolio/views.py`.

## Tests

```bash
python manage.py test
```

## Production note

Set `DJANGO_DEBUG=False`, provide a secure `DJANGO_SECRET_KEY`, configure `ALLOWED_HOSTS` in `portfolio_site/settings.py`, and serve static assets with a production web server.

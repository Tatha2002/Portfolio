import os
from django.contrib import messages
from django.shortcuts import redirect, render
from .forms import ContactForm


def home(request):
    form = ContactForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        form.save()
        messages.success(request, "Thanks! Your message has been received.")
        return redirect("portfolio:home")

    profile = {
        "name": os.getenv("PORTFOLIO_NAME", "Tathagata Das"),
        "email": os.getenv("PORTFOLIO_EMAIL", "tathagatadas2002@g.com"),
        "linkedin": os.getenv("PORTFOLIO_LINKEDIN", "https://linkedin.com/in/tathagata-das94"),
        "github_username": os.getenv("GITHUB_USERNAME", "Tatha2002"),
        "degree": os.getenv("PORTFOLIO_DEGREE", "Bachelor of Technology in Computer Science And Engineering (Data Science)"),
        "college": os.getenv("PORTFOLIO_COLLEGE", "Future Institute of Engineering and Management, Kolkata"),
        "year": os.getenv("PORTFOLIO_YEAR", "2025"),
        "score": os.getenv("PORTFOLIO_SCORE", "8.64"),
    }
    context = {
        "form": form,
        "profile": profile,
        "skill_groups": [
            ("Frontend", "bi-window", ["HTML5", "JavaScript", "Bootstrap 5"]),
            ("Backend", "bi-server", ["Python", "Django"]),
            ("Database", "bi-database", ["SQLite", "PostgreSQL"]),
            ("Tools & Testing", "bi-tools", ["Git", "GitHub", "VS Code", "Postman"]),
        ],
        "services": [
            ("Backend Development", "bi-braces-asterisk", "Reliable server-side applications and REST APIs using Python, Django."),
            ("Database Development", "bi-database-check", "Well-structured data models and integrations with SQLite, PostgreSQL."),
            ("API Integration", "bi-plug", "Third-party API integrations that transform live data into useful, polished user experiences."),
        ],
        "certifications": [
            ("Python Fundamentals", "Infosys Springboard"),
            ("DBMS", "Infosys Springboard"),
        ],
    }
    return render(request, "portfolio/home.html", context)

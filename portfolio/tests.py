from django.test import TestCase
from django.urls import reverse
from .models import ContactMessage


class PortfolioTests(TestCase):
    def test_home_page(self):
        response = self.client.get(reverse("portfolio:home"))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "My GitHub Projects")
        self.assertContains(response, "Bootstrap")

    def test_contact_form(self):
        response = self.client.post(reverse("portfolio:home"), {
            "name": "Ada", "email": "ada@example.com", "subject": "Hello", "message": "Great portfolio!"
        })
        self.assertRedirects(response, reverse("portfolio:home"))
        self.assertEqual(ContactMessage.objects.count(), 1)

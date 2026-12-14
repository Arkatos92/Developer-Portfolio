from django.core.cache import cache
from rest_framework.test import APITestCase
from .models import ContactMessage, Project


class PortfolioTests(APITestCase):
    def setUp(self):
        cache.clear()

    def test_home(self):
        self.assertEqual(self.client.get('/').status_code, 200)

    def test_projects(self):
        Project.objects.create(title='Demo', tag='Python', description='Demo', tech_stack='Python')
        response = self.client.get('/api/projects/')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data[0]['title'], 'Demo')

    def test_contact_valid(self):
        response = self.client.post('/api/contact/', {'name': 'Demo', 'email': 'demo@example.com', 'message': 'Hello'}, format='json')
        self.assertEqual(response.status_code, 201)
        self.assertEqual(ContactMessage.objects.count(), 1)

    def test_contact_invalid(self):
        response = self.client.post('/api/contact/', {'name': 'Demo', 'email': 'invalid', 'message': 'Hello'}, format='json')
        self.assertEqual(response.status_code, 400)
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_contact_not_publicly_readable(self):
        self.assertEqual(self.client.get('/api/contact/').status_code, 405)

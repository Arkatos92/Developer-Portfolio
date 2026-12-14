from django.db import models

class Skill(models.Model):
    title = models.CharField(max_length=100)       # z. B. "Grundlagen"
    icon = models.CharField(max_length=10)         # z. B. "💻"
    description = models.TextField()               # z. B. "HTML5, CSS3, JS..."

    def __str__(self):
        return self.title

class Project(models.Model):
    title = models.CharField(max_length=150)
    tag = models.CharField(max_length=50)          # z. B. "Web Development"
    description = models.TextField()
    image_url = models.CharField(max_length=500, blank=True, null=True)
    tech_stack = models.CharField(max_length=200)  # Kommagetrennt oder Text

    def __str__(self):
        return self.title

class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Nachricht von {self.name} ({self.email})"
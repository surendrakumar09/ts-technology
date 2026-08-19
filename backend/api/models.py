from django.db import models

class Inquiry(models.Model):
    STATUS_CHOICES = (
        ('new', '🔴 New'),
        ('contacted', '🟡 Contacted'),
        ('enrolled', '🟢 Enrolled'),
        ('closed', '⚪ Closed'),
    )

    lead_id = models.CharField(max_length=20, unique=True)
    name = models.CharField(max_length=150)
    phone = models.CharField(max_length=30)
    email = models.CharField(max_length=150, blank=True, default='N/A')
    course = models.CharField(max_length=150, default='Python Full Stack Development')
    inquiry_type = models.CharField(max_length=100, default='Demo Request')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='new')
    notes = models.TextField(blank=True, default='')
    date_str = models.CharField(max_length=50, blank=True, default='')
    time_str = models.CharField(max_length=50, blank=True, default='')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.lead_id} - {self.name} ({self.course})"


class Placement(models.Model):
    name = models.CharField(max_length=150)
    company = models.CharField(max_length=150)
    role = models.CharField(max_length=150)
    package_lpa = models.CharField(max_length=50)
    batch = models.CharField(max_length=50, default='2026 Batch')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} - {self.company} ({self.package_lpa})"


class AnnouncementTicker(models.Model):
    text = models.TextField()
    is_active = models.BooleanField(default=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Ticker ({self.updated_at.strftime('%Y-%m-%d %H:%M')})"

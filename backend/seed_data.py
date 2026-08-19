import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'ts_backend.settings')
django.setup()

from django.contrib.auth.models import User
from api.models import Inquiry, Placement, AnnouncementTicker

def seed():
    # 1. Create Superuser if not exists
    if not User.objects.filter(username='admin').exists():
        User.objects.create_superuser('admin', 'admin@tssoftwaresolutions.in', 'tsadmin2026')
        print("[SUCCESS] Superuser 'admin' with password 'tsadmin2026' created.")
    else:
        print("[INFO] Superuser 'admin' already exists.")

    # 2. Seed Initial Inquiries
    if Inquiry.objects.count() == 0:
        sample_inquiries = [
            { 'lead_id': 'LEAD-9041', 'name': 'Rajesh K. Varma', 'phone': '98480 22334', 'email': 'rajesh.varma@gmail.com', 'course': 'Python Full Stack Development', 'inquiry_type': 'Free Demo Booking', 'status': 'new', 'date_str': 'Aug 18, 2026', 'time_str': '02:45 PM', 'notes': 'Interested in morning batch for Python & Django.' },
            { 'lead_id': 'LEAD-8832', 'name': 'Anusha S. Reddy', 'phone': '94401 12233', 'email': 'anusha.reddy@yahoo.com', 'course': 'Java Full Stack Development', 'inquiry_type': 'Contact Inquiry', 'status': 'contacted', 'date_str': 'Aug 17, 2026', 'time_str': '11:15 AM', 'notes': 'Spoke with counselor. Planning classroom join next Monday.' },
            { 'lead_id': 'LEAD-7621', 'name': 'Vikas M. Naidu', 'phone': '99887 76655', 'email': 'vikas.m@hotmail.com', 'course': 'Software Testing (Manual & Automation)', 'inquiry_type': 'Free Demo Booking', 'status': 'enrolled', 'date_str': 'Aug 16, 2026', 'time_str': '04:20 PM', 'notes': 'Enrolled in weekend batch. Fee paid.' },
            { 'lead_id': 'LEAD-6510', 'name': 'Sai Kumar B.', 'phone': '81002 24466', 'email': 'saikumar.b@gmail.com', 'course': 'Data Science & AI', 'inquiry_type': 'Contact Inquiry', 'status': 'new', 'date_str': 'Aug 15, 2026', 'time_str': '10:05 AM', 'notes': 'Non-IT graduate looking for career transition.' },
            { 'lead_id': 'LEAD-5409', 'name': 'Deepthi P.', 'phone': '91234 56789', 'email': 'deepthi.p@gmail.com', 'course': 'Cloud Computing & AWS DevOps', 'inquiry_type': 'Free Demo Booking', 'status': 'contacted', 'date_str': 'Aug 14, 2026', 'time_str': '05:50 PM', 'notes': 'Attended demo. Requested syllabus PDF.' }
        ]
        for item in sample_inquiries:
            Inquiry.objects.create(**item)
        print("[SUCCESS] Sample Inquiries seeded into database.")

    # 3. Seed Initial Placements
    if Placement.objects.count() == 0:
        sample_placements = [
            { 'name': 'K. Sreekanth', 'company': 'TCS (Tata Consultancy Services)', 'role': 'Python Developer', 'package_lpa': '6.5 LPA', 'batch': '2026 Batch' },
            { 'name': 'M. Lakshmi', 'company': 'Infosys', 'role': 'Java Software Engineer', 'package_lpa': '5.8 LPA', 'batch': '2026 Batch' },
            { 'name': 'P. Tarun Kumar', 'company': 'Wipro Technologies', 'role': 'QA Automation Engineer', 'package_lpa': '5.2 LPA', 'batch': '2025 Batch' },
            { 'name': 'G. Haritha', 'company': 'Capgemini', 'role': 'DevOps Specialist', 'package_lpa': '7.2 LPA', 'batch': '2025 Batch' }
        ]
        for p in sample_placements:
            Placement.objects.create(**p)
        print("[SUCCESS] Sample Placements seeded into database.")

    # 4. Seed Announcement Ticker
    if AnnouncementTicker.objects.count() == 0:
        AnnouncementTicker.objects.create(
            text='🚀 New Batches Starting This Week at Ramnagar, Ananthapur! Python Full Stack | Java | Software Testing | Data Science. Call +91 80080 66034 to Book Your Seat.',
            is_active=True
        )
        print("[SUCCESS] Announcement Ticker seeded into database.")

if __name__ == '__main__':
    seed()

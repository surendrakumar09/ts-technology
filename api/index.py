import os
import sys

# Add backend directory to Python path
sys.path.append(os.path.join(os.path.dirname(__file__), '..', 'backend'))

from ts_backend.wsgi import application

# Vercel WSGI Handler
app = application

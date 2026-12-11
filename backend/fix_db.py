import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.db import connection

with connection.cursor() as cursor:
    try:
        cursor.execute("ALTER TABLE hospital_user ALTER COLUMN profile_picture TYPE varchar(500);")
        print("✅ Database column changed to varchar.")
    except Exception as e:
        print(f"⚠️ Column already changed or error: {e}")
#!/usr/bin/env bash
set -o errexit

pip install -r requirements.txt
python manage.py collectstatic --no-input
python manage.py migrate

python manage.py shell << EOF
from hospital.models import User
if not User.objects.filter(username='bro_admin').exists():
    User.objects.create_superuser('bro_admin', 'bro@admin.com', 'Password123!', role='admin')
    print("✅ Superuser created!")
else:
    print("Superuser already exists.")
EOF
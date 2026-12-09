import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.contrib.auth import get_user_model
User = get_user_model()

# 👇 THIS is where you add them — all three come from env vars
username = os.environ.get('DJANGO_SUPERUSER_USERNAME', 'admin')
email    = os.environ.get('DJANGO_SUPERUSER_EMAIL', 'admin@example.com')
new_password = os.environ.get('DJANGO_SUPERUSER_PASSWORD')

if not new_password:
    raise RuntimeError("DJANGO_SUPERUSER_PASSWORD is not set.")

try:
    user = User.objects.get(username=username)
    user.set_password(new_password)
    user.email = email           
    user.is_superuser = True
    user.is_staff = True
    user.save()
    print(f"✅ Password for {username} was successfully reset.")
except User.DoesNotExist:
    User.objects.create_superuser(
        username=username,
        email=email,
        password=new_password,
    )
    print(f"✅ Superuser {username} created.")
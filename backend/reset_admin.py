import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.contrib.auth import get_user_model
User = get_user_model()

# Get the username from the environment or default to 'admin'
username = os.environ.get('DJANGO_SUPERUSER_USERNAME', 'admin')

# Generate a new password
new_password = "MyNewPassword123!" 

try:
    user = User.objects.get(username=username)
    user.set_password(new_password)
    user.is_superuser = True
    user.is_staff = True
    user.save()
    print(f"✅ Password for {username} was successfully reset to {new_password}")
except User.DoesNotExist:
    # If the user doesn't exist, create it
    User.objects.create_superuser(username=username, email='admin@example.com', password=new_password)
    print(f"✅ Superuser {username} created with password {new_password}")
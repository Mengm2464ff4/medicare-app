from django.contrib import admin
from .models import User, Patient, Doctor, Appointment, Prescription, Medicine, Invoice

# Fix the ugly admin header and theme toggle
admin.site.site_header = "Hospital Management System"
admin.site.site_title = "Hospital Admin"
admin.site.index_title = "Welcome to Hospital Dashboard"

@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ('username', 'email', 'role', 'is_staff')

@admin.register(Invoice)
class InvoiceAdmin(admin.ModelAdmin):
    list_display = ('id', 'patient', 'total_amount', 'is_paid', 'created_at')
    list_filter = ('is_paid',)
    search_fields = ('patient__user__username',)

# Register the rest normally
admin.site.register(Patient)
admin.site.register(Doctor)
admin.site.register(Appointment)
admin.site.register(Prescription)
admin.site.register(Medicine)
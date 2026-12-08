from celery import shared_task
from django.core.mail import send_mail
from django.conf import settings

@shared_task
def send_appointment_confirmation(email, patient_name, doctor_name, date):
    subject = 'ការបញ្ជាក់ការកក់ម៉ោង'
    message = f"សួស្តី {patient_name},\n\nការកក់ម៉ោងរបស់អ្នកជាមួយ Dr. {doctor_name} នៅថ្ងៃទី {date} ត្រូវបានបញ្ជាក់ដោយជោគជ័យ។\n\nសូមអរគុណ!"
    send_mail(subject, message, settings.DEFAULT_FROM_EMAIL, [email], fail_silently=False)
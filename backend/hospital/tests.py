from django.test import TestCase
from django.urls import reverse
from rest_framework.test import APIClient
from .models import User, Patient, Doctor, Appointment

class HospitalAPITest(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.admin_user = User.objects.create_superuser(username='admin', password='admin123', role='admin')
        self.doctor_user = User.objects.create_user(username='doctor', password='doc123', role='doctor')
        self.patient_user = User.objects.create_user(username='patient', password='pat123', role='patient')
        
        self.doctor = Doctor.objects.create(user=self.doctor_user, specialization='General', license_number='DOC123')
        self.patient = Patient.objects.create(user=self.patient_user, date_of_birth='1990-01-01', address='PP', blood_type='O+')

    def test_patient_list_requires_auth(self):
        response = self.client.get('/api/patients/')
        self.assertEqual(response.status_code, 401)

    def test_admin_can_view_all_patients(self):
        self.client.force_authenticate(user=self.admin_user)
        response = self.client.get('/api/patients/')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.data), 1)

    def test_appointment_booking(self):
        self.client.force_authenticate(user=self.patient_user)
        response = self.client.post('/api/appointments/', {
            'patient': self.patient.id,
            'doctor': self.doctor.id,
            'appointment_date': '2026-12-01T10:00:00Z',
            'reason': 'Checkup'
        })
        self.assertEqual(response.status_code, 201)
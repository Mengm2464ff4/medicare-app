from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.decorators import api_view, permission_classes
from django.core.mail import send_mail
from django.conf import settings
from django.utils.http import urlsafe_base64_encode, urlsafe_base64_decode
from django.utils.encoding import force_bytes
from django.contrib.auth.tokens import default_token_generator
from django.http import HttpResponse
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter
from .models import Patient, Doctor, Appointment, Prescription, Medicine, Invoice
from .serializers import *
from .permissions import IsAdminOrReadOnly
from .tasks import send_appointment_confirmation


class PatientViewSet(viewsets.ModelViewSet):
    queryset = Patient.objects.all()
    serializer_class = PatientSerializer
    permission_classes = [IsAuthenticated]
    def get_queryset(self):
        user = self.request.user
        if user.is_staff or user.role == 'admin': return Patient.objects.all()
        elif user.role == 'doctor': return Patient.objects.filter(appointments__doctor__user=user).distinct()
        elif user.role == 'patient': return Patient.objects.filter(user=user)
        return Patient.objects.none()

class DoctorViewSet(viewsets.ModelViewSet):
    queryset = Doctor.objects.all()
    serializer_class = DoctorSerializer
    def get_permissions(self):
        print(f"🟢 DoctorViewSet.get_permissions called - method: {self.request.method}")
        if self.request.method == 'GET':
            return [AllowAny()]
        return [IsAdminOrReadOnly()]

class MedicineViewSet(viewsets.ModelViewSet):
    queryset = Medicine.objects.all()
    serializer_class = MedicineSerializer
    permission_classes = [IsAdminOrReadOnly]

class AppointmentViewSet(viewsets.ModelViewSet):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.is_staff or user.role == 'admin': return Appointment.objects.all()
        elif user.role == 'doctor': return Appointment.objects.filter(doctor__user=user)
        elif user.role == 'patient': return Appointment.objects.filter(patient__user=user)
        return Appointment.objects.none()

    def create(self, request, *args, **kwargs):
        doctor_id = request.data.get('doctor_id')
        appointment_date = request.data.get('appointment_date')
        
        if Appointment.objects.filter(doctor_id=doctor_id, appointment_date=appointment_date).exists():
            return Response({"error": "Doctor is busy at this time!"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            patient = Patient.objects.get(user=request.user)
        except Patient.DoesNotExist:
            return Response({"error": "Only patients can book appointments."}, status=status.HTTP_400_BAD_REQUEST)

        appointment = Appointment.objects.create(
            patient=patient,
            doctor_id=doctor_id,
            appointment_date=appointment_date,
            reason=request.data.get('reason'),
            status='Pending'
        )
        
        serializer = self.get_serializer(appointment)
        
        send_appointment_confirmation.delay(
            email=patient.user.email,
            patient_name=patient.user.first_name,
            doctor_name=appointment.doctor.user.first_name,
            date=appointment.appointment_date
        )
        
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class PrescriptionViewSet(viewsets.ModelViewSet):
    queryset = Prescription.objects.all()
    serializer_class = PrescriptionSerializer
    permission_classes = [IsAuthenticated]
    def get_queryset(self):
        user = self.request.user
        if user.is_staff or user.role == 'admin': return Prescription.objects.all()
        elif user.role == 'doctor': return Prescription.objects.filter(appointment__doctor__user=user)
        elif user.role == 'patient': return Prescription.objects.filter(appointment__patient__user=user)
        return Prescription.objects.none()

class InvoiceViewSet(viewsets.ModelViewSet):
    queryset = Invoice.objects.all()
    serializer_class = InvoiceSerializer
    permission_classes = [IsAuthenticated]
    def get_queryset(self):
        user = self.request.user
        if user.is_staff or user.role == 'admin':
            return Invoice.objects.all()
        elif user.role == 'patient':
            return Invoice.objects.filter(patient__user=user)
        elif user.role == 'doctor':
            return Invoice.objects.filter(appointment__doctor__user=user)
        return Invoice.objects.none()

class PrescriptionPDFView(viewsets.ViewSet):
    permission_classes = [IsAuthenticated]
    def retrieve(self, request, pk=None):
        try:
            prescription = Prescription.objects.get(pk=pk)
            user = request.user
            if not (user.is_staff or user.role == 'admin'):
                if user.role == 'patient' and prescription.appointment.patient.user != user:
                    return Response({"error": "Not allowed"}, status=403)
                if user.role == 'doctor' and prescription.appointment.doctor.user != user:
                    return Response({"error": "Not allowed"}, status=403)
            response = HttpResponse(content_type='application/pdf')
            response['Content-Disposition'] = f'attachment; filename="prescription_{pk}.pdf"'
            
            p = canvas.Canvas(response, pagesize=letter)
            p.drawString(100, 750, f"Prescription ID: {prescription.id}")
            p.drawString(100, 730, f"Patient: {prescription.appointment.patient.user.first_name} {prescription.appointment.patient.user.last_name}")
            p.drawString(100, 710, f"Doctor: Dr. {prescription.appointment.doctor.user.first_name}")
            p.drawString(100, 690, f"Date: {prescription.issued_date}")
           
            p.drawString(100, 670, "Diagnosis:")
            p.drawString(120, 650, f"{prescription.diagnosis or 'General Checkup'}")
            
            p.drawString(100, 620, "Medicines:")
            
            # ✅ FIX: Just draw the string directly
            textobject = p.beginText(120, 600)
            textobject.setFont("Helvetica", 12)
            
            # Split the string by new lines so it looks nice on the PDF
            lines = prescription.medicines.split('\n')
            for line in lines:
                textobject.textLine(line)
                
            p.drawText(textobject)
            
            p.drawString(100, 550, f"Instructions: {prescription.instructions or 'None'}")
            p.showPage()
            p.save()
            return response
        except Prescription.DoesNotExist:
            return Response({"error": "Prescription not found"}, status=404)


@api_view(['GET'])
def get_current_user(request):
    user = request.user
    return Response({
        "id": user.id,
        "username": user.username,
        "role": user.role,
        "first_name": user.first_name,
        "last_name": user.last_name
    })


@api_view(['POST'])
@permission_classes([AllowAny])
def register_user(request):
    username = request.data.get('username')
    email = request.data.get('email')
    password = request.data.get('password')
    role = request.data.get('role', 'patient')

    if not username or not password or not email:
        return Response({"error": "Username, email, and password required"}, status=400)

    # 🧹 Clean up inactive users so you can re-register (since Shell is locked)
    User.objects.filter(username=username, is_active=False).delete()

    if User.objects.filter(username=username).exists():
        return Response({"error": "Username already exists"}, status=400)
        
    if User.objects.filter(email=email).exists():
        return Response({"error": "Email already registered"}, status=400)

    user = User.objects.create_user(
        username=username, 
        email=email, 
        password=password, 
        role=role,
        is_active=True # Make sure this is True
    )
    
    if role == 'patient':
        Patient.objects.create(
            user=user,
            date_of_birth='2000-01-01',
            address='Update your address'
        )

    # Try to send email, but DO NOT let it crash the registration
    try:
        uid = urlsafe_base64_encode(force_bytes(user.pk))
        token = default_token_generator.make_token(user)
        # Change to your live URL
        verification_link = f"https://medicare-app-zzys.onrender.com/verify-email?uid={uid}&token={token}"

        subject = "Verify your MediCare Account"
        message = f"Hello {username},\n\nPlease click the link below to verify your email:\n{verification_link}\n\nThank you!"
        
        send_mail(
            subject,
            message,
            settings.DEFAULT_FROM_EMAIL,
            [email],
            fail_silently=True,
        )
    except Exception as e:
        print(f"Email failed but user created: {e}")

    return Response({"message": "Registration successful."}, status=201)

@api_view(['POST'])
@permission_classes([AllowAny])
def verify_email(request):
    uid = request.data.get('uid')
    token = request.data.get('token')

    try:
        user_id = urlsafe_base64_decode(uid).decode()
        user = User.objects.get(pk=user_id)
    except (TypeError, ValueError, OverflowError, User.DoesNotExist):
        return Response({"error": "Invalid link"}, status=400)

    if default_token_generator.check_token(user, token):
        user.is_active = True
        user.save()
        return Response({"message": "Email verified successfully! You can now log in."}, status=200)
    else:
        return Response({"error": "Invalid or expired token"}, status=400)


@api_view(['POST'])
@permission_classes([AllowAny])
def request_password_reset(request):
    email = request.data.get('email')
    if not email:
        return Response({"error": "Email is required"}, status=400)

    # 👈 FIX: Use filter().first() to avoid MultipleObjectsReturned error
    user = User.objects.filter(email=email).first()
    
    if not user:
        return Response({"message": "If that email exists, a reset link has been sent."}, status=200)

    uid = urlsafe_base64_encode(force_bytes(user.pk))
    token = default_token_generator.make_token(user)
    reset_link = f"http://localhost:3000/reset-password?uid={uid}&token={token}"

    subject = "Reset Your MediCare Password"
    message = f"Hello {user.username},\n\nClick the link below to reset your password:\n{reset_link}\n\nIf you didn't request this, ignore this email."

    send_mail(subject, message, settings.DEFAULT_FROM_EMAIL, [email], fail_silently=False)

    return Response({"message": "If that email exists, a reset link has been sent."}, status=200)


@api_view(['POST'])
@permission_classes([AllowAny])
def reset_password(request):
    uid = request.data.get('uid')
    token = request.data.get('token')
    new_password = request.data.get('password')

    if not new_password:
        return Response({"error": "Password is required"}, status=400)

    try:
        user_id = urlsafe_base64_decode(uid).decode()
        user = User.objects.get(pk=user_id)
    except (TypeError, ValueError, OverflowError, User.DoesNotExist):
        return Response({"error": "Invalid link"}, status=400)

    if default_token_generator.check_token(user, token):
        user.set_password(new_password)
        user.save()
        return Response({"message": "Password reset successfully"}, status=200)
    else:
        return Response({"error": "Invalid or expired token"}, status=400)
    
    
@api_view(['GET', 'PATCH'])
@permission_classes([IsAuthenticated])
def doctor_profile(request):
    if request.user.role != 'doctor':
        return Response({"error": "Only doctors can access this"}, status=403)
    
    doctor = request.user.doctor_profile
    
    if request.method == 'GET':
        return Response({
            "specialization": doctor.specialization,
            "license_number": doctor.license_number,
            "first_name": request.user.first_name,
            "last_name": request.user.last_name
        })
    
    elif request.method == 'PATCH':
        # Update User info
        request.user.first_name = request.data.get('first_name', request.user.first_name)
        request.user.last_name = request.data.get('last_name', request.user.last_name)
        request.user.save()
        
        # Update Doctor info
        doctor.specialization = request.data.get('specialization', doctor.specialization)
        doctor.license_number = request.data.get('license_number', doctor.license_number)
        doctor.save()
        
        return Response({"message": "Profile updated successfully"})
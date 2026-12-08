from rest_framework import serializers
from .models import User, Patient, Doctor, Appointment, Prescription, Medicine, Invoice

class UserSerializer(serializers.ModelSerializer):
    profile_picture = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'role', 'first_name', 'last_name', 'phone_number', 'profile_picture')

    def get_profile_picture(self, obj):
        if obj.profile_picture:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.profile_picture.url)
            return obj.profile_picture.url
        return None

class PatientSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    class Meta:
        model = Patient
        fields = '__all__'

class DoctorSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    class Meta:
        model = Doctor
        fields = '__all__'

class MedicineSerializer(serializers.ModelSerializer):
    class Meta:
        model = Medicine
        fields = '__all__'

class AppointmentSerializer(serializers.ModelSerializer):
    patient = PatientSerializer(read_only=True) 
    doctor = DoctorSerializer(read_only=True)
    
    patient_id = serializers.PrimaryKeyRelatedField(
        queryset=Patient.objects.all(), source='patient', write_only=True, required=False
    )
    doctor_id = serializers.PrimaryKeyRelatedField(
        queryset=Doctor.objects.all(), source='doctor', write_only=True
    )

    class Meta:
        model = Appointment
        fields = '__all__'

class PrescriptionSerializer(serializers.ModelSerializer):
    appointment_id = serializers.PrimaryKeyRelatedField(
        queryset=Appointment.objects.all(), source='appointment', write_only=True
    )
    
    class Meta:
        model = Prescription
        fields = ('id', 'appointment_id', 'diagnosis', 'medicines', 'instructions', 'issued_date')
        read_only_fields = ('id', 'issued_date')
        extra_kwargs = {
            'instructions': {'required': False, 'allow_blank': True}
        }

# class InvoiceSerializer(serializers.ModelSerializer):
#     patient = PatientSerializer(read_only=True)
#     class Meta:
#         model = Invoice
#         fields = '__all__'
#         read_only_fields = ('is_paid', 'created_at')


class InvoiceSerializer(serializers.ModelSerializer):
    patient = PatientSerializer(read_only=True)
    class Meta:
        model = Invoice
        fields = '__all__'
        read_only_fields = ('created_at',) # ✅ Removed 'is_paid' so it can be updated

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = User
        fields = ('username', 'email', 'password')

    def create(self, validated_data):
        # Create the user with a hashed password
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email', ''),
            password=validated_data['password']
        )
        
        # Force the user to be active and give them the default 'patient' role
        user.is_active = True
        user.role = 'patient'
        user.save()
        
        # Create the Patient profile automatically
        Patient.objects.create(
            user=user, 
            date_of_birth="2000-01-01", 
            address="Not provided"
        )
        
        return user
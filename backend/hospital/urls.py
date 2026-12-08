from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView
from .token_serializers import CustomTokenObtainPairView
from .views import *
from .payment_views import CreatePaymentIntentView, stripe_webhook
from .views import get_current_user, register_user, verify_email, request_password_reset, reset_password, doctor_profile

router = DefaultRouter()
router.register(r'patients', PatientViewSet)
router.register(r'doctors', DoctorViewSet)
router.register(r'appointments', AppointmentViewSet, basename='appointment')
router.register(r'medicines', MedicineViewSet)
router.register(r'prescriptions', PrescriptionViewSet)
router.register(r'invoices', InvoiceViewSet)

urlpatterns = [
    # Authentication & Tokens
    path('token/', CustomTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    
    # Users & Auth Flows
    path('users/me/', get_current_user, name='current-user'),
    path('users/register/', register_user, name='register'),
    path('users/verify/', verify_email, name='verify-email'),
    path('users/forgot-password/', request_password_reset, name='forgot-password'),
    path('users/reset-password/', reset_password, name='reset-password'),

    # 👈 MOVE THIS LINE UP HERE!
    path('doctors/profile/', doctor_profile, name='doctor-profile'),
    
    # Prescriptions & PDF
    path('prescriptions/<int:pk>/pdf/', PrescriptionPDFView.as_view({'get': 'retrieve'}), name='prescription-pdf'),
    
    # Payments & Stripe
    path('stripe/webhook/', stripe_webhook, name='stripe-webhook'),
    path('payments/<int:invoice_id>/create-intent/', CreatePaymentIntentView.as_view(), name='create-payment-intent'),
    
    # Router URLs (Must be last)
    path('', include(router.urls)),
]
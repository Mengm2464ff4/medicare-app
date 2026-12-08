# backend/hospital/payment_views.py
import stripe
from django.conf import settings
from django.http import HttpResponse
from django.views.decorators.csrf import csrf_exempt
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Invoice

stripe.api_key = settings.STRIPE_SECRET_KEY

class CreatePaymentIntentView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, invoice_id):
        try:
            invoice = Invoice.objects.get(id=invoice_id)
            if invoice.is_paid:
                return Response({"error": "វិក័យប័ត្រនេះត្រូវបានបង់រួចហើយ"}, status=400)

            intent = stripe.PaymentIntent.create(
                amount=int(invoice.total_amount * 100),  # ប្តូរទៅ Cents
                currency='usd',
                metadata={'invoice_id': invoice.id}
            )
            return Response({'clientSecret': intent.client_secret})
        except Invoice.DoesNotExist:
            return Response({"error": "រកមិនឃើញវិក័យប័ត្រ"}, status=404)


@csrf_exempt
def stripe_webhook(request):
    payload = request.body
    sig_header = request.META.get('HTTP_STRIPE_SIGNATURE')

    try:
        event = stripe.Webhook.construct_event(
            payload, sig_header, settings.STRIPE_WEBHOOK_SECRET
        )
    except (ValueError, stripe.error.SignatureVerificationError):
        return HttpResponse(status=400)

    # 👇 TEMPORARY TEST: Force Invoice 1 to be paid
    if event['type'] == 'payment_intent.succeeded':
        try:
            invoice = Invoice.objects.get(id=1)
            invoice.is_paid = True
            invoice.save()
            print("✅ WEBHOOK SUCCESS: Invoice 1 is now PAID")
        except Invoice.DoesNotExist:
            print("❌ Invoice 1 not found")

    return HttpResponse(status=200)
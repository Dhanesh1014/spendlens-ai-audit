from rest_framework.decorators import api_view
from rest_framework.response import Response

from .engine import run_audit
from .models import AuditReport
import os
from .ai_summary import generate_audit_summary
from django.core.mail import send_mail



@api_view(["POST"])
def run_audit_view(request):

    audit_data = request.data

    results = run_audit(audit_data)

    summary = generate_audit_summary(
    audit_data,
    results
)

    report = AuditReport.objects.create(
        audit_data=audit_data,
        results={
    **results,
    "summary": summary
},
    )

    return Response({
        "report_id": str(report.report_id),
        "results": results,
    })


@api_view(["GET"])
def get_report_view(request, report_id):

    report = AuditReport.objects.get(
        report_id=report_id
    )

    return Response({
        "audit_data": report.audit_data,
        "results": report.results,
    })

@api_view(["POST"])
def email_report_view(request):

    email = request.data.get("email")

    summary = request.data.get("summary")

    total_savings = request.data.get(
        "total_savings"
    )

    send_mail(

        subject="Your AI Spend Audit",

        message=f"""
Your audit is complete.

Monthly Savings:
${total_savings}

Summary:
{summary}
""",

        from_email=os.getenv(
            "EMAIL_HOST_USER"
        ),

        recipient_list=[email],

        fail_silently=False,
    )

    return Response({
        "message": "Email sent successfully."
    })
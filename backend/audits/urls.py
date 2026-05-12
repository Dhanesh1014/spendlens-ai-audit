from django.urls import path

from .views import (
    run_audit_view,
    get_report_view,
    email_report_view,
)

urlpatterns = [

    path(
        "run/",
        run_audit_view
    ),

    path(
        "report/<uuid:report_id>/",
        get_report_view
    ),

    path(
    "email-report/",
    email_report_view
),
]
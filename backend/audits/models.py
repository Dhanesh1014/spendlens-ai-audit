import uuid

from django.db import models


class AuditReport(models.Model):

    report_id = models.UUIDField(
        default=uuid.uuid4,
        editable=False,
        unique=True,
    )

    audit_data = models.JSONField()

    results = models.JSONField()

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return str(self.report_id)
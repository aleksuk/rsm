from celery import shared_task


@shared_task  # type: ignore[misc]
def debug_task() -> str:
    return "Celery is working!"

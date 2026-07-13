from celery import shared_task


@shared_task  # type: ignore[untyped-decorator]
def debug_task() -> str:
    return "Celery is working!"

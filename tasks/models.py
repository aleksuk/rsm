from datetime import datetime
from typing import TYPE_CHECKING

from django.db import models


# Create your models here.
class TaskList(models.Model):
    if TYPE_CHECKING:
        # The type checker sees these as simple types
        title: str
        date_added: datetime
    else:
        # Django sees the actual fields at runtime
        title = models.CharField(max_length=256)
        date_added = models.DateTimeField(auto_now_add=True)
    # title = models.CharField(max_length=256)
    #  date_added = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return self.title


class Task(models.Model):

    # if TYPE_CHECKING:
    #     # The type checker sees these as simple types
    #     title: str
    #     description: str
    #     is_done: bool
    #     task_list: TaskList
    #     date_added: datetime
    # else:
    #     # Django sees the actual fields at runtime
    #     title = models.CharField(max_length=200)
    #     description = models.TextField()
    #     date_added = models.DateTimeField(auto_now_add=True)
    #     is_done = models.BooleanField()
    #     task_list = models.ForeignKey(TaskList, on_delete=models.CASCADE)
    title = models.CharField(max_length=256)
    description = models.TextField()
    date_added = models.DateTimeField(auto_now_add=True)
    is_done = models.BooleanField()
    task_list = models.ForeignKey(TaskList, on_delete=models.CASCADE)


# task = Task.objects.first()  # type: ignore
# if task:
#     value = task.title

from typing import Any

from rest_framework import serializers

from .models import TaskList


class TaskListSerializer(serializers.Serializer[TaskList]):
    title = serializers.CharField(max_length=256)
    id = serializers.IntegerField(read_only=True)
    date_added = serializers.DateTimeField(read_only=True)

    def create(self, validated_data: dict[str, Any]) -> TaskList:
        variable = self.title
        return TaskList.objects.create(**validated_data)

    def update(self, instance: TaskList, validated_data: dict[str, Any]) -> TaskList:
        instance.title = validated_data.get("title", instance.title)
        instance.save()
        return instance


class TaskListModelSerializer(serializers.ModelSerializer[TaskList]):
    class Meta:
        model = TaskList
        fields = ("id", "title", "date_added")

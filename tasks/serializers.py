from typing import TYPE_CHECKING, Any

from rest_framework import serializers

from .models import TaskList

# This trick avoids the "Meta overrides symbol" error in Pylance
if TYPE_CHECKING:
    BaseTaskListSerializer = serializers.ModelSerializer[TaskList]
else:
    BaseTaskListSerializer = serializers.ModelSerializer


# class TaskListSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = TaskList
#         fields = ['id', 'title', 'date_added']


class TaskListSerializer(serializers.Serializer):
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


class TaskListModelSerializer(BaseTaskListSerializer):
    class Meta:
        model = TaskList
        fields = ("id", "title", "date_added")

    # class Meta:
    #     model = TaskList
    #     fields = ["id", "title", "date_added"]

from typing import Any, Union

from django.db.models import QuerySet

from rest_framework import generics, mixins, status, viewsets
from rest_framework.decorators import action
from rest_framework.request import Request
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import TaskList
from .serializers import TaskListModelSerializer, TaskListSerializer


class TaskListApiView(APIView):
    def get(self, request: Request, *args: Any, **kwargs: Any) -> Response:
        pk = kwargs.get("pk") or request.query_params.get("id", "")
        if pk:
            task_list = self.get_item(request, pk)
            if isinstance(task_list, Response):
                return task_list
            return Response({"task_list_item": TaskListSerializer(task_list).data})

        query = TaskList.objects.all()
        return Response({"task_lists": TaskListSerializer(query, many=True).data})  # type: ignore[arg-type]

    def post(self, request: Request) -> Response:
        serializer = TaskListSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({"data": serializer.data})

    def put(self, request: Request, *args: Any, **kwargs: Any) -> Response:
        pk = kwargs.get("pk") or ""
        task_list = self.get_item(request, pk)
        if isinstance(task_list, Response):
            return task_list

        serializer = TaskListSerializer(data=request.data, instance=task_list)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({"data": serializer.data})

    def delete(self, request: Request, *args: Any, **kwargs: Any) -> Response:
        pk = kwargs.get("pk") or ""

        task_list = self.get_item(request, pk)
        if isinstance(task_list, Response):
            return task_list

        deleted_item_data = TaskListSerializer(instance=task_list).data
        task_list.delete()
        return Response({"data": deleted_item_data})

    @staticmethod
    def get_item(request: Request, pk: int | str) -> Union[TaskList, Response]:
        try:
            task_list = TaskList.objects.get(pk=pk)
            return task_list
        except TaskList.DoesNotExist:
            return Response(
                {"error": "Item not found"}, status=status.HTTP_404_NOT_FOUND
            )


class TaskListCreateAPIView(generics.ListCreateAPIView):  # type: ignore[type-arg]
    queryset = TaskList.objects.all()
    serializer_class = TaskListModelSerializer


class TaskListUpdateAPIView(generics.UpdateAPIView):  # type: ignore[type-arg]
    queryset = TaskList.objects.all()
    serializer_class = TaskListModelSerializer


class TaskListDetailAPIView(generics.RetrieveUpdateDestroyAPIView):  # type: ignore[type-arg]
    queryset = TaskList.objects.all()
    serializer_class = TaskListModelSerializer


class TaskListViewSet(viewsets.ModelViewSet):  # type: ignore[type-arg]
    queryset = TaskList.objects.all()
    serializer_class = TaskListModelSerializer


class TaskListConstructViewSet(
    mixins.CreateModelMixin,
    mixins.RetrieveModelMixin,
    mixins.UpdateModelMixin,
    mixins.DestroyModelMixin,
    mixins.ListModelMixin,
    viewsets.GenericViewSet,  # type: ignore[type-arg]
):
    # queryset = TaskList.objects.all()
    serializer_class = TaskListModelSerializer

    def get_queryset(self) -> QuerySet[TaskList]:
        return TaskList.objects.all()

    @action(methods=["get"], detail=False, url_path="hallo")
    def names(self, request: Request) -> Response:
        task_lists = TaskList.objects.all()
        return Response({"task_lists": [t.title for t in task_lists]})


# class TaskListViewSet(viewsets.ModelViewSet):
#     def list(self, request):
#         queryset = TaskList.objects.all()
#         serializer = TaskListSerializer(queryset, many=True)
#         return Response(serializer.data)

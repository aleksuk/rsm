from django.urls import include, path

from rest_framework.routers import DefaultRouter

from . import views

router = DefaultRouter()
router.register("router/model", views.TaskListViewSet)
router.register(
    "router/constructor",
    views.TaskListConstructViewSet,
    basename="tasklist-constructor",
)

app_name = "tasks"

urlpatterns = [
    path(
        "tasks-list/api-view/",
        views.TaskListApiView.as_view(),
        name="task_list_api_view",
    ),
    path(
        "tasks-list/api-view/<int:pk>/",
        views.TaskListApiView.as_view(),
        name="task_list_api_view_item",
    ),
    path(
        "tasks-list/generics/list-create/",
        views.TaskListCreateAPIView.as_view(),
        name="task_list_create_api_view",
    ),
    path(
        "tasks-list/generics/list-item-update/<int:pk>",
        views.TaskListUpdateAPIView.as_view(),
        name="task_list_update_api_view_item",
    ),
    path(
        "tasks-list/generics/list-item-detail/<int:pk>",
        views.TaskListDetailAPIView.as_view(),
        name="task_list_detail_api_view_item",
    ),
    path(
        "tasks-list/viewset/list/",
        views.TaskListViewSet.as_view({"get": "list", "post": "create"}),
        name="task_list_view_set",
    ),
    path(
        "tasks-list/viewset/list/<int:pk>",
        views.TaskListViewSet.as_view(
            {
                "put": "update",
                "get": "retrieve",
                "patch": "partial_update",
                "delete": "destroy",
            }
        ),
        name="task_list_view_set_item",
    ),
    # path("task-lists/", include(router.urls))
    path("tasks-list/viewset/", include(router.urls)),
]

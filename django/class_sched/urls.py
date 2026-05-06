from django.urls import path

from .views import (
    class_delete,
    class_list_create,
    current_user,
    login_account,
    logout_account,
    register_account,
)

urlpatterns = [
    path("auth/register/", register_account, name="auth-register"),
    path("auth/login/", login_account, name="auth-login"),
    path("auth/logout/", logout_account, name="auth-logout"),
    path("auth/me/", current_user, name="auth-me"),
    path("classes/", class_list_create, name="class-list-create"),
    path("classes/<int:class_id>/", class_delete, name="class-delete"),
]

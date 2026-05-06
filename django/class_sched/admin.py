from django.contrib import admin
from .models import AuthToken, ClassSchedule


@admin.register(AuthToken)
class AuthTokenAdmin(admin.ModelAdmin):
    list_display = ("user", "key", "created_at")
    search_fields = ("user__username", "key")
    readonly_fields = ("created_at",)


@admin.register(ClassSchedule)
class ClassScheduleAdmin(admin.ModelAdmin):
    list_display = ("course_name", "instructor", "day", "start_time", "end_time", "room", "created_by")
    list_filter = ("day", "created_by")
    search_fields = ("course_name", "instructor", "room", "created_by__username")

import json

from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

from .models import AuthToken, ClassSchedule


def _schedule_to_dict(schedule):
    return {
        "id": schedule.id,
        "course_name": schedule.course_name,
        "instructor": schedule.instructor,
        "day": schedule.day,
        "start_time": schedule.start_time.strftime("%H:%M"),
        "end_time": schedule.end_time.strftime("%H:%M"),
        "room": schedule.room,
    }


def _user_to_dict(user):
    return {
        "id": user.id,
        "username": user.username,
        "is_admin": user.is_staff,
    }


def _get_token_from_request(request):
    auth_header = request.headers.get("Authorization", "")
    if not auth_header.startswith("Bearer "):
        return None
    return auth_header.replace("Bearer ", "", 1).strip()


def _get_user_from_request(request):
    token_value = _get_token_from_request(request)
    if not token_value:
        return None
    try:
        token = AuthToken.objects.select_related("user").get(key=token_value)
    except AuthToken.DoesNotExist:
        return None
    return token.user


@csrf_exempt
def register_account(request):
    if request.method != "POST":
        return JsonResponse({"error": "Method not allowed"}, status=405)

    try:
        payload = json.loads(request.body)
        username = payload["username"].strip()
        password = payload["password"]
        role = payload.get("role", "user")
    except (KeyError, json.JSONDecodeError):
        return JsonResponse({"error": "Invalid data"}, status=400)

    if len(username) < 3 or len(password) < 6:
        return JsonResponse({"error": "Username must be 3+ chars and password 6+ chars."}, status=400)
    if User.objects.filter(username=username).exists():
        return JsonResponse({"error": "Username already exists."}, status=400)

    user = User.objects.create_user(username=username, password=password)
    # Simple role handling for this project: admin accounts get is_staff access.
    if role == "admin":
        user.is_staff = True
        user.save(update_fields=["is_staff"])
    token = AuthToken.create_for_user(user)
    return JsonResponse({"token": token.key, "user": _user_to_dict(user)}, status=201)


@csrf_exempt
def login_account(request):
    if request.method != "POST":
        return JsonResponse({"error": "Method not allowed"}, status=405)

    try:
        payload = json.loads(request.body)
        username = payload["username"].strip()
        password = payload["password"]
    except (KeyError, json.JSONDecodeError):
        return JsonResponse({"error": "Invalid data"}, status=400)

    user = authenticate(username=username, password=password)
    if user is None:
        return JsonResponse({"error": "Invalid username or password."}, status=401)

    token = AuthToken.create_for_user(user)
    return JsonResponse({"token": token.key, "user": _user_to_dict(user)})


@csrf_exempt
def logout_account(request):
    if request.method != "POST":
        return JsonResponse({"error": "Method not allowed"}, status=405)
    token_value = _get_token_from_request(request)
    if token_value:
        AuthToken.objects.filter(key=token_value).delete()
    return JsonResponse({"message": "Logged out"})


def current_user(request):
    if request.method != "GET":
        return JsonResponse({"error": "Method not allowed"}, status=405)
    user = _get_user_from_request(request)
    if not user:
        return JsonResponse({"error": "Unauthorized"}, status=401)
    return JsonResponse(_user_to_dict(user))


@csrf_exempt
def class_list_create(request):
    user = _get_user_from_request(request)
    if not user:
        return JsonResponse({"error": "Unauthorized"}, status=401)

    if request.method == "GET":
        if user.is_staff:
            schedules = ClassSchedule.objects.all()
        else:
            schedules = ClassSchedule.objects.filter(created_by=user)
        return JsonResponse([_schedule_to_dict(item) for item in schedules], safe=False)

    if request.method == "POST":
        try:
            payload = json.loads(request.body)
            schedule = ClassSchedule.objects.create(
                course_name=payload["course_name"].strip(),
                instructor=payload["instructor"].strip(),
                day=payload["day"],
                start_time=payload["start_time"],
                end_time=payload["end_time"],
                room=payload["room"].strip(),
                created_by=user,
            )
            return JsonResponse(_schedule_to_dict(schedule), status=201)
        except (KeyError, ValueError, json.JSONDecodeError):
            return JsonResponse(
                {"error": "Invalid data. Please fill in all fields correctly."},
                status=400,
            )

    return JsonResponse({"error": "Method not allowed"}, status=405)


@csrf_exempt
def class_delete(request, class_id):
    user = _get_user_from_request(request)
    if not user:
        return JsonResponse({"error": "Unauthorized"}, status=401)

    if request.method != "DELETE":
        return JsonResponse({"error": "Method not allowed"}, status=405)

    try:
        schedule = ClassSchedule.objects.get(id=class_id)
    except ClassSchedule.DoesNotExist:
        return JsonResponse({"error": "Class not found"}, status=404)

    if (not user.is_staff) and schedule.created_by_id != user.id:
        return JsonResponse({"error": "You cannot delete this class."}, status=403)

    schedule.delete()
    return JsonResponse({"message": "Class deleted"})

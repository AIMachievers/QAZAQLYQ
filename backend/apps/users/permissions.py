from rest_framework import permissions


class IsApproved(permissions.BasePermission):
    """
    Пользователь должен быть одобрен (status=approved)
    """
    message = "Your account is pending approval. Please wait for admin to approve."

    def has_permission(self, request, view):
        if not request.user.is_authenticated:
            return False

        # Админы и модераторы всегда одобрены
        if request.user.is_moderator:
            return True

        return request.user.status == 'approved'


class IsModerator(permissions.BasePermission):
    """
    Только модераторы и выше
    """
    message = "Only moderators can perform this action."

    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.is_moderator


class IsAdmin(permissions.BasePermission):
    """
    Только админы и супер-админы
    """
    message = "Only administrators can perform this action."

    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.is_admin


class IsSuperAdmin(permissions.BasePermission):
    """
    Только супер-админы
    """
    message = "Only super administrators can perform this action."

    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.is_super_admin


class IsOwnerOrModerator(permissions.BasePermission):
    """
    Объект может редактировать только его создатель или модератор
    """

    def has_object_permission(self, request, view, obj):
        # Чтение разрешено всем
        if request.method in permissions.SAFE_METHODS:
            return True

        # Модераторы могут редактировать всё
        if request.user.is_moderator:
            return True

        # Проверяем владельца
        if hasattr(obj, 'author'):
            return obj.author == request.user
        if hasattr(obj, 'created_by'):
            return obj.created_by == request.user
        return False


class CanModerateContent(permissions.BasePermission):
    """
    Может модерировать контент (статьи, комментарии)
    """
    message = "You don't have permission to moderate content."

    def has_permission(self, request, view):
        if not request.user.is_authenticated:
            return False
        return request.user.can_moderate_content()


class CanCreateTraditions(permissions.BasePermission):
    """
    Может создавать традиции (только модераторы и админы)
    """
    message = "Only moderators and admins can create traditions."

    def has_permission(self, request, view):
        if not request.user.is_authenticated:
            return False
        if request.method in permissions.SAFE_METHODS:
            return True
        return request.user.can_create_traditions()


class CanCreateEvents(permissions.BasePermission):
    """
    Может создавать события (только модераторы и админы)
    """
    message = "Only moderators and admins can create events."

    def has_permission(self, request, view):
        if not request.user.is_authenticated:
            return False
        if request.method in permissions.SAFE_METHODS:
            return True
        return request.user.can_create_events()
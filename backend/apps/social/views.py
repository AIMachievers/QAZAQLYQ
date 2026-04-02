from rest_framework import viewsets, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.contrib.contenttypes.models import ContentType
from .models import Comment, Like, Bookmark
from .serializers import CommentSerializer


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def toggle_like(request):
    content_type = ContentType.objects.get(model=request.data['model'])
    object_id = request.data['object_id']

    like, created = Like.objects.get_or_create(
        user=request.user,
        content_type=content_type,
        object_id=object_id
    )

    if not created:
        like.delete()
        return Response({'status': 'unliked'})

    return Response({'status': 'liked'})


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def toggle_bookmark(request):
    content_type = ContentType.objects.get(model=request.data['model'])
    object_id = request.data['object_id']

    bookmark, created = Bookmark.objects.get_or_create(
        user=request.user,
        content_type=content_type,
        object_id=object_id
    )

    if not created:
        bookmark.delete()
        return Response({'status': 'unbookmarked'})

    return Response({'status': 'bookmarked'})


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_comment(request):
    content_type = ContentType.objects.get(model=request.data['model'])

    comment = Comment.objects.create(
        user=request.user,
        content_type=content_type,
        object_id=request.data['object_id'],
        text=request.data['text'],
        parent_id=request.data.get('parent_id')
    )

    return Response(CommentSerializer(comment).data, status=status.HTTP_201_CREATED)


@api_view(['GET'])
def get_comments(request):
    content_type = ContentType.objects.get(model=request.GET['model'])
    object_id = request.GET['object_id']

    comments = Comment.objects.filter(
        content_type=content_type,
        object_id=object_id,
        parent=None
    )

    return Response(CommentSerializer(comments, many=True).data)


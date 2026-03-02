# feed/views.py

# from rest_framework import viewsets, status
# from rest_framework.decorators import action
# from rest_framework.response import Response
# from django.shortcuts import get_object_or_404
# from .models import Post, Reaction, Comment
# from .serializers import PostSerializer, CommentSerializer

# class PostViewSet(viewsets.ModelViewSet):
#     """
#     API endpoint that allows posts to be viewed or edited.
#     It sorts the posts by the calculated 'score' property.
#     """
#     queryset = Post.objects.all()
#     serializer_class = PostSerializer
    
#     def get_queryset(self):
#         # Sort the posts by the calculated score (descending)
#         # We fetch all, then sort in Python using the property
#         posts = list(Post.objects.all())
#         posts.sort(key=lambda p: p.score, reverse=True)
#         return posts

#     @action(detail=True, methods=['post'], url_path='toggle-reaction')
#     def toggle_reaction(self, request, pk=None):
#         """
#         Custom action to handle toggling a reaction (like, celebrate, etc.).
#         This mirrors the handleToggleReaction function in the frontend.
#         """
#         post = get_object_or_404(Post, pk=pk)
        
#         # User ID is hardcoded to 1 for simplicity (like the frontend's 'You' author)
#         # In a real app, this would come from request.user or an auth token.
#         user_id = 1 
#         reaction_type = request.data.get('type') # 'like', 'celebrate', or 'insightful'
#         is_adding = request.data.get('isAdding') # boolean from frontend
        
#         if reaction_type not in ['like', 'celebrate', 'insightful']:
#             return Response({'error': 'Invalid reaction type.'}, status=status.HTTP_400_BAD_REQUEST)

#         # Logic: If adding, create the reaction; if removing, delete it.
#         try:
#             reaction = Reaction.objects.get(post=post, user_id=user_id)
            
#             if is_adding:
#                  # If adding but reaction already exists, change its type
#                 reaction.type = reaction_type
#                 reaction.save()
#             else:
#                 # If removing, and it's the correct type, delete it.
#                 reaction.delete()
#         except Reaction.DoesNotExist:
#             if is_adding:
#                 # If adding, and reaction doesn't exist, create it.
#                 Reaction.objects.create(post=post, user_id=user_id, type=reaction_type)
#             # If removing but reaction doesn't exist, do nothing (idempotent)
        
#         # Return the updated post data
#         return Response(PostSerializer(post).data, status=status.HTTP_200_OK)

#     @action(detail=True, methods=['post'], url_path='comment')
#     def comment_post(self, request, pk=None):
#         """
#         Custom action to handle adding a comment or a reply.
#         Mirrors the handleCommentPost function in the frontend.
#         """
#         post = get_object_or_404(Post, pk=pk)
        
#         # Data from frontend
#         content = request.data.get('content')
#         parent_comment_id = request.data.get('parent_comment_id')
#         author = request.data.get('author', 'You') # Default author for new posts/comments
        
#         if not content:
#             return Response({'error': 'Comment content is required.'}, status=status.HTTP_400_BAD_REQUEST)
        
#         parent_comment = None
#         if parent_comment_id:
#             try:
#                 parent_comment = Comment.objects.get(pk=parent_comment_id)
#                 if parent_comment.post != post:
#                     return Response({'error': 'Parent comment belongs to a different post.'}, status=status.HTTP_400_BAD_REQUEST)
#             except Comment.DoesNotExist:
#                 return Response({'error': 'Parent comment not found.'}, status=status.HTTP_404_NOT_FOUND)

#         new_comment = Comment.objects.create(
#             post=post,
#             parent_comment=parent_comment,
#             author=author,
#             content=content,
#         )
        
#         # Return the full, updated post data
#         return Response(PostSerializer(post).data, status=status.HTTP_201_CREATED)



# feed/views.py (Complete)

from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import Post, Reaction, Comment
from .serializers import PostSerializer, CommentSerializer

class PostViewSet(viewsets.ModelViewSet):
    """
    API endpoint that allows posts to be viewed (sorted by score) or created.
    """
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    
    def get_queryset(self):
        """
        Retrieves all posts and sorts them by the computed 'score' property.
        """
        # Fetch all posts, convert to a list, then sort by the score property
        posts = list(Post.objects.all())
        posts.sort(key=lambda p: p.score, reverse=True)
        return posts

    def create(self, request, *args, **kwargs):
        """
        Handles the creation of a new post, mirroring the frontend's new post logic.
        """
        # Override create to ensure the author and time are set correctly
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        # Logic to match frontend defaults for new posts
        if not serializer.validated_data.get('author'):
            serializer.validated_data['author'] = "You"
        if not serializer.validated_data.get('author_initials'):
            serializer.validated_data['author_initials'] = "Y"
        if not serializer.validated_data.get('profile_pic'):
            serializer.validated_data['profile_pic'] = "https://i.pravatar.cc/150?img=5"
        
        self.perform_create(serializer)
        headers = self.get_success_headers(serializer.data)
        return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)


    @action(detail=True, methods=['post'], url_path='toggle-reaction')
    def toggle_reaction(self, request, pk=None):
        """
        Custom action to handle toggling a reaction (like, celebrate, etc.).
        """
        post = get_object_or_404(Post, pk=pk)
        
        # User ID is hardcoded to 1 for simplicity (like the frontend's 'You' author)
        user_id = 1 
        reaction_type = request.data.get('type')
        is_adding = request.data.get('isAdding')
        
        valid_reactions = ['like', 'celebrate', 'insightful']
        if reaction_type not in valid_reactions:
            return Response({'error': 'Invalid reaction type.'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            reaction = Reaction.objects.get(post=post, user_id=user_id)
            
            if is_adding and reaction.type != reaction_type:
                 # If trying to add a different reaction type, update the existing one
                reaction.type = reaction_type
                reaction.save()
            elif not is_adding and reaction.type == reaction_type:
                # If removing and the types match, delete it.
                reaction.delete()
        except Reaction.DoesNotExist:
            if is_adding:
                # If adding, and reaction doesn't exist, create it.
                Reaction.objects.create(post=post, user_id=user_id, type=reaction_type)
            # If removing but reaction doesn't exist, do nothing
        
        # Return the updated post data, which includes the new reaction count
        return Response(PostSerializer(post).data, status=status.HTTP_200_OK)

    @action(detail=True, methods=['post'], url_path='comment')
    def comment_post(self, request, pk=None):
        """
        Custom action to handle adding a comment or a reply.
        """
        post = get_object_or_404(Post, pk=pk)
        
        content = request.data.get('content')
        parent_comment_id = request.data.get('parent_comment_id')
        author = request.data.get('author', 'You')
        
        if not content:
            return Response({'error': 'Comment content is required.'}, status=status.HTTP_400_BAD_REQUEST)
        
        parent_comment = None
        if parent_comment_id:
            parent_comment = get_object_or_404(Comment, pk=parent_comment_id, post=post)

        new_comment = Comment.objects.create(
            post=post,
            parent_comment=parent_comment,
            author=author,
            content=content,
        )
        
        # Return the full, updated post data
        return Response(PostSerializer(post).data, status=status.HTTP_201_CREATED)
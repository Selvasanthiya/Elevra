# # feed/serializers.py

# from rest_framework import serializers
# from .models import Post, Reaction, Comment

# class CommentSerializer(serializers.ModelSerializer):
#     """Serializer for comments, handling nested replies."""
    
#     # Nested field to handle replies
#     replies = serializers.SerializerMethodField()

#     class Meta:
#         model = Comment
#         # Exclude 'post' and 'parent_comment' fields to simplify initial serialization
#         exclude = ('post', 'parent_comment',) 

#     def get_replies(self, obj):
#         # Recursively serialize replies for up to 3 levels deep (to prevent infinite loop)
#         if obj.replies_set.exists():
#             return CommentSerializer(obj.replies_set.all(), many=True, context=self.context).data
#         return []

# class PostSerializer(serializers.ModelSerializer):
#     """Main serializer for Post, including computed fields and related data."""
    
#     # Read-only properties defined in the model
#     total_reactions = serializers.ReadOnlyField()
#     total_comments = serializers.ReadOnlyField()
#     score = serializers.ReadOnlyField()
    
#     # Use the CommentSerializer to nest top-level comments
#     comments = serializers.SerializerMethodField()

#     class Meta:
#         model = Post
#         fields = '__all__'

#     def get_comments(self, obj):
#         # Fetch only top-level comments (where parent_comment is null)
#         top_level_comments = Comment.objects.filter(post=obj, parent_comment__isnull=True)
#         # Use the CommentSerializer to serialize them
#         return CommentSerializer(top_level_comments, many=True).data


# feed/serializers.py (Complete and Corrected)

from rest_framework import serializers
from .models import Post, Reaction, Comment

class CommentSerializer(serializers.ModelSerializer):
    replies = serializers.SerializerMethodField()

    class Meta:
        model = Comment
        exclude = ('post', 'parent_comment',) 

    def get_replies(self, obj):
        if obj.replies_set.exists():
            return CommentSerializer(obj.replies_set.all(), many=True, context=self.context).data
        return []

class PostSerializer(serializers.ModelSerializer):
    total_reactions = serializers.ReadOnlyField()
    total_comments = serializers.ReadOnlyField()
    score = serializers.ReadOnlyField()
    comments = serializers.SerializerMethodField()

    class Meta:
        model = Post
        fields = '__all__'
        read_only_fields = ('time', 'id',) # Ensure time is not expected on POST
        # FIX: Ensure image is not validated as a URL 
        extra_kwargs = {
            'image': {'required': False, 'allow_null': True}
        }

    def get_comments(self, obj):
        top_level_comments = Comment.objects.filter(post=obj, parent_comment__isnull=True)
        return CommentSerializer(top_level_comments, many=True).data
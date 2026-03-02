# # feed/models.py

# from django.db import models
# from django.db.models import Sum, F, ExpressionWrapper, FloatField
# from django.utils import timezone
# from datetime import timedelta

# # Define choices for reaction types
# REACTION_CHOICES = (
#     ('like', 'Like'),
#     ('celebrate', 'Celebrate'),
#     ('insightful', 'Insightful'),
# )

# class Post(models.Model):
#     """Corresponds to the main Post object in the React state."""
#     author = models.CharField(max_length=100)
#     author_initials = models.CharField(max_length=5)
#     profile_pic = models.URLField(max_length=500, default='https://i.pravatar.cc/150?img=5')
#     content = models.TextField()
#     image = models.URLField(max_length=500, null=True, blank=True)
#     time = models.DateTimeField(default=timezone.now)

#     def __str__(self):
#         return f"Post by {self.author} at {self.time.strftime('%Y-%m-%d %H:%M')}"

#     @property
#     def total_reactions(self):
#         """Calculates and returns the reaction counts as a dictionary."""
#         reactions = Reaction.objects.filter(post=self).values('type').annotate(count=models.Count('type'))
#         counts = {r['type']: r['count'] for r in reactions}
#         # Ensure all types are present, even if count is 0
#         return {type_key: counts.get(type_key, 0) for type_key, _ in REACTION_CHOICES}

#     @property
#     def total_comments(self):
#         """Returns the total number of top-level comments for the post."""
#         return Comment.objects.filter(post=self, parent_comment__isnull=True).count()

#     @property
#     def score(self):
#         """
#         Implements the Time Decay Feed Ranking logic from the React frontend.
        
#         Score = EngagementScore / (hoursSincePost + 2)^DecayFactor
        
#         Weights: like=1, celebrate=1.2, insightful=1.5, comments=2
#         Decay Factor: 1.2
#         """
#         hours_since_post = (timezone.now() - self.time) / timedelta(hours=1)
        
#         # Calculate engagement score
#         reactions = self.total_reactions
#         engagement_score = (
#             reactions.get('like', 0) * 1 +
#             reactions.get('celebrate', 0) * 1.2 +
#             reactions.get('insightful', 0) * 1.5 +
#             self.total_comments * 2
#         )
        
#         decay_factor = 1.2
#         # Add 2 to the denominator as in the frontend logic
#         time_factor = (hours_since_post + 2) ** decay_factor
        
#         return engagement_score / time_factor if time_factor > 0 else 0


# class Reaction(models.Model):
#     """Represents a single user reaction (Like, Celebrate, Insightful) on a Post."""
#     post = models.ForeignKey(Post, on_delete=models.CASCADE, related_name='reactions_set')
#     user_id = models.IntegerField(default=1) # Placeholder for a real user foreign key
#     type = models.CharField(max_length=10, choices=REACTION_CHOICES)
    
#     class Meta:
#         # Ensures a user can only have one reaction per post
#         unique_together = ('post', 'user_id',)

# class Comment(models.Model):
#     """Represents a comment or a reply to a comment."""
#     post = models.ForeignKey(Post, on_delete=models.CASCADE, related_name='comments_set')
#     parent_comment = models.ForeignKey('self', on_delete=models.CASCADE, null=True, blank=True, related_name='replies_set')
#     author = models.CharField(max_length=100, default="Guest")
#     content = models.TextField()
#     time = models.DateTimeField(default=timezone.now)

#     class Meta:
#         ordering = ['time']




# # feed/models.py (Corrected and Complete)

# from django.db import models
# from django.utils import timezone
# from datetime import timedelta
# from django.db.models import Count # Added for cleaner QuerySet annotations

# # Define choices for reaction types
# REACTION_CHOICES = (
#     ('like', 'Like'),
#     ('celebrate', 'Celebrate'),
#     ('insightful', 'Insightful'),
# )

# class Post(models.Model):
#     author = models.CharField(max_length=100)
#     author_initials = models.CharField(max_length=5)
#     profile_pic = models.URLField(max_length=500, default='https://i.pravatar.cc/150?img=5')
#     content = models.TextField()
#     image = models.URLField(max_length=500, null=True, blank=True)
#     time = models.DateTimeField(default=timezone.now)

#     def __str__(self):
#         return f"Post by {self.author} at {self.time.strftime('%Y-%m-%d %H:%M')}"

#     @property
#     def total_reactions(self):
#         """Calculates and returns the reaction counts as a dictionary."""
#         # Use aggregation to get counts efficiently
#         reactions = Reaction.objects.filter(post=self).values('type').annotate(count=Count('type'))
#         counts = {r['type']: r['count'] for r in reactions}
#         # Ensure all types are present, even if count is 0
#         return {type_key: counts.get(type_key, 0) for type_key, _ in REACTION_CHOICES}

#     @property
#     def total_comments(self):
#         """Returns the total number of top-level comments for the post."""
#         return Comment.objects.filter(post=self, parent_comment__isnull=True).count()

#     @property
#     def score(self):
#         """
#         Implements the Time Decay Feed Ranking logic from the React frontend.
#         FIXED: Ensures the time difference base is non-negative to avoid complex numbers.
#         """
        
#         # Calculate time difference
#         time_diff = timezone.now() - self.time
        
#         # Calculate hours since post. Use max(0.0, ...) to ensure the result is not negative,
#         # which prevents the complex number issue.
#         hours_since_post = max(0.0, time_diff / timedelta(hours=1))

#         decay_factor = 1.2
        
#         # Engagement Score Calculation
#         reactions = self.total_reactions
#         engagement_score = (
#             reactions.get('like', 0) * 1 +
#             reactions.get('celebrate', 0) * 1.2 +
#             reactions.get('insightful', 0) * 1.5 +
#             self.total_comments * 2
#         )
        
#         # Time Factor Calculation: Base (hours_since_post + 2) is guaranteed >= 2
#         time_factor = (hours_since_post + 2) ** decay_factor
        
#         # Score calculation
#         return engagement_score / time_factor if time_factor > 0 else 0


# class Reaction(models.Model):
#     """Represents a single user reaction (Like, Celebrate, Insightful) on a Post."""
#     post = models.ForeignKey(Post, on_delete=models.CASCADE, related_name='reactions_set')
#     user_id = models.IntegerField(default=1) # Placeholder for a real user foreign key
#     type = models.CharField(max_length=10, choices=REACTION_CHOICES)
    
#     class Meta:
#         unique_together = ('post', 'user_id',)

# class Comment(models.Model):
#     """Represents a comment or a reply to a comment."""
#     post = models.ForeignKey(Post, on_delete=models.CASCADE, related_name='comments_set')
#     parent_comment = models.ForeignKey('self', on_delete=models.CASCADE, null=True, blank=True, related_name='replies_set')
#     author = models.CharField(max_length=100, default="Guest")
#     content = models.TextField()
#     time = models.DateTimeField(default=timezone.now)

#     class Meta:
#         ordering = ['time']



# feed/models.py (Complete and Corrected)

from django.db import models
from django.utils import timezone
from datetime import timedelta
from django.db.models import Count 

# Define choices for reaction types
REACTION_CHOICES = (
    ('like', 'Like'),
    ('celebrate', 'Celebrate'),
    ('insightful', 'Insightful'),
)

class Post(models.Model):
    author = models.CharField(max_length=100)
    author_initials = models.CharField(max_length=5)
    profile_pic = models.URLField(max_length=500, default='https://i.pravatar.cc/150?img=5')
    content = models.TextField()
    # FIX: Changed to TextField to accept long Base64 strings
    image = models.TextField(null=True, blank=True) 
    time = models.DateTimeField(default=timezone.now)

    def __str__(self):
        return f"Post by {self.author} at {self.time.strftime('%Y-%m-%d %H:%M')}"

    @property
    def total_reactions(self):
        reactions = Reaction.objects.filter(post=self).values('type').annotate(count=Count('type'))
        counts = {r['type']: r['count'] for r in reactions}
        return {type_key: counts.get(type_key, 0) for type_key, _ in REACTION_CHOICES}

    @property
    def total_comments(self):
        return Comment.objects.filter(post=self, parent_comment__isnull=True).count()

    @property
    def score(self):
        time_diff = timezone.now() - self.time
        hours_since_post = max(0.0, time_diff / timedelta(hours=1)) # Fix for complex number error

        decay_factor = 1.2
        
        reactions = self.total_reactions
        engagement_score = (
            reactions.get('like', 0) * 1 +
            reactions.get('celebrate', 0) * 1.2 +
            reactions.get('insightful', 0) * 1.5 +
            self.total_comments * 2
        )
        
        time_factor = (hours_since_post + 2) ** decay_factor
        
        return engagement_score / time_factor if time_factor > 0 else 0


class Reaction(models.Model):
    post = models.ForeignKey(Post, on_delete=models.CASCADE, related_name='reactions_set')
    user_id = models.IntegerField(default=1) 
    type = models.CharField(max_length=10, choices=REACTION_CHOICES)
    
    class Meta:
        unique_together = ('post', 'user_id',)

class Comment(models.Model):
    post = models.ForeignKey(Post, on_delete=models.CASCADE, related_name='comments_set')
    parent_comment = models.ForeignKey('self', on_delete=models.CASCADE, null=True, blank=True, related_name='replies_set')
    author = models.CharField(max_length=100, default="Guest")
    content = models.TextField()
    time = models.DateTimeField(default=timezone.now)

    class Meta:
        ordering = ['time']
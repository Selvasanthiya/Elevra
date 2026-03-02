import React, { useState, useEffect, useCallback } from "react";
import PostCard from "./PostCard";
import UserAvatar from "./UserAvatar";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

// --- 1. Define the API Base URL ---
const API_BASE_URL = "http://127.0.0.1:8002/api/posts/"; 

export default function FeedContent() {
  const [posts, setPosts] = useState([]);
  const [newPostInput, setNewPostInput] = useState("");
  const [newPostImage, setNewPostImage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // --- 2. Data Fetching Function (GET /api/posts/) ---
  const fetchPosts = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetch(API_BASE_URL);
      if (!response.ok) {
        throw new Error("Failed to fetch posts from API");
      }
      const data = await response.json();
      setPosts(data); 
      setError(null);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Could not load feed. Check if the Django server is running.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);
  
  // --- 3. Handler: Toggle Reaction (API Call) ---
  const handleToggleReaction = async (postId, type, isAdding) => {
    try {
      const response = await fetch(`${API_BASE_URL}${postId}/toggle-reaction/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', 
        },
        body: JSON.stringify({ type, isAdding }),
      });

      if (!response.ok) {
        throw new Error('Failed to toggle reaction.');
      }
      
      const updatedPost = await response.json();

      setPosts(prev => 
        prev.map(p => (p.id === updatedPost.id ? updatedPost : p))
            .sort((a, b) => b.score - a.score) 
      );
    } catch (err) {
      console.error("Reaction error:", err);
    }
  };

  // --- 4. Handler: Create New Post (POST /api/posts/) ---
  const handleNewPost = async () => {
    if (!newPostInput.trim() && !newPostImage.trim()) return;

    const newPostData = {
      // These fields MUST use the snake_case names defined in the Django model
      content: newPostInput,
      author: "You",
      author_initials: "Y", // Using snake_case for consistency with API input
      image: newPostImage || null,
    };

    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newPostData),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Failed post response:", errorText);
        alert("Error creating post. Please check console for details and ensure all required fields are met."); 
        throw new Error(`Failed to create new post. Status: ${response.status}`);
      }

      const createdPost = await response.json();

      setPosts(prev => [createdPost, ...prev].sort((a, b) => b.score - a.score));
      
      setNewPostInput("");
      setNewPostImage("");

    } catch (err) {
      console.error("New post submission error:", err);
    }
  };

  // --- 5. Handler: Comment Post (POST /api/posts/{id}/comment/) ---
  const handleCommentPost = async (postId, commentContent, parentCommentId = null) => {
    try {
      const commentData = {
        content: commentContent,
        parent_comment_id: parentCommentId, 
        author: "You", 
      };

      const response = await fetch(`${API_BASE_URL}${postId}/comment/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(commentData),
      });

      if (!response.ok) {
        throw new Error('Failed to post comment.');
      }
      
      const updatedPost = await response.json();

      setPosts(prev => prev.map(p => (p.id === updatedPost.id ? updatedPost : p)));
      
    } catch (err) {
      console.error("Comment error:", err);
    }
  };

  // --- Render Logic ---
  if (isLoading) {
    return <div style={{ textAlign: "center", padding: "2rem" }}>Loading feed...</div>;
  }

  if (error) {
    return <div style={{ textAlign: "center", padding: "2rem", color: 'red' }}>Error: {error}</div>;
  }

  return (
    <div style={{ maxWidth: "600px", margin: "1rem auto" }}>
      
      {/* New Post Input Block */}
      <div style={{ background: "#fff", padding: "1rem", borderRadius: "8px", marginBottom: "1rem", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
        <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
          <UserAvatar initials="Y" imageUrl="https://i.pravatar.cc/150?img=5" />
          <div style={{ flexGrow: 1 }}>
            <input
              value={newPostInput}
              onChange={(e) => setNewPostInput(e.target.value)}
              placeholder="Start a post..."
              style={{ width: "100%", padding: "0.7rem", borderRadius: "6px", border: "1px solid #D1D5DB", marginBottom: "0.5rem" }}
            />
            <input
              value={newPostImage}
              onChange={(e) => setNewPostImage(e.target.value)}
              placeholder="Optional image URL / Base64 Data..."
              style={{ width: "100%", padding: "0.5rem", borderRadius: "6px", border: "1px solid #D1D5DB" }}
            />
          </div>
          <button onClick={handleNewPost} style={{ background: "#0A66C2", color: "#fff", border: "none", padding: "0.6rem 1rem", borderRadius: "6px", cursor: "pointer" }}>Post</button>
        </div>
      </div>

      {/* Posts */}
      {posts.map((p) => (
        <PostCard
          key={p.id}
          post={{ 
            ...p, 
            // 💡 Key Modification/Mapping: 
            // The object 'p' from the API uses snake_case and correct aggregate names.
            // If your PostCard component expects camelCase (e.g., 'authorInitials' 
            // or 'reactions' instead of 'total_reactions'), you MUST map them here.
            
            // Example mapping for the PostCard component:
            authorInitials: p.author_initials, // Mapping snake_case to camelCase for the UI
            time: dayjs(p.time).fromNow(),
            reactions: p.total_reactions, // Mapping total_reactions to the expected reactions property
            
            // The rest of the fields (id, author, profile_pic, content, image, comments) 
            // should match between API (snake_case) and the PostCard component.
          }} 
          onToggleReaction={handleToggleReaction}
          onCommentPost={handleCommentPost}
        />
      ))}
    </div>
  );
}
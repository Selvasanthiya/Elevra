import React, { useState } from "react";
import UserAvatar from "./UserAvatar";

const reactionEmojis = {
  like: "👍",
  celebrate: "🎉",
  insightful: "💡",
};

export default function PostCard({ post, onToggleReaction, onCommentPost }) {
  const [commentInput, setCommentInput] = useState("");
  const [showComments, setShowComments] = useState(true);
  const [userReactions, setUserReactions] = useState({
    like: false,
    celebrate: false,
    insightful: false,
  });

  const handleAddComment = () => {
    if (!commentInput.trim()) return;
    const newComment = {
      id: Date.now(),
      author: "You",
      authorInitials: "Y",
      profilePic: "https://i.pravatar.cc/150?img=5",
      content: commentInput,
      replies: [],
    };
    onCommentPost(post.id, newComment);
    setCommentInput("");
  };

  const handleReply = (commentId, replyText) => {
    if (!replyText.trim()) return;
    const newReply = {
      id: Date.now(),
      author: "You",
      authorInitials: "Y",
      profilePic: "https://i.pravatar.cc/150?img=5",
      content: replyText,
    };
    onCommentPost(post.id, newReply, commentId);
  };

  const toggleReaction = (type) => {
    const isActive = userReactions[type];
    setUserReactions((prev) => ({ ...prev, [type]: !prev[type] }));
    onToggleReaction(post.id, type, !isActive);
  };

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "8px",
        padding: "1rem",
        marginBottom: "1rem",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", marginBottom: "0.5rem" }}>
        <UserAvatar initials={post.authorInitials} imageUrl={post.profilePic} />
        <div>
          <div style={{ fontWeight: "bold" }}>{post.author}</div>
          <div style={{ fontSize: "0.8rem", color: "#6B7280" }}>{post.time}</div>
        </div>
      </div>

      {/* Content */}
      <div style={{ marginBottom: "0.5rem" }}>
        <p>{post.content}</p>
        {post.image && (
          <img
            src={post.image}
            alt="post"
            style={{ width: "100%", borderRadius: "8px", marginTop: "0.5rem" }}
          />
        )}
      </div>

      {/* Reactions */}
      <div style={{ display: "flex", gap: "1rem", marginBottom: "0.5rem" }}>
        {Object.keys(reactionEmojis).map((type) => (
          <button
            key={type}
            onClick={() => toggleReaction(type)}
            style={{
              border: "none",
              background: "transparent",
              cursor: "pointer",
              color: userReactions[type] ? "#0A66C2" : "#6B7280",
              fontWeight: userReactions[type] ? "bold" : "normal",
            }}
          >
            {reactionEmojis[type]} {post.reactions[type]}
          </button>
        ))}
      </div>

      {/* Comments toggle */}
      <div
        style={{ cursor: "pointer", fontSize: "0.85rem", color: "#6B7280", marginBottom: "0.5rem" }}
        onClick={() => setShowComments(!showComments)}
      >
        {showComments ? "Hide comments" : `Show comments (${post.comments.length})`}
      </div>

      {/* Comments Section */}
      {showComments && (
        <div style={{ marginLeft: "2rem", marginBottom: "0.5rem" }}>
          {post.comments.map((c) => (
            <div key={c.id} style={{ marginBottom: "0.5rem" }}>
              <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                <UserAvatar initials={c.authorInitials} imageUrl={c.profilePic} size={30} />
                <div>
                  <div style={{ fontWeight: "bold", fontSize: "0.9rem" }}>{c.author}</div>
                  <div style={{ fontSize: "0.85rem" }}>{c.content}</div>
                </div>
              </div>

              {c.replies && c.replies.length > 0 && (
                <div style={{ marginLeft: "2rem", marginTop: "0.25rem" }}>
                  {c.replies.map((r) => (
                    <div key={r.id} style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginBottom: "0.25rem" }}>
                      <UserAvatar initials={r.authorInitials} imageUrl={r.profilePic} size={25} />
                      <div>
                        <div style={{ fontWeight: "bold", fontSize: "0.85rem" }}>{r.author}</div>
                        <div style={{ fontSize: "0.85rem" }}>{r.content}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <ReplyInput onReply={(text) => handleReply(c.id, text)} />
            </div>
          ))}

          <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem" }}>
            <input
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
              placeholder="Add a comment..."
              style={{ flexGrow: 1, padding: "0.5rem", borderRadius: "6px", border: "1px solid #D1D5DB" }}
            />
            <button
              onClick={handleAddComment}
              style={{ background: "#0A66C2", color: "#fff", border: "none", padding: "0.5rem 0.75rem", borderRadius: "6px", cursor: "pointer" }}
            >
              Comment
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ReplyInput({ onReply }) {
  const [replyText, setReplyText] = useState("");
  return (
    <div style={{ display: "flex", gap: "0.5rem", marginLeft: "2.5rem", marginTop: "0.25rem" }}>
      <input
        value={replyText}
        onChange={(e) => setReplyText(e.target.value)}
        placeholder="Reply..."
        style={{ flexGrow: 1, padding: "0.4rem", borderRadius: "6px", border: "1px solid #D1D5DB", fontSize: "0.85rem" }}
      />
      <button
        onClick={() => {
          onReply(replyText);
          setReplyText("");
        }}
        style={{ background: "#0A66C2", color: "#fff", border: "none", padding: "0.4rem 0.6rem", borderRadius: "6px", cursor: "pointer", fontSize: "0.85rem" }}
      >
        Reply
      </button>
    </div>
  );
}

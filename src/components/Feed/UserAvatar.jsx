
import React from "react";

export default function UserAvatar({ initials, imageUrl, size = 40 }) {
  return imageUrl ? (
    <img
      src={imageUrl}
      alt={initials}
      style={{ width: size, height: size, borderRadius: "50%", objectFit: "cover" }}
    />
  ) : (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: "#0A66C2",
        color: "#fff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontWeight: "bold",
      }}
    >
      {initials}
    </div>
  );
}

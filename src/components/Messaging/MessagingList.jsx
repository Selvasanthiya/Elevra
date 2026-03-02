// // src/components/Messaging/MessagingList.js
// import React from "react";

// export default function MessagingList({ chats, onSelectChat }) {
//   return (
//     <div style={{ width: "30%", borderRight: "1px solid #e5e7eb", backgroundColor: "#fff" }}>
//       <h2 style={{ padding: "1rem", borderBottom: "1px solid #e5e7eb", color: "#4f46e5" }}>
//         Messages
//       </h2>
//       {chats.map((chat) => (
//         <button
//           key={chat.id}
//           onClick={() => onSelectChat(chat)}
//           style={{
//             display: "block",
//             width: "100%",
//             padding: "1rem",
//             textAlign: "left",
//             border: "none",
//             backgroundColor: "transparent",
//             borderBottom: "1px solid #f3f4f6",
//             cursor: "pointer",
//           }}
//         >
//           <strong>{chat.name}</strong>
//           <p style={{ color: "#6b7280", margin: 0 }}>{chat.lastMessage}</p>
//         </button>
//       ))}
//     </div>
//   );
// }



// src/components/Messaging/MessagingList.js
import React from "react";

// Helper component for avatar initials
const UserAvatar = ({ initials, size = "2rem" }) => (
    <div 
        style={{ 
            width: size, 
            height: size, 
            borderRadius: '50%', 
            backgroundColor: '#4f46e5', 
            color: '#fff', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            fontSize: '0.8rem',
            fontWeight: 'bold',
            flexShrink: 0
        }}
    >
        {initials}
    </div>
);

export default function MessagingList({ chats, onSelectChat, selectedChatId }) {
    return (
        <div style={{ width: "30%", borderRight: "1px solid #e5e7eb", backgroundColor: "#fff" }}>
            <h2 style={{ padding: "1rem", borderBottom: "1px solid #e5e7eb", color: "#4f46e5" }}>
                Messages 💬
            </h2>
            <div style={{ overflowY: "auto", maxHeight: "calc(85vh - 56px)" }}>
                {chats.map((chat) => (
                    <button
                        key={chat.id}
                        onClick={() => onSelectChat(chat)}
                        style={{
                            display: "flex", // ⭐️ Use flex for avatar and content layout
                            width: "100%",
                            padding: "0.75rem 1rem", // Reduced vertical padding slightly
                            textAlign: "left",
                            border: "none",
                            backgroundColor: chat.id === selectedChatId ? "#eef2ff" : "transparent", // ⭐️ Highlight selected chat
                            borderBottom: "1px solid #f3f4f6",
                            cursor: "pointer",
                            gap: "0.75rem",
                            alignItems: 'center',
                        }}
                    >
                        <UserAvatar initials={chat.avatarInitials} /> {/* ⭐️ Avatar */}
                        <div style={{ flex: 1, overflow: 'hidden' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <strong style={{ 
                                    color: chat.id === selectedChatId ? "#4f46e5" : "#111827", 
                                    whiteSpace: 'nowrap' 
                                }}>
                                    {chat.name}
                                </strong>
                                <span style={{ color: "#6b7280", fontSize: "0.75rem", flexShrink: 0 }}>
                                    {chat.timestamp} {/* Use timestamp from chat data */}
                                </span>
                            </div>
                            {/* ⭐️ Truncate long messages */}
                            <p style={{ 
                                color: "#6b7280", 
                                margin: 0, 
                                fontSize: "0.9rem", 
                                overflow: 'hidden', 
                                textOverflow: 'ellipsis', 
                                whiteSpace: 'nowrap' 
                            }}>
                                {chat.lastMessage}
                            </p>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
}
// // src/components/Messaging/ChatWindow.js
// import React, { useState } from "react";

// export default function ChatWindow({ chat, userData }) {
//   const [messages, setMessages] = useState([]);
//   const [newMsg, setNewMsg] = useState("");

//   if (!chat) {
//     return (
//       <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
//         <p style={{ color: "#9ca3af" }}>Select a conversation to start chatting 💬</p>
//       </div>
//     );
//   }

//   const handleSend = () => {
//     if (!newMsg.trim()) return;
//     const newMessage = { sender: userData.name, text: newMsg };
//     setMessages([...messages, newMessage]);
//     setNewMsg("");
//   };

//   return (
//     <div style={{ flex: 1, display: "flex", flexDirection: "column", backgroundColor: "#fff" }}>
//       <div
//         style={{
//           padding: "1rem",
//           borderBottom: "1px solid #e5e7eb",
//           fontWeight: "bold",
//           color: "#4f46e5",
//         }}
//       >
//         {chat.name}
//       </div>

//       <div style={{ flex: 1, padding: "1rem", overflowY: "auto" }}>
//         {messages.map((msg, index) => (
//           <div
//             key={index}
//             style={{
//               textAlign: msg.sender === userData.name ? "right" : "left",
//               marginBottom: "0.75rem",
//             }}
//           >
//             <div
//               style={{
//                 display: "inline-block",
//                 backgroundColor: msg.sender === userData.name ? "#4f46e5" : "#f3f4f6",
//                 color: msg.sender === userData.name ? "#fff" : "#111827",
//                 padding: "0.5rem 1rem",
//                 borderRadius: "1rem",
//                 maxWidth: "70%",
//               }}
//             >
//               {msg.text}
//             </div>
//           </div>
//         ))}
//       </div>

//       <div style={{ display: "flex", padding: "1rem", borderTop: "1px solid #e5e7eb" }}>
//         <input
//           type="text"
//           placeholder="Type a message..."
//           value={newMsg}
//           onChange={(e) => setNewMsg(e.target.value)}
//           style={{
//             flex: 1,
//             padding: "0.75rem",
//             border: "1px solid #e5e7eb",
//             borderRadius: "0.5rem",
//             marginRight: "0.5rem",
//           }}
//         />
//         <button
//           onClick={handleSend}
//           style={{
//             backgroundColor: "#4f46e5",
//             color: "#fff",
//             border: "none",
//             borderRadius: "0.5rem",
//             padding: "0.75rem 1rem",
//             cursor: "pointer",
//           }}
//         >
//           Send
//         </button>
//       </div>
//     </div>
//   );
// }



// src/components/Messaging/ChatWindow.js
import React, { useState, useEffect, useRef } from "react";

export default function ChatWindow({ chat, userData, messages, onSend }) {
    const [newMsg, setNewMsg] = useState("");
    const messagesEndRef = useRef(null);

    // ⭐️ DYNAMIC FEATURE: Auto-scroll to the bottom when messages change
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);
    
    // Reset message input when chat changes
    useEffect(() => {
        setNewMsg("");
    }, [chat]);

    if (!chat) {
        return (
            <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <p style={{ color: "#9ca3af", fontSize: '1.1rem' }}>Select a conversation to start chatting 💬</p>
            </div>
        );
    }

    const handleSend = () => {
        if (!newMsg.trim()) return;
        onSend(chat.id, newMsg); // Call the handler passed from MessagingPage
        setNewMsg("");
    };
    
    // Allow sending on Enter press
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };


    const isCurrentUser = (msg) => msg.senderId === userData.id;

    return (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", backgroundColor: "#fff" }}>
            <div
                style={{
                    padding: "1rem",
                    borderBottom: "1px solid #e5e7eb",
                    fontWeight: "bold",
                    color: "#4f46e5",
                    fontSize: "1.1rem"
                }}
            >
                {/* ⭐️ Display "Chatting with X" */}
                Chatting with {chat.name}
            </div>

            <div style={{ flex: 1, padding: "1rem", overflowY: "auto" }}>
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        style={{
                            textAlign: isCurrentUser(msg) ? "right" : "left",
                            marginBottom: "0.75rem",
                        }}
                    >
                        <div
                            style={{
                                display: "inline-block",
                                backgroundColor: isCurrentUser(msg) ? "#4f46e5" : "#f3f4f6",
                                color: isCurrentUser(msg) ? "#fff" : "#111827",
                                padding: "0.5rem 1rem",
                                borderRadius: "1rem",
                                maxWidth: "70%",
                                position: 'relative', // For timestamp positioning
                            }}
                        >
                            {msg.text}
                            {/* ⭐️ Message Timestamp */}
                            <span 
                                style={{ 
                                    display: 'block', 
                                    fontSize: '0.65rem', 
                                    opacity: 0.8, 
                                    marginTop: '0.2rem',
                                    color: isCurrentUser(msg) ? "#fff" : "#6b7280",
                                    textAlign: isCurrentUser(msg) ? "right" : "left",
                                }}
                            >
                                {msg.time}
                            </span>
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} /> {/* ⭐️ Scroll anchor */}
            </div>

            {/* Input Footer */}
            <div style={{ display: "flex", padding: "1rem", borderTop: "1px solid #e5e7eb" }}>
                <input
                    type="text"
                    placeholder="Type a message..."
                    value={newMsg}
                    onChange={(e) => setNewMsg(e.target.value)}
                    onKeyPress={handleKeyPress} // ⭐️ Send on Enter
                    style={{
                        flex: 1,
                        padding: "0.75rem",
                        border: "1px solid #d1d5db",
                        borderRadius: "0.5rem",
                        marginRight: "0.5rem",
                        fontSize: "1rem"
                    }}
                />
                <button
                    onClick={handleSend}
                    style={{
                        backgroundColor: "#4f46e5",
                        color: "#fff",
                        border: "none",
                        borderRadius: "0.5rem",
                        padding: "0.75rem 1rem",
                        cursor: "pointer",
                        fontWeight: 'bold',
                        transition: 'background-color 0.2s',
                        // Add hover effect style for realism
                        ':hover': { backgroundColor: '#4338CA' } 
                    }}
                >
                    Send
                </button>
            </div>
        </div>
    );
}
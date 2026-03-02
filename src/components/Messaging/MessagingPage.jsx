// // src/components/Messaging/MessagingPage.js
// import React, { useState } from "react";
// import MessagingList from "./MessagingList";
// import ChatWindow from "./ChatWindow";

// export default function MessagingPage({ userData }) {
//   const [selectedChat, setSelectedChat] = useState(null);

//   const chats = [
//     { id: 1, name: "Alex Stone", lastMessage: "Hey, how's it going?" },
//     { id: 2, name: "Maria Chen", lastMessage: "Let’s catch up later!" },
//     { id: 3, name: "John Doe", lastMessage: "Can you send me the report?" },
//   ];

//   return (
//     <div style={{ display: "flex", height: "85vh", backgroundColor: "#f9fafb" }}>
//       <MessagingList chats={chats} onSelectChat={setSelectedChat} />
//       <ChatWindow chat={selectedChat} userData={userData} />
//     </div>
//   );
// }



// src/components/Messaging/MessagingPage.js
import React, { useState } from "react";
import MessagingList from "./MessagingList";
import ChatWindow from "./ChatWindow";

export default function MessagingPage({ userData }) {
    const [selectedChatId, setSelectedChatId] = useState(null);

    // ⭐️ ENHANCEMENT: Comprehensive Chat Data
    const initialChats = [
        { id: 1, name: "Alex Stone", avatarInitials: "AS", lastMessage: "Hey, how's it going?", timestamp: "10:30 AM" },
        { id: 2, name: "Maria Chen", avatarInitials: "MC", lastMessage: "Let’s catch up later!", timestamp: "9:45 AM" },
        { id: 3, name: "John Doe", avatarInitials: "JD", lastMessage: "Can you send me the report?", timestamp: "Yesterday" },
    ];
    
    // ⭐️ DYNAMIC STATE: Stores messages for all chats
    const [chatMessages, setChatMessages] = useState({
        1: [
            { senderId: userData.id, text: "Hi Alex, great to connect!", time: "10:25 AM" },
            { senderId: 1, text: "Hey, how's it going?", time: "10:30 AM" },
        ],
        2: [
            { senderId: userData.id, text: "Sure, let me know when you're free.", time: "9:40 AM" },
            { senderId: 2, text: "Let’s catch up later!", time: "9:45 AM" },
        ],
        3: [],
    });

    const chats = initialChats.map(chat => ({
        ...chat,
        // Calculate the actual current last message for display
        lastMessage: chatMessages[chat.id].length 
            ? chatMessages[chat.id][chatMessages[chat.id].length - 1].text 
            : chat.lastMessage,
    }));


    const selectedChat = chats.find(c => c.id === selectedChatId);

    const handleSend = (chatId, text) => {
        if (!text.trim()) return;
        
        const now = new Date();
        const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        const newMessage = { senderId: userData.id, text: text, time: timeString };
        
        setChatMessages(prev => ({
            ...prev,
            [chatId]: [...(prev[chatId] || []), newMessage],
        }));
    };

    return (
        <div style={{ display: "flex", height: "85vh", backgroundColor: "#f9fafb" }}>
            {/* Pass selectedChatId and the setter function */}
            <MessagingList 
                chats={chats} 
                onSelectChat={(chat) => setSelectedChatId(chat.id)} 
                selectedChatId={selectedChatId}
            />
            <ChatWindow 
                chat={selectedChat} 
                userData={userData} 
                messages={selectedChat ? chatMessages[selectedChat.id] : []}
                onSend={handleSend}
            />
        </div>
    );
}
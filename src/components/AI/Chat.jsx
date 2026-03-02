// // import React, { useState, useEffect, useRef } from 'react';
// // import { GoogleGenerativeAI } from '@google/generative-ai';
// // import ReactMarkdown from 'react-markdown';

// // // ----------------------------------------------------------------------
// // // 1. CONFIGURATION & INITIALIZATION
// // // ----------------------------------------------------------------------

// // // IMPORTANT: Replace YOUR_API_KEY_HERE with your actual key from Google AI Studio
// // // In a real project, use environment variables (e.g., import.meta.env.VITE_GEMINI_API_KEY)
// // // For this single-file example, we are using a direct string for simplicity.
// // const API_KEY = "AIzaSyBDNqBGpgQkhebgVAOtSVSeiZA2L1Ba4WM"; 
// // const ai = new GoogleGenerativeAI(API_KEY);
// // const model = "gemini-2.5-flash";

// // // Define the structure for a message
// // const initialMessages = [{
// //   id: Date.now(),
// //   text: "Hello! I'm a Gemini-powered chatbot. How can I help you today?",
// //   role: 'model'
// // }];

// // // ----------------------------------------------------------------------
// // // 2. STYLES (Inline CSS for Single Page)
// // // ----------------------------------------------------------------------
// // const styles = `
// // .chatbot-container {
// //     background-color: #ffffff;
// //     border-radius: 12px;
// //     box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
// //     width: 100%;
// //     max-width: 550px;
// //     height: 85vh;
// //     display: flex;
// //     flex-direction: column;
// //     overflow: hidden;
// //     margin: 20px auto;
// // }

// // h1 {
// //     font-size: 1.6rem;
// //     padding: 15px;
// //     margin: 0;
// //     text-align: center;
// //     border-bottom: 1px solid #e0e0e0;
// //     color: #4285F4; /* Google Blue */
// // }

// // /* Chat History Area */
// // .chat-history {
// //     flex-grow: 1;
// //     padding: 15px;
// //     overflow-y: auto;
// //     display: flex;
// //     flex-direction: column;
// // }

// // /* Scrollbar Style */
// // .chat-history::-webkit-scrollbar {
// //     width: 8px;
// // }
// // .chat-history::-webkit-scrollbar-thumb {
// //     background-color: #ccc;
// //     border-radius: 10px;
// // }

// // .message-bubble {
// //     max-width: 85%;
// //     margin: 8px 0;
// //     padding: 10px 15px;
// //     border-radius: 20px;
// //     line-height: 1.5;
// //     word-wrap: break-word;
// //     white-space: pre-wrap; /* Preserve newlines */
// // }

// // /* User Messages */
// // .message-bubble.user {
// //     align-self: flex-end;
// //     background-color: #4285F4; /* Google Blue */
// //     color: white;
// //     border-bottom-right-radius: 4px;
// // }

// // /* Model (Bot) Messages */
// // .message-bubble.model {
// //     align-self: flex-start;
// //     background-color: #f1f3f4; /* Light Gray */
// //     color: #333;
// //     border-bottom-left-radius: 4px;
// // }

// // /* Markdown Specific Adjustments (for model messages) */
// // .message-bubble.model p:first-child,
// // .message-bubble.model p:last-child {
// //     margin: 0; 
// // }
// // .message-bubble.model pre {
// //     background-color: #e8e8e8;
// //     padding: 10px;
// //     border-radius: 8px;
// //     overflow-x: auto;
// // }

// // /* Input Form */
// // .chat-input-form {
// //     display: flex;
// //     padding: 15px;
// //     border-top: 1px solid #e0e0e0;
// // }

// // .chat-input-form input {
// //     flex-grow: 1;
// //     padding: 10px 15px;
// //     border: 1px solid #ccc;
// //     border-radius: 20px;
// //     margin-right: 10px;
// //     font-size: 1rem;
// //     outline: none;
// //     transition: border-color 0.3s;
// // }

// // .chat-input-form input:focus {
// //     border-color: #4285F4;
// // }

// // .chat-input-form button {
// //     background-color: #4285F4;
// //     color: white;
// //     border: none;
// //     border-radius: 20px;
// //     padding: 10px 20px;
// //     cursor: pointer;
// //     font-size: 1rem;
// //     transition: background-color 0.3s;
// // }

// // .chat-input-form button:hover:not(:disabled) {
// //     background-color: #0c60c8;
// // }

// // .chat-input-form button:disabled {
// //     background-color: #a0c3f5;
// //     cursor: not-allowed;
// // }

// // /* Loading Indicator (Typing effect) */
// // .loading-indicator {
// //     display: flex;
// //     align-items: center;
// //     margin: 8px 0 8px 15px;
// // }

// // .dot {
// //     width: 8px;
// //     height: 8px;
// //     background-color: #999;
// //     border-radius: 50%;
// //     margin-right: 4px;
// //     animation: bounce 1.4s infinite ease-in-out both;
// // }

// // .dot:nth-child(1) { animation-delay: -0.32s; }
// // .dot:nth-child(2) { animation-delay: -0.16s; }
// // .dot:nth-child(3) { animation-delay: 0s; }

// // @keyframes bounce {
// //     0%, 80%, 100% { transform: scale(0); }
// //     40% { transform: scale(1); }
// // }
// // `;

// // // ----------------------------------------------------------------------
// // // 3. REACT COMPONENT
// // // ----------------------------------------------------------------------

// // function Chatbot() {
// //   const [messages, setMessages] = useState(initialMessages);
// //   const [input, setInput] = useState('');
// //   const [isLoading, setIsLoading] = useState(false);
// //   const chatRef = useRef(null);

// //   // Auto-scroll to the bottom on new message
// //   useEffect(() => {
// //     if (chatRef.current) {
// //       chatRef.current.scrollTop = chatRef.current.scrollHeight;
// //     }
// //   }, [messages]);

// //   const handleSend = async (e) => {
// //     e.preventDefault();
// //     if (!input.trim() || isLoading || !API_KEY || API_KEY === "YOUR_API_KEY_HERE") {
// //         if (!API_KEY || API_KEY === "YOUR_API_KEY_HERE") {
// //             alert("Please set your Gemini API Key in the code!");
// //         }
// //         return;
// //     }

// //     const userMessage = input.trim();
// //     setInput('');
// //     setIsLoading(true);

// //     // 1. Add user message
// //     setMessages(prev => [...prev, { id: Date.now(), text: userMessage, role: 'user' }]);
// //     // 2. Add temporary, empty model message (for streaming)
// //     setMessages(prev => [...prev, { id: Date.now() + 1, text: '', role: 'model' }]);

// //     try {
// //       // Create a new chat session to maintain conversation history
// //       const chat = ai.getGenerativeModel({ model: model }).startChat({
// //         // Pass the previous history to maintain context
// //         history: messages.map(msg => ({
// //           role: msg.role === 'model' ? 'model' : 'user',
// //           parts: [{ text: msg.text }]
// //         }))
// //       });

// //       const result = await chat.sendMessageStream({ message: userMessage });

// //       // Stream the response
// //       let fullResponse = '';
// //       for await (const chunk of result.stream) {
// //         const chunkText = chunk.text;
// //         fullResponse += chunkText;

// //         // Update the last (temporary) message with the new chunk
// //         setMessages(prev => {
// //           const lastIndex = prev.length - 1;
// //           const updatedMessages = [...prev];
// //           updatedMessages[lastIndex] = { ...updatedMessages[lastIndex], text: fullResponse };
// //           return updatedMessages;
// //         });
// //       }

// //     } catch (error) {
// //       console.error("Gemini API Error:", error);
// //       setMessages(prev => {
// //         const lastIndex = prev.length - 1;
// //         const updatedMessages = [...prev];
// //         updatedMessages[lastIndex] = { 
// //           ...updatedMessages[lastIndex], 
// //           text: "⚠️ **Error:** Sorry, I couldn't get a response. Please check your API key and network connection." 
// //         };
// //         return updatedMessages;
// //       });
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   return (
// //     <>
// //       {/* Inject the CSS styles into the DOM */}
// //       <style>{styles}</style> 
      
// //       <div className="chatbot-container">
// //         <h1>Gemini Chatbot Demo 🤖</h1>
        
// //         {/* Chat History Area */}
// //         <div className="chat-history" ref={chatRef}>
// //           {messages.map((msg, index) => (
// //             <div key={index} className={`message-bubble ${msg.role}`}>
// //               {msg.role === 'user' ? (
// //                 <p>{msg.text}</p>
// //               ) : (
// //                 // Use ReactMarkdown to render the model's response 
// //                 <ReactMarkdown>{msg.text}</ReactMarkdown>
// //               )}
// //             </div>
// //           ))}
          
// //           {/* Loading Indicator */}
// //           {isLoading && (
// //             <div className="loading-indicator">
// //               <div className="dot"></div>
// //               <div className="dot"></div>
// //               <div className="dot"></div>
// //             </div>
// //           )}
// //         </div>

// //         {/* Input Form */}
// //         <form className="chat-input-form" onSubmit={handleSend}>
// //           <input
// //             type="text"
// //             value={input}
// //             onChange={(e) => setInput(e.target.value)}
// //             placeholder={isLoading ? "Generating response..." : "Ask me anything..."}
// //             disabled={isLoading}
// //           />
// //           <button type="submit" disabled={isLoading || !input.trim()}>
// //             Send
// //           </button>
// //         </form>
// //       </div>
// //     </>
// //   );
// // }

// // export default Chatbot;



// import React, { useState, useEffect, useRef } from "react";
// import { Zap, Send, Loader2 } from "lucide-react";

// export default function AIChatbot() {
//   const [history, setHistory] = useState([]);
//   const [input, setInput] = useState("");
//   const [loading, setLoading] = useState(false);
//   const messagesEndRef = useRef(null);

//   // Pre-loaded knowledge base
//   const knowledgeBase = {
//     "resume": [
//       "*Resume Writing Tips:*",
//       "• Use action verbs like 'managed', 'created', 'improved', 'developed'",
//       "• Quantify achievements with numbers and percentages",
//       "• Keep resume to 1-2 pages maximum",
//       "• Use a clean, professional layout with consistent formatting",
//       "• Tailor your resume for each job application",
//       "• Include relevant keywords from job descriptions",
//       "• Proofread multiple times for spelling and grammar errors"
//     ],
//     "communication skills": [
//       "*Communication Skills Development:*",
//       "• Practice active listening - focus fully on the speaker",
//       "• Work on public speaking through practice and preparation",
//       "• Develop clear and concise writing skills",
//       "• Learn to give and receive constructive feedback",
//       "• Improve non-verbal communication (body language, eye contact)",
//       "• Adapt your communication style to different audiences",
//       "• Practice empathy and emotional intelligence"
//     ],
//     "technical skills": [
//       "*Technical Skills Enhancement:*",
//       "• Identify in-demand skills for your industry",
//       "• Take online courses (Coursera, Udemy, edX)",
//       "• Work on personal projects to build your portfolio",
//       "• Contribute to open-source projects",
//       "• Obtain relevant certifications",
//       "• Practice coding challenges on platforms like LeetCode",
//       "• Stay updated with industry trends and new technologies"
//     ],
//     "cover letter": [
//       "*Cover Letter Tips:*",
//       "• Address the hiring manager by name if possible",
//       "• Start with a strong opening paragraph",
//       "• Connect your skills to the job requirements",
//       "• Show enthusiasm for the company and role",
//       "• Keep it to one page maximum",
//       "• End with a call to action for an interview"
//     ],
//     "interview": [
//       "*Interview Preparation:*",
//       "• Research the company thoroughly",
//       "• Practice common interview questions",
//       "• Prepare examples using the STAR method (Situation, Task, Action, Result)",
//       "• Prepare thoughtful questions to ask the interviewer",
//       "• Dress appropriately for the company culture",
//       "• Follow up with a thank-you email within 24 hours"
//     ],
//     "career growth": [
//       "*Career Growth Strategies:*",
//       "• Set clear short-term and long-term career goals",
//       "• Seek out mentors in your field",
//       "• Attend industry conferences and networking events",
//       "• Take on challenging projects outside your comfort zone",
//       "• Regularly update your skills through continuous learning",
//       "• Build a strong professional network"
//     ]
//   };

//   // Default responses for general questions
//   const defaultResponses = [
//     "I'm here to help with career advice! Try asking about resume tips, communication skills, technical skills, interviews, or career growth.",
//     "I specialize in career coaching topics. You can ask me about improving your resume, developing communication skills, or enhancing technical abilities.",
//     "As your AI career coach, I can provide guidance on professional development. What specific area would you like to focus on?"
//   ];

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [history]);

//   const findBestResponse = (userInput) => {
//     const input = userInput.toLowerCase();
    
//     // Check for specific topics in the knowledge base
//     for (const [topic, responses] of Object.entries(knowledgeBase)) {
//       if (input.includes(topic)) {
//         return responses;
//       }
//     }

//     // Check for related keywords
//     if (input.includes("cv") || input.includes("application") || input.includes("apply")) {
//       return knowledgeBase["resume"];
//     } else if (input.includes("speak") || input.includes("talk") || input.includes("present")) {
//       return knowledgeBase["communication skills"];
//     } else if (input.includes("code") || input.includes("programming") || input.includes("software")) {
//       return knowledgeBase["technical skills"];
//     } else if (input.includes("interview") || input.includes("meeting")) {
//       return knowledgeBase["interview"];
//     } else if (input.includes("job") || input.includes("career") || input.includes("professional")) {
//       return [defaultResponses[0]];
//     }

//     // Return a random default response for unrelated questions
//     return [defaultResponses[Math.floor(Math.random() * defaultResponses.length)]];
//   };

//   const handleSend = async () => {
//     if (!input.trim()) return;
    
//     const userMessage = { role: "user", text: input.trim() };
//     setHistory((prev) => [...prev, userMessage]);
//     setInput("");
//     setLoading(true);

//     // Simulate API delay
//     setTimeout(() => {
//       const responses = findBestResponse(userMessage.text);
//       const aiReply = { role: "assistant", text: responses.join('\n') };
//       setHistory((prev) => [...prev, aiReply]);
//       setLoading(false);
//     }, 1000);
//   };

//   // Pre-populate with welcome message
//   useEffect(() => {
//     setHistory([
//       { 
//         role: "assistant", 
//         text: "Hello! I'm your AI Career Coach. I can help you with:\n\n• Resume writing and improvement\n• Communication skills development\n• Technical skills enhancement\n• Interview preparation\n• Cover letter writing\n• Career growth strategies\n\nWhat would you like to work on today?" 
//       }
//     ]);
//   }, []);

//   return (
//     <div
//       style={{
//         backgroundColor: "#fff",
//         borderRadius: "0.75rem",
//         boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
//         display: "flex",
//         flexDirection: "column",
//         height: "90vh",
//         maxWidth: "700px",
//         margin: "2rem auto",
//       }}
//     >
//       <h2
//         style={{
//           padding: "1rem",
//           borderBottom: "1px solid #E5E7EB",
//           fontWeight: "bold",
//           color: "#4F46E5",
//           display: "flex",
//           alignItems: "center",
//           margin: 0,
//         }}
//       >
//         <Zap
//           style={{
//             width: "1.5rem",
//             height: "1.5rem",
//             marginRight: "0.5rem",
//             color: "#F59E0B",
//           }}
//         />
//         AI Career Coach
//       </h2>

//       <div
//         style={{
//           flexGrow: 1,
//           padding: "1rem",
//           overflowY: "auto",
//           background: "#F9FAFB",
//         }}
//       >
//         {history.map((msg, i) => (
//           <div
//             key={i}
//             style={{
//               display: "flex",
//               justifyContent:
//                 msg.role === "user" ? "flex-end" : "flex-start",
//               marginBottom: "0.75rem",
//             }}
//           >
//             <div
//               style={{
//                 background:
//                   msg.role === "user" ? "#E0E7FF" : "#E5E7EB",
//                 color: "#1F2937",
//                 padding: "0.75rem 1rem",
//                 borderRadius: "1rem",
//                 maxWidth: "70%",
//                 fontSize: "0.95rem",
//                 lineHeight: "1.4",
//                 whiteSpace: "pre-wrap",
//               }}
//             >
//               {msg.text}
//             </div>
//           </div>
//         ))}

//         {loading && (
//           <div
//             style={{
//               display: "flex",
//               justifyContent: "flex-start",
//               marginBottom: "1rem",
//             }}
//           >
//             <div
//               style={{
//                 background: "#E5E7EB",
//                 padding: "0.75rem 1rem",
//                 borderRadius: "1rem",
//                 display: "flex",
//                 alignItems: "center",
//                 color: "#6B7280",
//               }}
//             >
//               <Loader2
//                 style={{
//                   width: "1rem",
//                   height: "1rem",
//                   marginRight: "0.5rem",
//                   animation: "spin 1s linear infinite",
//                 }}
//               />
//               Thinking...
//             </div>
//           </div>
//         )}
//         <div ref={messagesEndRef} />
//       </div>

//       <div
//         style={{
//           borderTop: "1px solid #E5E7EB",
//           padding: "1rem",
//           display: "flex",
//           gap: "0.5rem",
//         }}
//       >
//         <input
//           type="text"
//           placeholder="Ask about resume, skills, interviews..."
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           onKeyDown={(e) => e.key === "Enter" && handleSend()}
//           disabled={loading}
//           style={{
//             flexGrow: 1,
//             padding: "0.75rem 1rem",
//             borderRadius: "9999px",
//             border: "1px solid #D1D5DB",
//             fontSize: "1rem",
//             outline: "none",
//           }}
//         />
//         <button
//           onClick={handleSend}
//           disabled={loading || !input.trim()}
//           style={{
//             background: loading || !input.trim() ? "#9CA3AF" : "#4F46E5",
//             color: "#fff",
//             border: "none",
//             borderRadius: "9999px",
//             padding: "0.75rem 1.25rem",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             cursor: loading || !input.trim() ? "not-allowed" : "pointer",
//           }}
//         >
//           <Send style={{ width: "1.25rem", height: "1.25rem" }} />
//         </button>
//       </div>
//     </div>
//   );
// }










import React, { useState, useRef, useEffect } from "react";

export default function ChatBotPage() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat, loading]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = { sender: "user", text: message };
    setChat([...chat, userMessage]);
    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8003/api/generate/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();

      const botMessage = { sender: "bot", text: data.reply };
      setChat((prev) => [...prev, botMessage]);
    } catch (e) {
      setChat((prev) => [
        ...prev,
        { sender: "bot", text: "Error connecting to server. Please try again." },
      ]);
    }

    setLoading(false);
    setMessage("");
  };

  const formatBotMessage = (text) => {
    const lines = text.split('\n').filter(line => line.trim() !== "" && !line.includes('By following these tips'));
    
    return lines.map((line, idx) => {
      if (line.match(/^\d+\./)) {
        // This is a numbered line with bold text
        const content = line
          .replace(/^\d+\.\s*\*\*/, '') // Remove numbering and opening **
          .replace(/\*\*/, '') // Remove closing **
          .trim();
        
        // Split the content at the first colon to separate the bold part
        const colonIndex = content.indexOf(':');
        const boldPart = colonIndex !== -1 ? content.substring(0, colonIndex) : content;
        const restOfContent = colonIndex !== -1 ? content.substring(colonIndex) : '';
        
        return (
          <div key={idx} style={styles.botMessageLine}>
            <span style={styles.purpleBullet}>•</span>
            <span style={styles.botMessageContent}>
              <strong style={styles.boldText}>{boldPart}</strong>
              {restOfContent}
            </span>
          </div>
        );
      } else if (!line.match(/^By following/)) {
        // Regular line (not the conclusion)
        return (
          <div key={idx} style={styles.regularLine}>
            {line}
          </div>
        );
      }
      return null;
    }).filter(Boolean);
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.chatContainer}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.headerContent}>
            <div style={styles.botIcon}>
              <span style={styles.botIconText}>💼</span>
            </div>
            <div>
              <h1 style={styles.headerTitle}>LinkedIn Assistant</h1>
              <p style={styles.headerSubtitle}>Your professional career companion</p>
            </div>
          </div>
        </div>

        {/* Chat Area */}
        <div style={styles.chatArea}>
          {chat.length === 0 && (
            <div style={styles.welcomeMessage}>
              <div style={styles.welcomeIcon}>👋</div>
              <h3 style={styles.welcomeTitle}>Welcome to LinkedIn Assistant!</h3>
              <p style={styles.welcomeText}>
                I'm here to help you with LinkedIn optimization, profile tips, 
                networking strategies, and career advice.
              </p>
            </div>
          )}

          {chat.map((c, index) => (
            <div
              key={index}
              style={{
                ...styles.messageBubble,
                ...(c.sender === "user" ? styles.userMessage : styles.botMessage),
              }}
            >
              {c.sender === "bot" ? (
                <div style={styles.botMessageContent}>
                  <div style={styles.botAvatar}>🤖</div>
                  <div style={styles.botText}>
                    {formatBotMessage(c.text)}
                  </div>
                </div>
              ) : (
                <div style={styles.userMessageContent}>
                  <div style={styles.userText}>{c.text}</div>
                  <div style={styles.userAvatar}>👤</div>
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div style={styles.typingIndicator}>
              <div style={styles.botAvatar}>🤖</div>
              <div style={styles.typingDots}>
                <span style={{...styles.typingDot, animationDelay: "-0.32s"}}></span>
                <span style={{...styles.typingDot, animationDelay: "-0.16s"}}></span>
                <span style={styles.typingDot}></span>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div style={styles.inputContainer}>
          <div style={styles.inputArea}>
            <input
              type="text"
              placeholder="Ask about LinkedIn tips, profile optimization, networking..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              style={styles.input}
              onKeyPress={(e) => e.key === "Enter" && sendMessage()}
              disabled={loading}
            />
            <button 
              onClick={sendMessage} 
              style={{
                ...styles.button,
                ...(loading || !message.trim() ? styles.buttonDisabled : {})
              }}
              disabled={loading || !message.trim()}
            >
              <span style={styles.buttonText}>Send</span>
              <span style={styles.buttonIcon}>↑</span>
            </button>
          </div>
          <p style={styles.inputHint}>
            Press Enter to send • Shift + Enter for new line
          </p>
        </div>
      </div>

      <style>
        {`
          @keyframes fadeInUp {
            from { 
              opacity: 0; 
              transform: translateY(20px); 
            }
            to { 
              opacity: 1; 
              transform: translateY(0); 
            }
          }
          
          @keyframes typingBounce {
            0%, 60%, 100% { 
              transform: translateY(0); 
            }
            30% { 
              transform: translateY(-5px); 
            }
          }

          @keyframes pulse {
            0% { 
              box-shadow: 0 0 0 0 rgba(138, 43, 226, 0.4); 
            }
            70% { 
              box-shadow: 0 0 0 10px rgba(138, 43, 226, 0); 
            }
            100% { 
              box-shadow: 0 0 0 0 rgba(138, 43, 226, 0); 
            }
          }
        `}
      </style>
    </div>
  );
}

const styles = {
  pageContainer: {
    width: "100vw",
    height: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    padding: "20px",
    boxSizing: "border-box",
  },
  chatContainer: {
    width: "100%",
    maxWidth: "800px",
    height: "100%",
    maxHeight: "900px",
    backgroundColor: "white",
    borderRadius: "24px",
    display: "flex",
    flexDirection: "column",
    boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
    overflow: "hidden",
  },
  header: {
    background: "linear-gradient(135deg, #8a2be2 0%, #6a0dad 100%)",
    padding: "24px",
    color: "white",
  },
  headerContent: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },
  botIcon: {
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    backgroundColor: "rgba(255,255,255,0.2)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backdropFilter: "blur(10px)",
  },
  botIconText: {
    fontSize: "24px",
  },
  headerTitle: {
    margin: 0,
    fontSize: "24px",
    fontWeight: "700",
  },
  headerSubtitle: {
    margin: "4px 0 0 0",
    fontSize: "14px",
    opacity: 0.9,
    fontWeight: "400",
  },
  chatArea: {
    flex: 1,
    overflowY: "auto",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    backgroundColor: "#f8fafc",
  },
  welcomeMessage: {
    textAlign: "center",
    padding: "40px 20px",
    backgroundColor: "white",
    borderRadius: "16px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    animation: "fadeInUp 0.6s ease",
  },
  welcomeIcon: {
    fontSize: "48px",
    marginBottom: "16px",
  },
  welcomeTitle: {
    margin: "0 0 12px 0",
    color: "#2d3748",
    fontSize: "20px",
    fontWeight: "600",
  },
  welcomeText: {
    margin: 0,
    color: "#718096",
    fontSize: "14px",
    lineHeight: "1.5",
  },
  messageBubble: {
    maxWidth: "80%",
    animation: "fadeInUp 0.4s ease",
  },
  userMessage: {
    alignSelf: "flex-end",
  },
  botMessage: {
    alignSelf: "flex-start",
  },
  userMessageContent: {
    display: "flex",
    alignItems: "flex-end",
    gap: "8px",
  },
  botMessageContent: {
    display: "flex",
    alignItems: "flex-start",
    gap: "8px",
  },
  userText: {
    padding: "16px 20px",
    backgroundColor: "#8a2be2",
    color: "white",
    borderRadius: "18px 18px 4px 18px",
    fontSize: "14px",
    lineHeight: "1.4",
    boxShadow: "0 4px 12px rgba(138, 43, 226, 0.2)",
  },
  botText: {
    padding: "16px 20px",
    backgroundColor: "white",
    color: "#2d3748",
    borderRadius: "18px 18px 18px 4px",
    fontSize: "14px",
    lineHeight: "1.5",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    border: "1px solid #e2e8f0",
  },
  // New styles for formatted bot messages
  botMessageLine: {
    marginBottom: "12px",
    display: "flex",
    alignItems: "flex-start",
    gap: "8px",
    lineHeight: "1.5",
  },
  purpleBullet: {
    color: "#8a2be2",
    fontWeight: "bold",
    fontSize: "16px",
    flexShrink: 0,
    marginTop: "1px",
  },
  botMessageContent: {
    flex: 1,
    lineHeight: "1.5",
  },
  boldText: {
    color: "#2d3748",
    fontWeight: "600",
  },
  regularLine: {
    marginBottom: "8px",
    lineHeight: "1.5",
    color: "#4a5568",
  },
  userAvatar: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    backgroundColor: "#8a2be2",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    color: "white",
    flexShrink: 0,
  },
  botAvatar: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    backgroundColor: "#e9d8fd",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    color: "#6a0dad",
    flexShrink: 0,
  },
  typingIndicator: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    alignSelf: "flex-start",
  },
  typingDots: {
    display: "flex",
    gap: "4px",
    padding: "16px 20px",
    backgroundColor: "white",
    borderRadius: "18px 18px 18px 4px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },
  typingDot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    backgroundColor: "#a855f7",
    animation: "typingBounce 1.4s infinite ease-in-out",
  },
  inputContainer: {
    padding: "24px",
    backgroundColor: "white",
    borderTop: "1px solid #e2e8f0",
  },
  inputArea: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
  },
  input: {
    flex: 1,
    padding: "16px 20px",
    borderRadius: "12px",
    border: "2px solid #e2e8f0",
    fontSize: "14px",
    outline: "none",
    backgroundColor: "#f8fafc",
    transition: "all 0.2s ease",
  },
  button: {
    padding: "16px 24px",
    borderRadius: "12px",
    backgroundColor: "#8a2be2",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
    border: "none",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    transition: "all 0.2s ease",
    boxShadow: "0 4px 12px rgba(138, 43, 226, 0.3)",
  },
  buttonDisabled: {
    backgroundColor: "#cbd5e0",
    cursor: "not-allowed",
    transform: "none",
    boxShadow: "none",
  },
  buttonText: {
    fontSize: "14px",
  },
  buttonIcon: {
    fontSize: "16px",
  },
  inputHint: {
    margin: "8px 0 0 0",
    fontSize: "12px",
    color: "#718096",
    textAlign: "center",
  },
};
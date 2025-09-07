import { useState } from "react";
import { sendMessage } from "../api";

function Chat() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages(prev => [...prev, userMsg]);  // ✅ preserve previous messages
    setInput(""); // clear input right away for UX

    try {
      console.log("Sending message to backend:", input);
      const res = await sendMessage(input);
      console.log("Backend response:", res);

      const agentMsg = { sender: "agent", text: res.reply };
      setMessages(prev => [...prev, agentMsg]);
    } catch (error) {
      console.error("Error sending message:", error);
      const errorMsg = {
        sender: "agent",
        text: "Sorry, there was an error processing your message.",
      };
      setMessages(prev => [...prev, errorMsg]);
    }
  };

  return (
    <div className="chat-container">
      <div className="messages-container">
        {messages.length === 0 && (
          <div className="message agent">
            <span className="message-bubble">
              No messages yet. Send a message to start chatting!
            </span>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`message ${m.sender}`}>
            <span className="message-bubble">{m.text}</span>
          </div>
        ))}
      </div>
      <div className="input-container">
        <input
          className="input-field"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type a message..."
          onKeyDown={e => e.key === "Enter" && handleSend()} // ✅ use onKeyDown instead of onKeyPress (deprecated)
        />
        <button className="send-button" onClick={handleSend}>
          Send
        </button>
      </div>
    </div>
  );
}

export default Chat;

// import { useState } from "react";
// import { sendMessage } from "../api";

// function Chat() {
//   const [input, setInput] = useState("");
//   const [messages, setMessages] = useState([]);

//   const handleSend = async () => {
//     if (!input.trim()) return;
//     const userMsg = { sender: "user", text: input };
//     setMessages(prev => [...prev, userMsg]);
//     setInput("");

//     try {
//       const res = await sendMessage(input);
//       const agentMsg = { sender: "agent", text: res.reply };
//       setMessages(prev => [...prev, agentMsg]);
//     } catch (error) {
//       const errorMsg = {
//         sender: "agent",
//         text: "Sorry, there was an error processing your message.",
//       };
//       setMessages(prev => [...prev, errorMsg]);
//     }
//   };

//   return (
//     <div
//       style={{
//         display: "flex",
//         flexDirection: "column",
//         height: "100%",
//       }}
//     >
//       {/* Messages */}
//       <div
//         style={{
//           flex: 1,
//           padding: "10px",
//           overflowY: messages.length > 0 ? "auto" : "hidden",
//         }}
//       >
//         {messages.length === 0 && (
//           <div className="message agent">
//             <span className="message-bubble">
//               No messages yet. Send a message to start chatting!
//             </span>
//           </div>
//         )}
//         {messages.map((m, i) => (
//           <div
//             key={i}
//             className={`message ${m.sender}`}
//             style={{
//               marginBottom: "8px",
//               textAlign: m.sender === "user" ? "right" : "left",
//             }}
//           >
//             <span
//               style={{
//                 display: "inline-block",
//                 padding: "8px 12px",
//                 borderRadius: "12px",
//                 backgroundColor: m.sender === "user" ? "#007bff" : "#eaeaea",
//                 color: m.sender === "user" ? "white" : "black",
//               }}
//             >
//               {m.text}
//             </span>
//           </div>
//         ))}
//       </div>

//       {/* Input */}
//       <div
//         style={{
//           display: "flex",
//           padding: "8px",
//           borderTop: "1px solid #ddd",
//         }}
//       >
//         <input
//           value={input}
//           onChange={e => setInput(e.target.value)}
//           placeholder="Type a message..."
//           onKeyDown={e => e.key === "Enter" && handleSend()}
//           style={{
//             flex: 1,
//             padding: "8px",
//             border: "1px solid #ccc",
//             borderRadius: "20px",
//             outline: "none",
//           }}
//         />
//         <button
//           onClick={handleSend}
//           style={{
//             marginLeft: "8px",
//             background: "#007bff",
//             border: "none",
//             borderRadius: "50%",
//             width: "40px",
//             height: "40px",
//             cursor: "pointer",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             color: "white",
//             fontSize: "18px",
//           }}
//         >
//           ▶
//         </button>
//       </div>
//     </div>
//   );
// }

// export default Chat;

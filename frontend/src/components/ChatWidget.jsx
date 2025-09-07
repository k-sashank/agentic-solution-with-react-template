import { useState, useMemo } from "react";
import Chat from "./Chat";

// ChatWidget supports two modes:
// - mode="floating" (default): launcher button in the corner that opens a floating panel
// - mode="inline": renders an inline, two-column layout with space for extra widgets via children
function ChatWidget({
  mode = "floating",
  initialOpen = false,
  title = "Chat with Agent",
  position = "bottom-right", // only for floating mode
  children,
}) {
  const [isOpen, setIsOpen] = useState(initialOpen);

  const cornerStyle = useMemo(() => {
    const base = { position: "fixed" };
    if (position === "bottom-left") return { ...base, bottom: "20px", left: "20px" };
    if (position === "top-right") return { ...base, top: "20px", right: "20px" };
    if (position === "top-left") return { ...base, top: "20px", left: "20px" };
    return { ...base, bottom: "20px", right: "20px" }; // bottom-right
  }, [position]);

  // Inline layout with space for more widgets
  if (mode === "inline") {
    return (
      <div style={{ display: "flex", gap: "12px", width: "100%" }}>
        <div
          style={{
            flex: 1,
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            border: "1px solid #ddd",
            borderRadius: "10px",
            overflow: "hidden",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <div
            style={{
              backgroundColor: "#007bff",
              color: "white",
              padding: "10px 12px",
              fontWeight: "bold",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span>{title}</span>
          </div>
          <div style={{ flex: 1, minHeight: 320, display: "flex" }}>
            <Chat />
          </div>
        </div>

        <div
          style={{
            width: 320,
            minWidth: 280,
            maxWidth: 420,
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "10px",
            backgroundColor: "#fff",
            boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          }}
        >
          {children ?? (
            <div style={{ color: "#666", fontSize: 14 }}>
              Add widgets here via children.
            </div>
          )}
        </div>
      </div>
    );
  }

  // Floating mode
  return (
    <div>
      <button
        onClick={() => setIsOpen(true)}
        style={{
          ...cornerStyle,
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          cursor: "pointer",
          boxShadow: isOpen
            ? "0 14px 24px rgba(0,0,0,0.3), 0 6px 12px rgba(0,0,0,0.15)"
            : "0 4px 6px rgba(0,0,0,0.2)",
          fontSize: "20px",
          zIndex: 1001,
          transition: "box-shadow 0.2s ease",
        }}
        aria-label="Open chat"
        aria-pressed={isOpen}
      >
        💬
      </button>

      {isOpen && (
        <div
          style={{
            position: "fixed",
            bottom: cornerStyle.bottom ? "88px" : undefined,
            top: cornerStyle.top ? (cornerStyle.top === "20px" ? "88px" : cornerStyle.top) : undefined,
            right: cornerStyle.right,
            left: cornerStyle.left,
            width: "420px",
            maxWidth: "94vw",
            height: "520px",
            maxHeight: "80vh",
            backgroundColor: "white",
            border: "1px solid #ddd",
            borderRadius: "12px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            zIndex: 1000,
          }}
          role="dialog"
          aria-label={title}
        >
          <div
            style={{
              backgroundColor: "#007bff",
              color: "white",
              padding: "10px 12px",
              fontWeight: "bold",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>{title}</span>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: "transparent",
                border: "none",
                color: "white",
                fontSize: "16px",
                cursor: "pointer",
              }}
              aria-label="Close chat"
            >
              ✖
            </button>
          </div>

          {/* Single-pane body: chat only */}
          <div style={{ flex: 1, display: "flex", minHeight: 0 }} className="chat-window-scope">
            {/* Scoped CSS to restyle the send button as a play button without editing Chat.jsx */}
            <style>{`
              .chat-window-scope .chat-container {
                display: flex;
                flex-direction: column;
                height: 100%;
                max-width: none;
                background: transparent;
                box-shadow: none;
                border-radius: 0;
                padding: 12px;
              }
              .chat-window-scope .messages-container {
                flex: 1;
                height: auto;
                min-height: 0;
                margin-bottom: 8px;
              }
              .chat-window-scope .input-container {
                align-items: center;
                padding-bottom: 0;
              }
              .chat-window-scope .send-button { 
                border-radius: 50%; 
                width: 40px; 
                height: 40px; 
                padding: 0; 
                display: inline-flex; 
                align-items: center; 
                justify-content: center; 
                font-size: 0; 
              }
              .chat-window-scope .send-button::after { 
                content: '▶'; 
                font-size: 18px; 
                line-height: 1; 
              }
            `}</style>
            <Chat />
          </div>
        </div>
      )}
    </div>
  );
}

export default ChatWidget;

// import { useState } from "react";
// import Chat from "./Chat";

// function ChatWidget() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isTyping, setIsTyping] = useState(false);

//   return (
//     <div>
//       {/* Floating Chat Button */}
//       {!isOpen && (
//         <button
//           onClick={() => setIsOpen(true)}
//           style={{
//             position: "fixed",
//             bottom: "20px",
//             right: "20px",
//             width: "60px",
//             height: "60px",
//             borderRadius: "50%",
//             backgroundColor: "#007bff",
//             color: "white",
//             border: "none",
//             cursor: "pointer",
//             boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
//             fontSize: "20px",
//           }}
//         >
//           💬
//         </button>
//       )}

//       {/* Chat Window */}
//       {isOpen && (
//         <>
//           <div
//             style={{
//               position: "fixed",
//               bottom: "80px",
//               right: "20px",
//               width: "320px",
//               height: "420px",
//               backgroundColor: "white",
//               border: "1px solid #ddd",
//               borderRadius: "10px",
//               boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
//               display: "flex",
//               flexDirection: "column",
//               overflow: "hidden",
//             }}
//           >
//             {/* Chat Header */}
//             <div
//               style={{
//                 backgroundColor: "#007bff",
//                 color: "white",
//                 padding: "10px",
//                 fontWeight: "bold",
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//               }}
//             >
//               Chatbot
//               <button
//                 onClick={() => setIsOpen(false)}
//                 style={{
//                   background: "transparent",
//                   border: "none",
//                   color: "white",
//                   fontSize: "16px",
//                   cursor: "pointer",
//                 }}
//               >
//                 ✖
//               </button>
//             </div>

//             {/* Chat Body */}
//             <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
//               <Chat setIsTyping={setIsTyping} />
//             </div>
//           </div>

//           {/* Typing Indicator */}
//           {isTyping && (
//             <div
//               style={{
//                 position: "fixed",
//                 bottom: "50px",
//                 right: "40px",
//                 backgroundColor: "white",
//                 border: "1px solid #ddd",
//                 borderRadius: "20px",
//                 padding: "5px 12px",
//                 fontSize: "14px",
//                 boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
//                 display: "flex",
//                 alignItems: "center",
//                 gap: "6px",
//               }}
//             >
//               <img
//                 src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
//                 alt="user"
//                 style={{ width: "20px", height: "20px", borderRadius: "50%" }}
//               />
//               <span>Typing...</span>
//             </div>
//           )}
//         </>
//       )}
//     </div>
//   );
// }

// export default ChatWidget;


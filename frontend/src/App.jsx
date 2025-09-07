// import { useState } from "react";
// import Chat from "./components/Chat";

// function App() {
//   return (
//     <div>
//       <Chat />
//     </div>
//   );
// }

// export default App;
import Chat from "./components/Chat";
import ChatWidget from "./components/ChatWidget";

function App() {
  return (
    <div>
      {/* Your dummy useful React components */}
      <h1>Welcome to My Website</h1>
      <p>This is some placeholder content.</p>

      {/* Floating chatbot */}
      <ChatWidget />
    </div>
  );
}

export default App;
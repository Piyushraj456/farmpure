// // src/components/FarmpureAssistant.jsx
// import React, { useState } from "react";
// import { openai } from "../openaiConfig";

// const FarmpureAssistant = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [messages, setMessages] = useState([]);
//   const [newMessage, setNewMessage] = useState("");
//   const [isLoading, setIsLoading] = useState(false);

//   const toggleChat = () => setIsOpen(!isOpen);

//   const sendMessage = async () => {
//     if (!newMessage.trim()) return;

//     const userMessage = { sender: "user", text: newMessage };
//     setMessages((prev) => [...prev, userMessage]);
//     setNewMessage("");

//     setIsLoading(true);
//     try {
//       const response = await openai.createChatCompletion({
//         model: "gpt-3.5-turbo",
//         messages: [
//           { role: "system", content: "You are a helpful assistant for organic farming." },
//           ...messages.map((msg) => ({ role: msg.sender === "user" ? "user" : "assistant", content: msg.text })),
//           { role: "user", content: newMessage },
//         ],
//       });

//       const botReply = response.data.choices[0].message.content;
//       setMessages((prev) => [...prev, { sender: "bot", text: botReply }]);
//     } catch (error) {
//       console.error("Error communicating with OpenAI API:", error);
//       setMessages((prev) => [...prev, { sender: "bot", text: "Sorry, something went wrong. Please try again." }]);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="fixed bottom-4 right-4 z-50">
//       <button
//         onClick={toggleChat}
//         className="bg-green-600 text-white p-4 rounded-full shadow-md hover:bg-green-700"
//       >
//         {isOpen ? "Close" : "Chat"}
//       </button>

//       {isOpen && (
//         <div className="w-80 bg-white border border-gray-300 rounded-lg shadow-lg">
//           <div className="p-4 bg-green-500 text-white rounded-t-lg">
//             <h2 className="text-lg font-semibold">Farmpure Assistant</h2>
//             <p className="text-sm">Ask me anything about organic farming!</p>
//           </div>
//           <div className="p-4 h-64 overflow-y-auto">
//             {messages.map((msg, index) => (
//               <div
//                 key={index}
//                 className={`mb-2 ${msg.sender === "user" ? "text-right" : "text-left"}`}
//               >
//                 <span
//                   className={`inline-block px-3 py-2 rounded-lg ${
//                     msg.sender === "user" ? "bg-green-500 text-white" : "bg-gray-200 text-black"
//                   }`}
//                 >
//                   {msg.text}
//                 </span>
//               </div>
//             ))}
//             {isLoading && <p className="text-sm text-gray-500">Typing...</p>}
//           </div>
//           <div className="p-2 border-t">
//             <input
//               type="text"
//               placeholder="Type a message..."
//               value={newMessage}
//               onChange={(e) => setNewMessage(e.target.value)}
//               className="w-full px-3 py-2 border rounded-md focus:outline-none"
//             />
//             <button
//               onClick={sendMessage}
//               className="mt-2 w-full bg-green-500 text-white py-2 rounded-md"
//             >
//               Send
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default FarmpureAssistant;

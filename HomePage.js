
import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const [chatMessages, setChatMessages] = useState([
    { sender: "John Doe", text: "Hello, I need some help", time: "12:30 PM" },
    { sender: "Admin", text: "Hello! How can I assist you?", time: "12:32 PM" },
  ]);
  const [inputMessage, setInputMessage] = useState("");

  const handleSend = () => {
    if (inputMessage.trim() === "") return;
    setChatMessages([
      ...chatMessages,
      { sender: "Admin", text: inputMessage, time: new Date().toLocaleTimeString() },
    ]);
    setInputMessage("");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-4xl font-bold text-cyan-400 mb-6">Cyber Cafe Help Line</h1>

      {/* Welcome Section */}
      <Card className="bg-gray-800 text-white mb-6">
        <CardContent>
          <h2 className="text-2xl font-semibold mb-2">Welcome to Cyber Cafe Help Line</h2>
          <p>
            We provide a range of computer and internet services to meet your needs. Connect
            with us for reliable and efficient solutions.
          </p>
        </CardContent>
      </Card>

      {/* Rate List */}
      <Card className="bg-gray-800 text-white mb-6">
        <CardContent>
          <h2 className="text-2xl font-semibold mb-2">Rate List</h2>
          <table className="w-full text-left">
            <thead>
              <tr>
                <th className="py-2">Service</th>
                <th className="py-2">Price</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-2">Browsing</td>
                <td className="py-2">₹80/hour</td>
              </tr>
              <tr>
                <td className="py-2">Print (per page)</td>
                <td className="py-2">₹5/page</td>
              </tr>
              <tr>
                <td className="py-2">Scan</td>
                <td className="py-2">₹10 each</td>
              </tr>
              <tr>
                <td className="py-2">Lamination</td>
                <td className="py-2">₹20 each</td>
              </tr>
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Contact Section */}
      <Card className="bg-gray-800 text-white mb-6">
        <CardContent>
          <h2 className="text-2xl font-semibold mb-2">Contact</h2>
          <p>📞 7814903334</p>
          <p>✉️ jaidiyakingak47@gmail.com</p>
        </CardContent>
      </Card>

      {/* Chat Section */}
      <Card className="bg-gray-800 text-white">
        <CardContent>
          <h2 className="text-2xl font-semibold mb-4">Chat</h2>
          <div className="h-64 overflow-y-auto bg-gray-700 rounded p-4 mb-2">
            {chatMessages.map((msg, index) => (
              <div key={index} className={`mb-2 ${msg.sender === "Admin" ? "text-right" : "text-left"}`}>
                <p className="text-sm">{msg.text}</p>
                <span className="text-xs text-gray-400">{msg.time}</span>
              </div>
            ))}
          </div>
          <div className="flex">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-grow rounded-l px-4 py-2 bg-gray-600 text-white"
            />
            <Button onClick={handleSend} className="rounded-r bg-cyan-500 text-white px-4">
              Send
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

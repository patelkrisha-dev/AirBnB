
import React, { useState, useEffect } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  Search,
  Send,
  MessageCircle,
  User
} from "lucide-react";

function Messages() {

  // Sample conversations
  const [chats] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      trip: "Goa Trip",
      avatar: "R",
      online: true
    },
    {
      id: 2,
      name: "Priya Patel",
      trip: "Manali Trip",
      avatar: "P",
      online: true
    },
    {
      id: 3,
      name: "Amit Shah",
      trip: "Bali Trip",
      avatar: "A",
      online: false
    }
  ]);

  // Selected conversation
  const [selectedChat, setSelectedChat] = useState(1);

  // Search conversations
  const [search, setSearch] = useState("");

  // Message input
  const [message, setMessage] = useState("");

  // Load saved messages
  const [allMessages, setAllMessages] = useState(() => {
    return JSON.parse(localStorage.getItem("chatMessages") || "{}");
  });

  // Save messages
  useEffect(() => {
    localStorage.setItem("chatMessages", JSON.stringify(allMessages));
  }, [allMessages]);

  // Get selected chat details
  const currentChat = chats.find((chat) => {
    return chat.id === selectedChat;
  });

  // Get selected chat messages
  const currentMessages = allMessages[selectedChat] || [];

  // Search chat names
  const filteredChats = chats.filter((chat) => {
    return (
      chat.name.toLowerCase().includes(search.toLowerCase()) ||
      chat.trip.toLowerCase().includes(search.toLowerCase())
    );
  });

  // Send message
  function sendMessage(event) {

    event.preventDefault();

    if (message.trim() === "") {
      return;
    }

    const newMessage = {
      id: Date.now(),
      sender: "You",
      text: message.trim(),
      time: new Date().toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit"
      })
    };

    setAllMessages({
      ...allMessages,
      [selectedChat]: [
        ...currentMessages,
        newMessage
      ]
    });

    setMessage("");
  }

  return (

    <div className="main-container">

      <Sidebar />

      <div className="messages-page">

        <Navbar />

        {/* Heading */}
        <div className="messages-heading">

          <h1>Messages 💬</h1>

          <p>Connect with your travel friends.</p>

        </div>

        {/* Chat Container */}
        <div className="chat-container">

          {/* Left Chat List */}
          <div className="chat-list">

            <div className="chat-list-heading">
              <h3>Conversations</h3>
              <MessageCircle size={20} />
            </div>

            {/* Search */}
            <div className="chat-search">

              <Search size={18} />

              <input
                type="text"
                placeholder="Search people..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

            </div>

            {/* Conversations */}
            <div className="conversation-list">

              {filteredChats.length > 0 ? (

                filteredChats.map((chat) => (

                  <button
                    className={`conversation-item ${
                      selectedChat === chat.id ? "selected-chat" : ""
                    }`}
                    key={chat.id}
                    onClick={() => setSelectedChat(chat.id)}
                  >

                    <div className="chat-avatar">
                      {chat.avatar}

                      {chat.online && (
                        <span className="online-dot"></span>
                      )}
                    </div>

                    <div className="conversation-info">

                      <h4>{chat.name}</h4>

                      <p>{chat.trip}</p>

                    </div>

                  </button>

                ))

              ) : (

                <p className="no-chats">
                  No conversations found.
                </p>

              )}

            </div>

          </div>

          {/* Right Chat Area */}
          <div className="chat-area">

            {currentChat && (

              <>

                {/* Chat Header */}
                <div className="chat-header">

                  <div className="chat-avatar">
                    {currentChat.avatar}
                  </div>

                  <div>
                    <h3>{currentChat.name}</h3>

                    <p>
                      {currentChat.online ? "Online" : "Offline"}
                    </p>
                  </div>

                </div>

                {/* Messages */}
                <div className="chat-messages">

                  {currentMessages.length > 0 ? (

                    currentMessages.map((item) => (

                      <div
                        className={`message-row ${
                          item.sender === "You" ? "my-message" : ""
                        }`}
                        key={item.id}
                      >

                        <div className="message-bubble">

                          <p>{item.text}</p>

                          <span>{item.time}</span>

                        </div>

                      </div>

                    ))

                  ) : (

                    <div className="empty-chat">

                      <MessageCircle size={45} />

                      <h3>Start a Conversation</h3>

                      <p>
                        Send a message to {currentChat.name}.
                      </p>

                    </div>

                  )}

                </div>

                {/* Message Input */}
                <form
                  className="message-input-area"
                  onSubmit={sendMessage}
                >

                  <input
                    type="text"
                    placeholder="Type your message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />

                  <button type="submit">
                    <Send size={19} />
                  </button>

                </form>

              </>

            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Messages;

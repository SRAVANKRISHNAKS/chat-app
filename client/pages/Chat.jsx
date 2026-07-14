import { useContext, useEffect, useState } from "react";
import API from "../services/api.js";
import socket from '../src/socket.js';

export default function Chat () {

  const [ users, setUsers ] = useState([]);
  const [ messages, setMessages ] = useState([]);
  const [ message, setMessage ] = useState("");
  const [ typing, setTyping ] = useState(false);

  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (user) {
      socket.emit("join", user._id);
    }
  }, [user]);

  useEffect(() => {
    socket.on("receiveMessage", (newMessage) => {
      setMessages((prev) => [ ...prev, newMessage ]);
    });
    return () => {
      socket.off("receiveMessage");
    };
  }, []);

  useEffect(() => {
    socket.on("userOnline", (userId) => {
      console.log(userId,'is online')
    });
    return () => {
      socket.off("userOnline");
    }
  }, []);

  useEffect(() => {
    socket.on("typing", () => {
      setTyping(true);
      setTimeout(() => {
        setTyping(false);
      }, 1500);
    });
    return () => {
      socket.off("typing");
    }
  }, []);

  const getUsers = async () => {
    const res = await API.get("/auth/users");

    setUsers(res.data);
  }

  const getMessages = async (userId) => {
    const res = API.get(`/messages/${userId}`);

    setMessages(res.data);
  }

  const sendMessage = async (userId) => {
    await API.post('/messages', {
      receiver: selectedUser,
      text: message
    });

    const handleSend = async (e) => {
      e.preventDefault();

      const res = await API.post('/messages', {
        receiver: selectedUser._id,
        text: message
      });

      socket.emit("sendMessage",{
        receiverId: selectedUser._id,
        message: res.data
      });

      setMessages([
        ...messages,
        res.data
      ]);
      setMessage("");
    }
  }

  return (
    <div className="container-fluid">
      <div
      className="row"
      style={{ height: "100vh" }}
      >
        {/* Sidebar */}
        <div className="col-3 border-end">
          <h4 className="mt-3">
            Chats
          </h4>
          {
            users.map((user) => (
              <div
                key={user._id}
                className="
                p-3
                border-bottom
                cursor-pointer
                "
              >
                {user.username}
              </div>
            ))
          }
        </div>
        {/* Chat Area */}
        <div className="col-9 d-flex flex-column">
          {/* Messages */}
          <div
          className="flex-grow-1 p-3"
          style={{
            overflowY:"auto"
          }}
          >
            {
              messages.map((msg) => (
                <div
                  key={msg._id}
                  className={`
                  d-flex
                  ${
                    msg.sender === "me"
                    ? "justify-content-end"
                    : "justify-content-start"
                  }
                  mb-3
                  `}
                >
                  <div
                    className="p-2 border rounded"
                  >
                    {msg.text}
                  </div>
                </div>
              ))
            }
          </div>
          {/* Input */}
          <form
          className="p-3 border-top"
          >
            <div className="d-flex">
              {
                typing &&
                <p className="text-muted">
                  Typing...
                </p>
              }

              <input
                type="text"
                className="form-control"
                placeholder="Type a message..."
                value={message}
                onChange={(e)=>{
                  setMessage(e.target.value);
                  socket.emit("typing", selectedUser._id);
                }}
              />
              <button
                className="btn btn-primary ms-2"
                onClick={sendMessage}
              >
                Send
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
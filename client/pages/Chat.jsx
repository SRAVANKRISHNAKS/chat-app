import { useContext, useEffect, useState } from "react";
import API from "../services/api.js";
import socket from '../src/socket.js';
import AuthContext from "../context/AuthContext.jsx";

export default function Chat () {

  const [ users, setUsers ] = useState([]);
  const [ messages, setMessages ] = useState([]);
  const [ message, setMessage ] = useState("");
  const [ typing, setTyping ] = useState(false);

  const { user } = useContext(AuthContext);
  const [ selectedUser, setSelectedUser ] = useState(null);

  useEffect(() => {
    getUsers();
  }, []);

  useEffect(() => {
    if (user) {
      socket.emit("join", user._id);
    }
  }, [user]);

  useEffect(() => {

    const handleReceiveMessage = (newMessage) => {

      const senderId = newMessage.sender?._id || newMessage.sender;

      if (
        selectedUser &&
        String(senderId) === String(selectedUser._id)
      ) {
        setMessages((prev) => [...prev, newMessage]);
      }

    };

    socket.on("receiveMessage", handleReceiveMessage);

    return () => {
      socket.off("receiveMessage", handleReceiveMessage);
    };

  }, [selectedUser]);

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
    try {

      const res = await API.get("/auth/users");

      setUsers(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  const getMessages = async (userId) => {
    try {
      const res = await API.get(`/messages/${userId}`);

      setMessages(res.data);
    } catch (error) {
      console.log(error)
    }
  }

  const handleSend = async (e) => {
    e.preventDefault();

    if (!selectedUser || !message.trim()) {
      return;
    }

    try {
      const res = await API.post('/messages', {
        receiver: selectedUser._id,
        text: message.trim()
      });

      socket.emit("sendMessage", {
        receiverId: selectedUser._id,
        message: res.data
      });

      setMessages((prev) => [
        ...prev,
        res.data
      ]);

      setMessage("");

    } catch (error) {
      console.log(error);
    }
  };

  return (
  <div className="container-fluid p-0">
    <div
      className="row g-0"
      style={{ height: "100vh" }}
    >
      <div className="col-12 col-md-3 border-end bg-light">
        <div className="p-3 border-bottom bg-white">
          <h4 className="fw-bold mb-0">
            💬 Chats
          </h4>
        </div>
        <div>
          {users.map((user) => (
            <div
              key={user._id}
              className={`p-3 border-bottom ${
                selectedUser?._id === user._id
                  ? "bg-primary text-white"
                  : "bg-white"
              }`}
              style={{ cursor: "pointer" }}
              onClick={() => {
                setSelectedUser(user);
                getMessages(user._id);
              }}
            >
              <div className="d-flex align-items-center">
                <div
                  className={`rounded-circle d-flex align-items-center justify-content-center me-3 ${
                    selectedUser?._id === user._id
                      ? "bg-white text-primary"
                      : "bg-primary text-white"
                  }`}
                  style={{
                    width: "40px",
                    height: "40px"
                  }}
                >
                  {user.username
                    ?.charAt(0)
                    .toUpperCase()}
                </div>
                <div>
                  <div className="fw-semibold">
                    {user.username}
                  </div>
                  <small
                    className={
                      selectedUser?._id === user._id
                        ? "text-white-50"
                        : "text-muted"
                    }
                  >
                    Online
                  </small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="col-12 col-md-9 d-flex flex-column">
        <div className="p-3 border-bottom bg-white">
          <div className="d-flex align-items-center">
            <div
              className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-3"
              style={{
                width: "42px",
                height: "42px"
              }}
            >
              {selectedUser?.username
                ?.charAt(0)
                .toUpperCase()}
            </div>

            <div>
              <h5 className="mb-0 fw-semibold">
                {selectedUser?.username || "Select a chat"}
              </h5>

              {selectedUser && (
                <small className="text-success">
                  ● Online
                </small>
              )}
            </div>
          </div>
        </div>
        <div
          className="flex-grow-1 p-4"
          style={{
            overflowY: "auto",
            backgroundColor: "#f5f7fb"
          }}
        >
          {messages.length === 0 ? (
            <div className="h-100 d-flex align-items-center justify-content-center">
              <div className="text-center text-muted">
                <div style={{ fontSize: "45px" }}>
                  💬
                </div>

                <h5 className="mt-2">
                  No messages yet
                </h5>

                <p className="mb-0">
                  Start a conversation!
                </p>
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg._id}
                className={`d-flex mb-3 ${
                  msg.sender?._id === user._id
                    ? "justify-content-end"
                    : "justify-content-start"
                }`}
              >
                <div
                  className={`px-3 py-2 rounded-4 shadow-sm ${
                    msg.sender === user._id
                      ? "bg-primary text-white"
                      : "bg-white"
                  }`}
                  style={{
                    maxWidth: "70%"
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))
          )}
        </div>
        <form
          className="p-3 border-top bg-white"
          onSubmit={handleSend}
        >
          {typing && (
            <div className="text-muted small mb-2">
              Typing...
            </div>
          )}

          <div className="d-flex">

            <input
              type="text"
              className="form-control"
              placeholder="Type a message..."
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (selectedUser) {
                  socket.emit(
                    "typing",
                    selectedUser._id
                  );
                }
              }}
            />

            <button
              type="submit"
              className="btn btn-primary ms-2 px-4"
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
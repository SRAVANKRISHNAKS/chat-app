import { useContext } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import ProtectedRoute from "../components/ProtectedRoute";
import Chat from "../pages/Chat";
import { ToastContainer } from 'react-toastify';
import AuthContext from "../context/AuthContext";


function App() {
  const { user } = useContext(AuthContext);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Register />} />
          <Route path="/chat" element={
            <ProtectedRoute user = { user }>
              <Chat />
            </ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>

      <ToastContainer
        position="top-right"
        autoClose={3000}
      ></ToastContainer>
    </>
  )
}

export default App;

import { createContext } from "react";
import API from "../services/api.js";
import { useState } from "react";
import { useEffect } from "react";
import { toast } from "react-toastify";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [ user, setUser ] = useState(null);

  useEffect(() => {
    const getProfile = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        toast.error('No token');
        return
      }

      try {
        const res = await API.get('/auth/profile');

        setUser(res.data);
      } catch (error) {
        toast.error(
          error?.response?.data?.message || 'An error occured'
        )
        localStorage.removeItem("token");
      }
    }
    getProfile();
  }, []);

  

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      { children }
    </AuthContext.Provider>
  )
}
export default AuthContext;
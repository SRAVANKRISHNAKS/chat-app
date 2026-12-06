import { useContext, useState } from "react";
import API from "../services/api";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

function Login () {
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);
  const [ form, setForm ] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form, 
      [ e.target.name ]: e.target.value
    });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', form);
      localStorage.setItem("token", res.data.token);
      setUser(res.data.user);
      toast.success('Login successful')
      navigate('/chat');
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
        'Login failed'
      );
    }
  }
  return (
    <div style={{
      width: "35%",
      textAlign: "center",
      border: "1px solid lightgray",
      borderRadius: "10px",
      padding: "30px 50px",
      margin: "5rem auto 0"
    }}>
      <div>
        <h2 className="fw-bold mb-2">
          Welcome Back
        </h2>

        <p className="text-muted mb-0">
          Login to your account
        </p>
      </div>

      <form onSubmit={handleSubmit}>

        <div className="mb-3">
          <label className="form-label fw-semibold">
            Email
          </label>

          <input
            type="email"
            name="email"
            className="form-control"
            value={form.email}
            placeholder="Enter your email"
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-4">
          <label className="form-label fw-semibold">
            Password
          </label>

          <input
            type="password"
            name="password"
            className="form-control"
            value={form.password}
            placeholder="Enter your password"
            onChange={handleChange}
            required
          />
        </div>

        <button
          type="submit"
          className="btn btn-success w-100 py-2 fw-semibold"
        >
          Login
        </button>
        <p>Don't have an account yet? <Link to="/">Register</Link></p>
      </form>
    </div>
  );
}

export default Login
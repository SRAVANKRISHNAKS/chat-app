import { useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import API from "../services/api";
import { toast } from "react-toastify";

export default function Register () {
  const navigate = useNavigate();
  
  const [ form, setForm ] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [ e.target.name ]: e.target.value });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post('/auth/register', form);

      toast.success('Registration successful')

      navigate('/login');

    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
        'Registration failed.'
      );
    }
  }
  
  return (
    <div style={{width: "35%", textAlign: "center", marginInline: "auto", marginTop: "5rem", border: "1px solid lightgray", borderRadius: "10px", padding: "30px 50px"}}>
      <div>
        <h2 className="fw-bold mb-2">
          Create Account
        </h2>

        <p className="text-muted mb-0">
          Register a new account
        </p>
      </div>

      <form onSubmit={handleSubmit}>

        <div className="mb-3">
          <label className="form-label fw-semibold">
            Username
          </label>

          <input
            type="text"
            name="username"
            className="form-control"
            value={form.username}
            placeholder="Enter username"
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">
            Email
          </label>

          <input
            type="email"
            name="email"
            className="form-control"
            value={form.email}
            placeholder="Enter email"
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
            placeholder="Enter password"
            onChange={handleChange}
            required
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary w-100 py-2 fw-semibold"
        >
          Register
        </button>
        <p>Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </div>
);
}
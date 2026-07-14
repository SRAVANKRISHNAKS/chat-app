import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import API from "../services/api";
import { from } from "node:stream/iter";
import { toast } from "react-toastify";

export default function Register () {
  const navigate = useNavigate();
  
  const [ form, setForm ] = useState({
    username: "",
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
      await API.post('/auth/register', from);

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

    <div className="container mt-5">

      <h2>Register</h2>

      <form
      onSubmit={handleSubmit}
      >

        <input
          type="text"
          name="username"
          className="form-control mb-3"
          value={form.usernme}
          placeholder="Username"
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          className="form-control mb-3"
          value={form.email}
          placeholder="Email"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          className="form-control mb-3"
          value={form.password}
          placeholder="Password"
          onChange={handleChange}
          required
        />

        <button className="btn btn-primary">
          Register
        </button>

      </form>

    </div>
  );
}
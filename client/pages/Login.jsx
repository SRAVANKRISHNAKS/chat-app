import { useContext, useState } from "react";
import API from "../services/api";
import { toast } from "react-toastify";

export default function Login () {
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

    <div className="container mt-5">

      <h2>Login</h2>

      <form
      onSubmit={handleSubmit}
      >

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

        <button className="btn btn-success">
          Login
        </button>

      </form>

    </div>

  );

}
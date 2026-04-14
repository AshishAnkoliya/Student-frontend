import React, { useState } from "react";
import { axiosPost } from "../../utils/axios";

const LoginForm = ({ onLogin }) => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axiosPost({
        url: "/api/auth/login",
        payload: form,
      });
      const { token, user } = res.data; // ✅ user is declared here

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user)); // ✅ include role
      alert("Login Successfully !!");
      if (onLogin) onLogin();
    } catch (error) {
      alert(error?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center mt-5" style={{marginLeft:"-240px"}}>
      <div className="card shadow-lg p-4" style={{ width: "100%", maxWidth: 400 }}>
        <h4 className="text-center mb-4">Login</h4>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="form-control mb-3"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="form-control mb-4"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button className="btn btn-dark w-100" type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;

import React, { useState } from "react";
import { axiosPost } from "../../utils/axios";

const RegisterForm = ({ onLogin }) => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axiosPost({
        url: "/api/auth/register",
        payload: form,
      });
      localStorage.setItem("token", res.data.token);
      alert("Registration successfull !!");
      if (onLogin) onLogin();
    } catch (error) {
      alert(error?.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center mt-5" style={{marginLeft:"-240px"}}>
      <div className="card shadow-lg p-4" style={{ width: "100%", maxWidth: 400 }}>
        <h4 className="text-center mb-4">Register</h4>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            className="form-control mb-3"
            value={form.name}
            onChange={handleChange}
            required
          />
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
            {loading ? "Registering..." : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterForm;

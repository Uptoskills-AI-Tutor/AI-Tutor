import React, { useState } from "react";
import AuthLayout from "../auth/AuthLayout";
import "../auth/auth.css";

const Signup = () => {
  const [form, setForm] = useState({
    email: "",
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Signup form:", form);
    // later: call backend signup API here
  };

  return (
    <AuthLayout>
      <div className="auth-card">
        <h2 className="auth-title">Join Us Today!</h2>
        <p className="auth-description">
          Create your account for an enhanced experience at your fingertips.
        </p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label className="auth-label">
            Email Address
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="auth-input"
              placeholder="Enter your email"
              required
            />
          </label>

          <label className="auth-label">
            Choose a Username
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              className="auth-input"
              placeholder="Enter a unique username"
              required
            />
          </label>

          <label className="auth-label">
            Create a Password
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="auth-input"
              placeholder="Create a strong password"
              required
            />
          </label>

          <button type="submit" className="auth-primary-btn">
            Sign Up
          </button>

          <div className="auth-divider">
            <span>or</span>
          </div>

          <button type="button" className="auth-social-btn google">
            Sign up with Google
          </button>
          <button type="button" className="auth-social-btn apple">
            Sign up with Apple
          </button>

          <p className="auth-footer-text">
            Already have an account?
            <a href="/login" className="auth-link"> Login</a>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
};

export default Signup;

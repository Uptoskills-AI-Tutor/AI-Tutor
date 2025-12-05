import React, { useState } from "react";
import AuthLayout from "../auth/AuthLayout";
import "../auth/auth.css";

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login form:", form);
    // later: call backend login API here
  };

  return (
    <AuthLayout>
      <div className="auth-card">
        <h2 className="auth-title">Welcome Back</h2>
        <p className="auth-description">
          Access your AI‑powered learning dashboard.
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
            Password
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="auth-input"
              placeholder="Enter your password"
              required
            />
          </label>

          <div className="auth-row">
            <label className="auth-checkbox">
              <input
                type="checkbox"
                name="remember"
                checked={form.remember}
                onChange={handleChange}
              />
              <span>Keep me logged in</span>
            </label>
            <button
              type="button"
              className="auth-link-button"
              onClick={() => console.log("Forgot password clicked")}
            >
              Forgot Password?
            </button>
          </div>

          <button type="submit" className="auth-primary-btn">
            Login
          </button>

          <div className="auth-divider">
            <span>or</span>
          </div>

          <button type="button" className="auth-social-btn google">
            Sign in with Google
          </button>
          <button type="button" className="auth-social-btn apple">
            Sign in with Apple
          </button>

          <p className="auth-footer-text">
            Don&apos;t have an account?
            <a href="/signup" className="auth-link"> Sign Up</a>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
};

export default Login;

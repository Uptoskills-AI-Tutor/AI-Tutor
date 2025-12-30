import React from "react";
import "./auth.css";

const AuthLayout = ({ children }) => {
  return (
    <div className="auth-root">
      <div className="auth-left">
        <div className="auth-logo">UPTOSKILLS</div>
        <p className="auth-subtitle">AI Learning Platform</p>
        <p className="auth-tagline">
          Unlock the future of education with AI‑powered courses designed to
          accelerate your learning journey.
        </p>
        {/* Replace this with actual illustration image from /assets if they give you one */}
        <div className="auth-illustration" />
      </div>

      <div className="auth-right">
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;

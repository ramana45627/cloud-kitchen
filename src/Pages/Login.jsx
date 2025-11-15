import React from "react";
import { Link } from "react-router-dom";
import "./Login.css";

const Login = () => {
  return (
    <div className="login-page">

      <div className="login-container">
        <h2>Welcome Back 👋</h2>
        <p>Login to continue ordering your favorite healthy meals.</p>

        <form className="login-form">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            required
          />

          <button type="submit" className="login-btn">Login</button>

          <p className="extra-text">
            Don’t have an account?{" "}
            <Link to="/signup" className="signup-link">Create one</Link>
          </p>
        </form>
      </div>

      <footer className="login-footer">
        <p>© {new Date().getFullYear()} Healthy Cloud Kitchen | Eat Smart, Live Healthy 🍲</p>
      </footer>

    </div>
  );
};

export default Login;

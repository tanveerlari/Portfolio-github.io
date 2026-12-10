import React, { useState } from "react";
import { Link } from "react-router-dom";

function SignInPage() {
  const [form, setForm] = useState({ email: "", password: "" });

  // ek hi function se dono inputs handle ho jaate hain —
  // input ka "name" attribute check karke sahi field update hoti hai
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Sign in data:", form);
    // baad me yahan API call lagayenge login ke liye
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Welcome Back</h2>
        <p className="auth-subtitle">Sign in to continue to Adoré Exclusive</p>

        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="••••••••"
            value={form.password}
            onChange={handleChange}
            required
          />

          <div className="auth-row">
            <label className="checkbox-label">
              <input type="checkbox" /> Remember me
            </label>
            <span className="auth-link">Forgot password?</span>
          </div>

          <button type="submit" className="auth-btn">Sign In</button>
        </form>

        <p className="auth-footer">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}

export default SignInPage;
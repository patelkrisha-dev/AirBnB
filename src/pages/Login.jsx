
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Plane, Mail, Lock } from "lucide-react";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(event) {
    event.preventDefault();

    alert("Login backend will be connected in the next step!");
  }

  return (

    <div className="auth-page">

      <div className="auth-box">

        <h2 className="auth-logo">
          <Plane size={25} /> AirBnB
        </h2>

        <h1>Welcome Back!</h1>

        <p className="auth-subtitle">
          Login to continue your adventures.
        </p>

        <form onSubmit={handleLogin}>

          <label>Email Address</label>

          <div className="auth-input">
            <Mail size={18} />

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label>Password</label>

          <div className="auth-input">
            <Lock size={18} />

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button className="auth-submit" type="submit">
            Login
          </button>

        </form>

        <p className="auth-footer">
          Don't have an account?{" "}
          <Link to="/register">Register</Link>
        </p>

      </div>

    </div>

  );
}

export default Login;

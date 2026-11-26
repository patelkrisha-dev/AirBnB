
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Plane, User, Mail, Lock } from "lucide-react";

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleRegister(event) {
    event.preventDefault();

    alert("Registration backend will be connected in the next step!");
  }

  return (

    <div className="auth-page">

      <div className="auth-box">

        <h2 className="auth-logo">
          <Plane size={25} /> AirBnB
        </h2>

        <h1>Create Account</h1>

        <p className="auth-subtitle">
          Join us and start exploring the world.
        </p>

        <form onSubmit={handleRegister}>

          <label>Full Name</label>

          <div className="auth-input">
            <User size={18} />

            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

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
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength="8"
              required
            />
          </div>

          <button className="auth-submit" type="submit">
            Create Account
          </button>

        </form>

        <p className="auth-footer">
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>

      </div>

    </div>

  );
}

export default Register;

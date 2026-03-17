import { useState } from "react";
import { supabase } from "../../services/supabaseClient";
import "./Auth.css";

function Auth() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [signupForm, setSignupForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleLoginChange = (e) => {
    setLoginForm({ ...loginForm, [e.target.name]: e.target.value });
  };

  const handleSignupChange = (e) => {
    setSignupForm({ ...signupForm, [e.target.name]: e.target.value });
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signUp(signupForm);

    setLoading(false);

    if (error) setMessage(error.message);
    else {
      setMessage("Account created! Check your email.");
      setSignupForm({ email: "", password: "" });
    }
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signInWithPassword(loginForm);

    setLoading(false);

    if (error) setMessage(error.message);
    else {
      setMessage("Welcome back!");
      setLoginForm({ email: "", password: "" });
    }
  };

  return (
    <div className="auth-wrapper">
      <div
        className={`container ${
          isSignUp ? "right-panel-active" : ""
        }`}
      >
        {/* SIGN UP */}
        <div className="form-container sign-up-container">
          <form onSubmit={handleSignUp}>
            <h1>Create Account</h1>
            <input
              name="email"
              type="email"
              placeholder="Email"
              value={signupForm.email}
              onChange={handleSignupChange}
              required
            />
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={signupForm.password}
              onChange={handleSignupChange}
              required
            />
            <button disabled={loading} className="mobile">
              {loading ? "Signing Up..." : "Sign Up"}
            </button>
          </form>
        </div>

        {/* SIGN IN */}
        <div className="form-container sign-in-container">
          <form onSubmit={handleSignIn}>
            <h1>Sign In</h1>
            <input
              name="email"
              type="email"
              placeholder="Email"
              value={loginForm.email}
              onChange={handleLoginChange}
              required
            />
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={loginForm.password}
              onChange={handleLoginChange}
              required
            />
            <button disabled={loading} className="mobile">
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>
        </div>

        {/* OVERLAY (Desktop only) */}
        <div className="overlay-container">
          <div className="overlay">
            <div className="overlay-panel overlay-left">
              <h1>Welcome Back!</h1>
              <button className="ghost" onClick={() => setIsSignUp(false)}>
                Sign In
              </button>
            </div>
            <div className="overlay-panel overlay-right">
              <h1>Hello, Friend!</h1>
              <button className="ghost" onClick={() => setIsSignUp(true)}>
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile toggle buttons */}
      <div className="mobile-toggle">
        <button onClick={() => setIsSignUp(false)}>Sign In</button>
        <button onClick={() => setIsSignUp(true)}>Sign Up</button>
      </div>

      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default Auth;
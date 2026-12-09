
import React, { useState } from "react";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";

import { auth, googleProvider } from "../../firebase";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Create backend session after Firebase login
  const createBackendSession = async (user) => {
    const idToken = await user.getIdToken();

    const response = await fetch(
      "http://localhost:3002/auth/session",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ idToken }),
      }
    );

    if (!response.ok) {
      throw new Error("Backend session creation failed");
    }

    window.location.href = "http://localhost:3001/";
  };

  // Email and password login
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      await createBackendSession(userCredential.user);
    } catch (err) {
      console.error(err);
      setError(
        err.code === "auth/invalid-credential"
          ? "Invalid email or password."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  // Google login
  const handleGoogleLogin = async () => {
    setError("");

    try {
      setLoading(true);

      const userCredential = await signInWithPopup(
        auth,
        googleProvider
      );

      await createBackendSession(userCredential.user);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-background-glow"></div>

      <div className="login-container">

        {/* Left Branding Section */}
        <section className="login-brand">
          <div className="login-brand-content">

            <div className="login-brand-logo">
              <span> <img src="media/images/logo.svg" style={{width:"25%",marginLeft:"20px"}} /></span>
              {/* <span>ZERO<span className="login-gold">DHA</span></span> */}
            </div>

            <div className="login-brand-message">
              <p className="login-brand-tag">SMARTER TRADING STARTS HERE</p>

              <h1>
                Welcome Back to
                <span className="login-gold"> Your Market.</span>
              </h1>

              <p className="login-brand-description">
                Access your trading dashboard, monitor your portfolio,
                and stay connected with the markets.
              </p>
            </div>

            <div className="login-brand-stats">
              <div>
                <h3>Secure</h3>
                <p>Authentication</p>
              </div>

              <div>
                <h3>Real-time</h3>
                <p>Market Access</p>
              </div>

              <div>
                <h3>Simple</h3>
                <p>Trading Experience</p>
              </div>
            </div>
          </div>
        </section>

        {/* Login Form Section */}
        <section className="login-form-section">
          <div className="login-card">

            <div className="login-card-header">
              <span className="login-welcome-label">WELCOME BACK</span>

              <h2>Sign In</h2>

              <p>Enter your credentials to access your account.</p>
            </div>

            <form onSubmit={handleLogin}>

              <div className="login-input-group">
                <label htmlFor="login-email">Email Address</label>

                <input
                  id="login-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="login-input-group">
                <label htmlFor="login-password">Password</label>

                <input
                  id="login-password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
              </div>

              {error && (
                <p className="login-error">{error}</p>
              )}

              <button
                className="login-submit-btn"
                type="submit"
                disabled={loading}
              >
                {loading ? "Signing In..." : "Sign In to Dashboard"}
              </button>
            </form>

            <div className="login-divider">
              <span></span>
              <p>OR CONTINUE WITH</p>
              <span></span>
            </div>

            <button
              className="login-google-btn"
              onClick={handleGoogleLogin}
              disabled={loading}
              type="button"
            >
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.91c-.58 2.96-2.26 5.48-4.73 7.18l7.72 5.99c4.5-4.16 7.08-10.28 7.08-17.64Z"/>
                <path fill="#FBBC05" d="M10.53 28.59a14.5 14.5 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56l7.98-6.19Z"/>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.81l-7.72-5.99c-2.14 1.45-4.87 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 43.62 14.62 48 24 48Z"/>
              </svg>

              Continue with Google
            </button>

            <p className="login-signup-link">
              Don't have an account?
              <a href="/signup"> Create Account</a>
            </p>

            <div className="login-security">
              <span>🔒</span>
              Your account is protected with secure authentication.
            </div>

          </div>
        </section>
      </div>
    </div>
  );
}

export default Login;

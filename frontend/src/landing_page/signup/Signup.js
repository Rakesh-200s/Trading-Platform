
import React, { useState } from "react";
import {
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithPopup,
} from "firebase/auth";

import { auth, googleProvider } from "../../firebase";
import "./Signup.css";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await updateProfile(userCredential.user, {
        displayName: name,
      });

      await createBackendSession(userCredential.user);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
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
    <div className="signup-page">
      <div className="signup-background-glow"></div>

      <div className="signup-container">

        {/* Left Side - Brand Section */}
        <div className="signup-brand">
          <div className="signup-logo">
             <img src="media/images/logo.svg" style={{width:"25%",marginLeft:"20px"}} />
          </div>
          <div className="brand-content">
            <span className="brand-tag">THE ART OF SMART INVESTING</span>

            <h1>
              Trade with
              <br />
              <span className="gold-text">Confidence.</span>
            </h1>

            <p>
              Experience a smarter way to trade.
              Discover powerful insights, manage your
              portfolio, and take control of your financial journey.
            </p>

            <div className="brand-stats">
              <div>
                <h3>01</h3>
                <span>Smart Trading</span>
              </div>

              <div>
                <h3>02</h3>
                <span>Real-time Insights</span>
              </div>

              <div>
                <h3>03</h3>
                <span>Portfolio Control</span>
              </div>
            </div>
          </div>

          <div className="brand-footer">
            PREMIUM TRADING EXPERIENCE
          </div>
        </div>

        {/* Right Side - Signup Form */}
        <div className="signup-form-section">
          <div className="signup-card">

            <div className="signup-card-header">
              <span className="form-label">GET STARTED</span>

              <h2>
                Create your
                <br />
                <span className="gold-text">account.</span>
              </h2>

              <p>Enter your details to join our trading platform.</p>
            </div>

            <form onSubmit={handleSignup}>

              <div className="signup-input-group">
                <label>FULL NAME</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  required
                />
              </div>

              <div className="signup-input-group">
                <label>EMAIL ADDRESS</label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="signup-input-group">
                <label>PASSWORD</label>
                <input
                  type="password"
                  placeholder="Minimum 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                />
              </div>

              <div className="signup-input-group">
                <label>CONFIRM PASSWORD</label>
                <input
                  type="password"
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                />
              </div>

              {error && (
                <div className="signup-error">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="signup-submit-btn"
                disabled={loading}
              >
                {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
                <span>→</span>
              </button>

            </form>

            <div className="signup-divider">
              <span></span>
              <p>OR CONTINUE WITH</p>
              <span></span>
            </div>

            <button
              type="button"
              className="signup-google-btn"
              onClick={handleGoogleSignup}
              disabled={loading}
            >
              <svg viewBox="0 0 48 48" width="19" height="19">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.48-4.71 7.18l7.21 5.59c4.21-3.88 7.54-9.58 7.54-17.24z"/>
                <path fill="#FBBC05" d="M10.54 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.12.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.98-6.19z"/>
                <path fill="#34A853" d="M24 48c6.47 0 11.9-2.13 15.86-5.79l-7.21-5.59c-2 1.34-4.56 2.13-8.65 2.13-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 43.62 14.62 48 24 48z"/>
              </svg>
              Continue with Google
            </button>

            <div className="signup-login-link">
              Already have an account?
              <a href="/login"> Sign in</a>
            </div>

            <div className="signup-security">
              <span>◆</span> SECURE AUTHENTICATION
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Signup;

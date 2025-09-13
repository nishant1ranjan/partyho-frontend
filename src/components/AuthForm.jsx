import React, { useState } from "react";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, updateProfile } from "firebase/auth";
import '../firebase';

export default function AuthForm({ showSwitch = true, mode = "login", onSwitch }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isLogin, setIsLogin] = useState(mode === "login");
  const [error, setError] = useState("");
  const [resetSent, setResetSent] = useState(false);
  const [showForgot, setShowForgot] = useState(false);

  const auth = getAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setResetSent(false);
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        if (!firstName.trim() || !lastName.trim()) {
          setError("Please enter your first and last name.");
          return;
        }
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, {
          displayName: `${firstName.trim()} ${lastName.trim()}`
        });
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleForgot = async (e) => {
    e.preventDefault();
    setError("");
    setResetSent(false);
    try {
      await sendPasswordResetEmail(auth, email);
      setResetSent(true);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form-wrapper">
      {!isLogin && !showForgot && (
        <>
          <input
            type="text"
            placeholder="First Name"
            value={firstName}
            required
            onChange={e => setFirstName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Last Name"
            value={lastName}
            required
            onChange={e => setLastName(e.target.value)}
          />
        </>
      )}
      <input
        type="email"
        placeholder="Email Id"
        value={email}
        required
        onChange={e => setEmail(e.target.value)}
      />
      {!showForgot && (
        <input
          type="password"
          placeholder="Password"
          value={password}
          required
          onChange={e => setPassword(e.target.value)}
        />
      )}
      {showForgot ? (
        <>
          <button className="btn-primary" style={{marginBottom:8}} onClick={handleForgot} type="button">Send Reset Link</button>
          <button type="button" className="auth-switch-btn" onClick={() => setShowForgot(false)}>Back to Login</button>
        </>
      ) : (
        <>
          <button className="btn-primary" type="submit">
            {isLogin ? "LOGIN" : "SIGN UP"}
          </button>
          <div style={{ width: '100%', textAlign: 'right', marginBottom: 8 }}>
            {isLogin && (
              <button type="button" className="auth-switch-btn" style={{fontSize:'0.95rem'}} onClick={() => setShowForgot(true)}>
                Forgot your password?
              </button>
            )}
          </div>
        </>
      )}
      {showSwitch && !showForgot && (
        <div className="auth-switch-option">
          <button
            type="button"
            className="auth-switch-btn"
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
              setResetSent(false);
            }}
          >
            {isLogin ? "Don't have account? Register Now" : "Already have an account? Login"}
          </button>
        </div>
      )}
      {error && <div className="error">{error}</div>}
      {resetSent && <div className="error" style={{ color: '#2196f3' }}>Reset link sent! Check your email.</div>}
    </form>
  );
}

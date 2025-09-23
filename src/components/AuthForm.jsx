import React, { useState } from "react";
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, updateProfile } from "firebase/auth";
import '../firebase';

export default function AuthForm({ showSwitch = true, mode = "login", onSwitch }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("");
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
      let userCredential;
      if (isLogin) {
        userCredential = await signInWithEmailAndPassword(auth, email, password);
      } else {
        if (!firstName.trim() || !lastName.trim()) {
          setError("Please enter your first and last name.");
          return;
        }
        if (!phone.trim()) {
          setError("Please enter your phone number.");
          return;
        }
        if (!countryCode.trim()) {
          setError("Please select your country code.");
          return;
        }
        userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, {
          displayName: `${firstName.trim()} ${lastName.trim()}`
        });
      }
      // Get ID token and refresh token
      const token = await userCredential.user.getIdToken();
      const refreshToken = userCredential.user.refreshToken;
      const uid = userCredential.user.uid;
      // Send to Rails API
      const apiUrl = isLogin ? '/api/v1/login_firebase_user' : '/api/v1/register_firebase_user';
      const method = isLogin ? 'PUT' : 'POST';
      const payload = {
  email,
  first_name: firstName,
  last_name: lastName,
  phone,
  country_code: countryCode,
  id_token: token,
  refresh_token: refreshToken,
  firebase_uid: uid
      };
      console.log('Sending to API:', apiUrl, method, payload);
      try {
        const res = await fetch(apiUrl, {
          method,
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        });
        console.log('API response status:', res.status);
        const responseData = await res.json().catch(() => ({}));
        console.log('API response data:', responseData);
        if (!res.ok) {
          throw new Error(responseData.error || 'Server error');
        }
      } catch (apiErr) {
        console.error('API call failed:', apiErr);
        throw apiErr;
      }
    } catch (err) {
      let msg = err.message;
      if (err.code === 'auth/wrong-password') msg = 'Incorrect password. Please try again.';
      else if (err.code === 'auth/user-not-found') msg = 'No account found with this email.';
      else if (err.code === 'auth/email-already-in-use') msg = 'This email is already registered.';
      else if (err.code === 'auth/invalid-email') msg = 'Please enter a valid email address.';
      else if (err.code === 'auth/invalid-credential') msg = 'Invalid credentials. Please check your email and password.';
      setError(msg);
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
           <div style={{height:16}}></div>
           <div className="form-group" style={{marginBottom:24}}>
             <PhoneInput
               country={'in'}
               value={phone}
              onChange={(value, country) => {
                // Extract country code and phone number
                let dialCode = country.dialCode;
                let purePhone = value.replace(`+${dialCode}`, '').replace(dialCode, '').replace(/^0+/, '');
                setPhone(purePhone);
                setCountryCode('+' + dialCode);
              }}
               inputProps={{ required: true, name: 'phone', autoFocus: false, placeholder: 'Enter phone number' }}
               enableSearch
               containerStyle={{ width: '100%' }}
               inputStyle={{ width: '100%', height: '40px', fontSize: '1rem', borderRadius: '6px', border: '1px solid #ccc', paddingLeft: '48px' }}
               buttonStyle={{ border: '1px solid #ccc', background: '#fff', padding: '0 8px', marginRight: 8, height: '40px', borderRadius: '6px' }}
               dropdownStyle={{ width: '260px', left: 0 }}
             />
           </div>
        </>
      )}
      <input
        type="email"
        placeholder="Email Id"
        value={email}
        required
        onChange={e => setEmail(e.target.value)}
        style={{marginBottom:24}}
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

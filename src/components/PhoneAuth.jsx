import React, { useState, useRef } from "react";
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import '../firebase';

export default function PhoneAuth() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const [error, setError] = useState("");
  const recaptchaRef = useRef(null);
  const auth = getAuth();

  const sendOtp = async () => {
    setError("");
    try {
      window.recaptchaVerifier = new RecaptchaVerifier(
        "recaptcha-container",
        { size: "invisible" },
        auth
      );
      const confirmationResult = await signInWithPhoneNumber(auth, phone, window.recaptchaVerifier);
      setConfirmation(confirmationResult);
      alert("OTP sent!");
    } catch (err) {
      setError(err.message);
    }
  };

  const verifyOtp = async () => {
    setError("");
    try {
      await confirmation.confirm(otp);
      alert("Phone verified!");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="auth-form-wrapper" onSubmit={e => e.preventDefault()}>
      <input
        type="tel"
        placeholder="Phone Number (+91XXXXXXXXXX)"
        value={phone}
        required
        onChange={e => setPhone(e.target.value)}
      />
      <button className="btn-primary" type="button" onClick={sendOtp} disabled={!!confirmation}>Send OTP</button>
      <div id="recaptcha-container" ref={recaptchaRef}></div>
      {confirmation && (
        <>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            required
            onChange={e => setOtp(e.target.value)}
          />
          <button className="btn-primary" type="button" onClick={verifyOtp}>Verify OTP</button>
        </>
      )}
      {error && <div className="error">{error}</div>}
    </form>
  );
}

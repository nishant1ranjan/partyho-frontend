import React, { useState, useRef } from "react";
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import '../firebase';

const countryCodes = [
  { code: '+91', name: 'India', flag: '🇮🇳' },
  { code: '+1', name: 'USA/Canada', flag: '🇺🇸' },
  { code: '+44', name: 'UK', flag: '🇬🇧' },
  { code: '+61', name: 'Australia', flag: '🇦🇺' },
  { code: '+81', name: 'Japan', flag: '🇯🇵' },
  { code: '+49', name: 'Germany', flag: '🇩🇪' },
  { code: '+33', name: 'France', flag: '🇫🇷' },
  { code: '+971', name: 'UAE', flag: '🇦🇪' },
  // ...add more as needed
];

export default function PhoneAuth() {
  const [selectedCode, setSelectedCode] = useState(countryCodes[0].code);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const [error, setError] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const recaptchaRef = useRef(null);
  const auth = getAuth();

  const sendOtp = async () => {
    setError("");
    // Validate phone number format
    const phoneRegex = /^\d{6,15}$/;
    if (!phoneRegex.test(phone)) {
      setError("Please enter a valid phone number (digits only, no country code)");
      return;
    }
    try {
      if (!document.getElementById("recaptcha-container")) {
        throw new Error("Recaptcha container not found in DOM");
      }
      if (!window.recaptchaVerifier) {
        window.recaptchaVerifier = new RecaptchaVerifier(
          auth,
          "recaptcha-container",
          {
            size: "invisible",
            callback: (response) => {},
            "expired-callback": () => {},
          }
        );
        if (process.env.NODE_ENV === 'development') {
          window.recaptchaVerifier.appVerificationDisabledForTesting = true;
        }
      }
      const fullPhone = selectedCode + phone;
      const confirmationResult = await signInWithPhoneNumber(auth, fullPhone, window.recaptchaVerifier);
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
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <div style={{ position: 'relative' }}>
          <button
            type="button"
            style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '0.5em 0.8em', borderRadius: 8, border: '1.5px solid #e0e0e0', background: '#fafbfc', cursor: 'pointer', fontSize: '1rem' }}
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            {countryCodes.find(c => c.code === selectedCode)?.flag} {countryCodes.find(c => c.code === selectedCode)?.name} {selectedCode}
            <span style={{ marginLeft: 4 }}>▼</span>
          </button>
          {dropdownOpen && (
            <div style={{ position: 'absolute', top: '110%', left: 0, background: '#fff', border: '1px solid #ccc', borderRadius: 8, zIndex: 10, minWidth: 220, maxHeight: 180, overflowY: 'auto' }}>
              {countryCodes.map(c => (
                <div
                  key={c.code}
                  style={{ padding: '8px 12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'space-between' }}
                  onClick={() => { setSelectedCode(c.code); setDropdownOpen(false); }}
                >
                  <span style={{ fontSize: '1.2em' }}>{c.flag}</span>
                  <span style={{ flex: 1 }}>{c.name}</span>
                  <span style={{ color: '#888', marginLeft: 8 }}>{c.code}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        <input
          type="tel"
          placeholder="Phone Number"
          value={phone}
          required
          onChange={e => setPhone(e.target.value)}
          style={{ width: 180 }}
        />
      </div>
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

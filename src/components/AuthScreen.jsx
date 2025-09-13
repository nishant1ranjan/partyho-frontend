import React, { useState } from "react";
import AuthForm from "./AuthForm";
import PhoneAuth from "./PhoneAuth";

export default function AuthScreen() {
  const [screen, setScreen] = useState("login"); // 'login' | 'signup' | 'phone'

  return (
    <div className="auth-split-container">
      <div className="auth-split-left">
        <div className="auth-bg-img" />
        <div className="auth-quote">
          <h1>Partyho</h1>
          <p>Find the best house parties in your city. <br /> Make memories, not just plans!</p>
        </div>
      </div>
      <div className="auth-split-right">
        <div style={{width:'100%'}}>
          <h2 className="auth-welcome">Welcome</h2>
          {screen === "phone" ? (
            <>
              <PhoneAuth />
              <div className="auth-switch-option">
                <span>or</span>
                <button className="auth-switch-btn" onClick={() => setScreen("login")}>Login with Email</button>
              </div>
            </>
          ) : (
            <>
              <AuthForm
                showSwitch={true}
                mode={screen}
                onSwitch={() => setScreen(screen === "login" ? "signup" : "login")}
              />
              <div className="auth-switch-option">
                <span>or</span>
                <button className="auth-switch-btn" onClick={() => setScreen("phone")}>Login with Phone</button>
              </div>
            </>
          )}
          {screen !== "phone" && (
            <div className="auth-switch-option" style={{marginTop:8}}>
              <button className="auth-switch-btn" onClick={() => setScreen(screen === "login" ? "signup" : "login")}>{screen === "login" ? "Don't have account? Register Now" : "Already have an account? Login"}</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

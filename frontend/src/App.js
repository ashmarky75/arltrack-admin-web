import React, { useState, useEffect } from "react";
import SHeader from "./components/sHeader";
import SBody from "./components/sBody";
import SFooter from "./components/sFooter";
import LoginModal from "./components/LoginModal";
import SignUpModal from "./components/SignUpModal";
import "./styles/index.css";

function App() {
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);

  // Load user from localStorage on start
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const handleLogin = (user) => {
    setUser(user);
    localStorage.setItem("user", JSON.stringify(user));
    setShowLogin(false);
    setShowSignUp(false);
  };

  const handleSignUp = (user) => {
    setUser(user);
    localStorage.setItem("user", JSON.stringify(user));
    setShowSignUp(false);
    setShowLogin(false);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <>
      <SHeader
        user={user}
        onLogout={handleLogout}
        onLoginClick={() => {
          setShowLogin(true);
          setShowSignUp(false);
        }}
        onSignUpClick={() => {
          setShowSignUp(true);
          setShowLogin(false);
        }}
      />

      <SBody>
        {!user && <h2>Welcome! Please login or sign up.</h2>}
        {user && <h1>Welcome back, {user.username}!</h1>}
      </SBody>

      {/* Login Modal */}
      {showLogin && !user && (
        <LoginModal
          onLogin={handleLogin}
          onClose={() => setShowLogin(false)}
          onSwitchToSignUp={() => {
            setShowLogin(false);
            setShowSignUp(true);
          }}
        />
      )}

      {/* Sign Up Modal */}
      {showSignUp && !user && (
        <SignUpModal
          onSignUp={handleSignUp}
          onClose={() => setShowSignUp(false)}
          onSwitchToLogin={() => {
            setShowSignUp(false);
            setShowLogin(true);
          }}
        />
      )}

      <SFooter />
    </>
  );
}

export default App;

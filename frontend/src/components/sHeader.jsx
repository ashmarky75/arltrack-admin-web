import React from "react";
import "../styles/sHeader.css";

const SHeader = ({ user, onLogout, onLoginClick, onSignUpClick }) => {
  return (
    <header className="header">
      
      {/* LEFT - LOGO */}
      <div className="header-left">
        <img 
          src="/assets/images/logo.png" 
          alt="logo"
          className="logo"
        />
        <span className="logo-text">MyWebsite</span>
      </div>

      {/* CENTER - NAVIGATION */}
      <nav className="header-center">
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </nav>

      {/* RIGHT - BUTTONS */}
      <div className="header-right">
        {user ? (
          <>
            <span className="username">Hi, {user.username}</span>
            <button className="logout-btn" onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <button className="login-btn" onClick={onLoginClick}>Login</button>
            <button className="signup-btn" onClick={onSignUpClick}>Sign Up</button>
          </>
        )}
      </div>

    </header>
  );
};

export default SHeader;

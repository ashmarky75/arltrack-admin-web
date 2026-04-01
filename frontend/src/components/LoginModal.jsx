
import React, { useState, useRef, useEffect } from "react";
import OTPModal from "./OTPModal";
import "../styles/loginModal.css";

const LoginModal = ({ onLogin, onClose, onSwitchToSignUp }) => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [showOTP, setShowOTP] = useState(false);

  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  // Load remembered email
  useEffect(() => {
    const savedEmail = localStorage.getItem("rememberEmail");
    if (savedEmail) {
      setEmail(savedEmail);
      setRemember(true);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // remember me
    if (remember) {
      localStorage.setItem("rememberEmail", email);
    } else {
      localStorage.removeItem("rememberEmail");
    }

    try {

      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setError("Invalid email or password");
        return;
      }

      setError("");

      // send OTP
      await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email })
      });

      // show OTP modal
      setShowOTP(true);

    } catch (err) {

      console.error(err);
      setError("Server error. Try again.");

    }

  };

  return (
    <>
      <div className="modal-overlay" onClick={onClose}>
        <div className="login-modal" onClick={(e) => e.stopPropagation()}>

          <h2 className="modal-title">Login</h2>

          <form onSubmit={handleSubmit} className="modal-form">

            <label>Email</label>
            <input
              ref={emailRef}
              type="email"
              placeholder="Enter your email"
              value={email}
              required
              onChange={(e) => setEmail(e.target.value)}
              onInvalid={(e) =>
                e.target.setCustomValidity("Please include an '@' in the email address")
              }
              onInput={(e) => e.target.setCustomValidity("")}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  passwordRef.current.focus();
                }
              }}
            />

            <label>Password</label>
            <input
              ref={passwordRef}
              type="password"
              placeholder="Enter your password"
              value={password}
              required
              minLength="8"
              onChange={(e) => setPassword(e.target.value)}
              onInvalid={(e) =>
                e.target.setCustomValidity("Password must be at least 8 characters")
              }
              onInput={(e) => e.target.setCustomValidity("")}
            />

            {error && <p className="error-text">{error}</p>}

            <div className="form-options">

              <label>
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={() => setRemember(!remember)}
                />
                Remember me
              </label>

              {/* START FORGOT PASSWORD */}
              <a href="#">Forgot password?</a>
              {/* END FORGOT PASSWORD */}

            </div>

            <button type="submit" className="login-btn">
              Login
            </button>

            <p className="signup-link">
              Don’t have an account yet{" "}
              <span onClick={onSwitchToSignUp}>Sign Up</span>
            </p>

          </form>

          {/* START SOCIAL LOGIN */}
          <div className="social-login">

            <p>Or login with</p>

            <div className="social-buttons">
              <button className="google">Google</button>
              <button className="facebook">Facebook</button>
            </div>

          </div>
          {/* END SOCIAL LOGIN */}

        </div>
      </div>

      {/* OTP MODAL */}
      {showOTP && (
        <OTPModal
          email={email}
          onVerifySuccess={onLogin}
          onClose={() => setShowOTP(false)}
        />
      )}
    </>
  );
};

export default LoginModal;


import { useState, useEffect } from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase";

const MAX_ATTEMPTS = 3;
const COOLDOWN_SECONDS = 60; // 1 minute lock — chaho to badha sakte ho

function LoginModal({ onClose, onLoginSuccess }) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [cooldownLeft, setCooldownLeft] = useState(0);

  // Page load hote hi check karo — pehle se koi cooldown chal raha hai kya (localStorage se)
  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("loginAttemptData") || "null");
    if (savedData) {
      const elapsed = (Date.now() - savedData.lastAttemptTime) / 1000;
      if (savedData.count >= MAX_ATTEMPTS && elapsed < COOLDOWN_SECONDS) {
        setAttempts(savedData.count);
        setCooldownLeft(Math.ceil(COOLDOWN_SECONDS - elapsed));
      } else if (elapsed >= COOLDOWN_SECONDS) {
        localStorage.removeItem("loginAttemptData"); // cooldown khatam, reset kar do
      } else {
        setAttempts(savedData.count);
      }
    }
  }, []);

  // Cooldown timer — har second update hoga
  useEffect(() => {
    if (cooldownLeft <= 0) return;
    const timer = setInterval(() => {
      setCooldownLeft((prev) => {
        if (prev <= 1) {
          localStorage.removeItem("loginAttemptData");
          setAttempts(0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldownLeft]);

  function recordAttempt() {
    const newCount = attempts + 1;
    setAttempts(newCount);
    localStorage.setItem(
      "loginAttemptData",
      JSON.stringify({ count: newCount, lastAttemptTime: Date.now() })
    );

    if (newCount >= MAX_ATTEMPTS) {
      setCooldownLeft(COOLDOWN_SECONDS);
    }
  }

  async function handleGoogleSignIn() {
    if (cooldownLeft > 0) return; // safety check

    setError("");
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      // Success hote hi attempt counter reset kar do
      localStorage.removeItem("loginAttemptData");

      onLoginSuccess({
        email: user.email,
        name: user.displayName,
        photoURL: user.photoURL,
      });
    } catch (err) {
      console.error(err);
      recordAttempt();
      setError("Sign-in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const isLocked = cooldownLeft > 0;

  return (
    <div className="login-overlay">
      <div className="login-box">
        <div className="login-topbar">
          <h2>Sign In</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <p className="login-subtitle">Sign in to place your order</p>

        {error && !isLocked && <p className="login-error-text">{error}</p>}

        {isLocked ? (
          <div className="login-locked-box">
            <span className="login-locked-icon">⏳</span>
            <p className="login-locked-text">
              Too many attempts. Please try again in{" "}
              <strong>{cooldownLeft}s</strong>
            </p>
          </div>
        ) : (
          <button
            className="google-signin-btn"
            onClick={handleGoogleSignIn}
            disabled={loading}
          >
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="Google"
              className="google-icon"
            />
            {loading ? "Signing in..." : "Continue with Google"}
          </button>
        )}

        {!isLocked && attempts > 0 && (
          <p className="login-attempts-warning">
            {MAX_ATTEMPTS - attempts} attempt{MAX_ATTEMPTS - attempts !== 1 ? "s" : ""} remaining
          </p>
        )}

        <button className="login-cancel-btn" onClick={onClose}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default LoginModal;
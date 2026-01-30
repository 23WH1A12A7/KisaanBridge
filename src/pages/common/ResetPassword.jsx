import React, { useState } from "react";
import "../../styles/global.css";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Link } from "react-router-dom";

const ResetPassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newPassword || !confirmPassword) {
      setError("Both fields are required");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    // Backend logic to be added
  };

  return (
    <div className="auth-page">
      <Navbar />
      <div className="auth-container forgot-password-container">
        <div className="auth-form-container">
          <div className="auth-form-header">
            <div className="step-icon-large">🔐</div>
            <h2>Create New Password</h2>
            <p>Your identity has been verified. Set your new password below.</p>
          </div>
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="newPassword">New Password</label>
              <input
                type="password"
                id="newPassword"
                name="newPassword"
                placeholder="Create a strong password"
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                className={error && !newPassword ? "input-error" : ""}
              />
            </div>
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm New Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Confirm your new password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                className={error && !confirmPassword ? "input-error" : ""}
              />
            </div>
            {error && <span className="error-message">{error}</span>}
            <button type="submit" className="btn btn-primary btn-full">Reset Password</button>
          </form>
          <div className="auth-footer">
            <Link to="/login" className="auth-link">Back to Sign In</Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ResetPassword;

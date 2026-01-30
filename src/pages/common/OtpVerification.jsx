import React from "react";
import "../../styles/global.css";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Link } from "react-router-dom";

const OtpVerification = ({ emailOrPhone }) => {
  const [otp, setOtp] = React.useState(["", "", "", "", "", ""]);
  const [error, setError] = React.useState("");

  const handleChange = (index, value) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError("");
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (otp.join("").length !== 6) {
      setError("Please enter the complete 6-digit OTP");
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
            <div className="step-icon-large">📱</div>
            <h2>Verify OTP</h2>
            <p>We've sent a 6-digit code to <strong>{emailOrPhone}</strong>. Enter it below to continue.</p>
          </div>
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label>Enter 6-digit OTP</label>
              <div className="otp-inputs">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    type="text"
                    inputMode="numeric"
                    maxLength="1"
                    value={digit}
                    onChange={e => handleChange(index, e.target.value)}
                    className={`otp-input ${error ? "input-error" : ""}`}
                  />
                ))}
              </div>
              {error && <span className="error-message center">{error}</span>}
            </div>
            <button type="submit" className="btn btn-primary btn-full">Verify OTP</button>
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

export default OtpVerification;

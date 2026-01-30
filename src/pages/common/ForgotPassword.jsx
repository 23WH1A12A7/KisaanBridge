import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/global.css";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Enter email/phone, 2: Enter OTP, 3: New password
  const [formData, setFormData] = useState({
    emailOrPhone: "",
    otp: ["", "", "", "", "", ""],
    newPassword: "",
    confirmPassword: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [resendTimer, setResendTimer] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleOtpChange = (index, value) => {
    if (value.length > 1) return; // Only allow single digit
    
    const newOtp = [...formData.otp];
    newOtp[index] = value;
    setFormData(prev => ({ ...prev, otp: newOtp }));

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    // Handle backspace
    if (e.key === "Backspace" && !formData.otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    const newOtp = [...formData.otp];
    
    for (let i = 0; i < pastedData.length; i++) {
      if (/\d/.test(pastedData[i])) {
        newOtp[i] = pastedData[i];
      }
    }
    
    setFormData(prev => ({ ...prev, otp: newOtp }));
  };

  const startResendTimer = () => {
    setResendTimer(30);
    const timer = setInterval(() => {
      setResendTimer(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const validateStep1 = () => {
    const newErrors = {};
    
    if (!formData.emailOrPhone.trim()) {
      newErrors.emailOrPhone = "Email or phone number is required";
    } else {
      const isEmail = /\S+@\S+\.\S+/.test(formData.emailOrPhone);
      const isPhone = /^\d{10}$/.test(formData.emailOrPhone);
      if (!isEmail && !isPhone) {
        newErrors.emailOrPhone = "Please enter a valid email or 10-digit phone number";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    const otpValue = formData.otp.join("");
    
    if (otpValue.length !== 6) {
      newErrors.otp = "Please enter the complete 6-digit OTP";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = () => {
    const newErrors = {};
    
    if (!formData.newPassword) {
      newErrors.newPassword = "Password is required";
    } else if (formData.newPassword.length < 8) {
      newErrors.newPassword = "Password must be at least 8 characters";
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.newPassword)) {
      newErrors.newPassword = "Password must include uppercase, lowercase, and number";
    }

    if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!validateStep1()) return;

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setStep(2);
      startResendTimer();
    }, 1500);
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!validateStep2()) return;

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setStep(3);
    }, 1500);
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!validateStep3()) return;

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      navigate("/login");
    }, 1500);
  };

  const handleResendOtp = () => {
    if (resendTimer > 0) return;
    
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      startResendTimer();
    }, 1000);
  };

  const getPasswordStrength = () => {
    const password = formData.newPassword;
    if (!password) return { strength: 0, label: "", color: "" };
    
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z\d]/.test(password)) strength++;

    const levels = [
      { label: "Very Weak", color: "#ef4444" },
      { label: "Weak", color: "#f97316" },
      { label: "Fair", color: "#eab308" },
      { label: "Good", color: "#22c55e" },
      { label: "Strong", color: "#15803d" }
    ];

    return { strength, ...levels[Math.min(strength, 4)] };
  };

  const passwordStrength = getPasswordStrength();

  const getMaskedContact = () => {
    const contact = formData.emailOrPhone;
    if (contact.includes("@")) {
      const [name, domain] = contact.split("@");
      return `${name.slice(0, 2)}***@${domain}`;
    }
    return `${contact.slice(0, 2)}******${contact.slice(-2)}`;
  };

  return (
    <div className="auth-page">
      <div className="auth-container forgot-password-container">
        {/* Left Side - Branding */}
        <div className="auth-branding">
          <Link to="/" className="auth-logo">
            <span className="logo-icon">🌾</span>
            <span className="logo-text">KisaanBridge</span>
          </Link>
          <div className="branding-content">
            <h1>Reset Password</h1>
            <p>Don't worry, it happens to the best of us. Let's get you back into your account.</p>
            <div className="branding-features">
              <div className="branding-feature">
                <span className="feature-check">✓</span>
                <span>Secure OTP verification</span>
              </div>
              <div className="branding-feature">
                <span className="feature-check">✓</span>
                <span>Quick 3-step process</span>
              </div>
              <div className="branding-feature">
                <span className="feature-check">✓</span>
                <span>24/7 support available</span>
              </div>
            </div>
          </div>
          <div className="branding-decoration">
            <div className="decoration-circle circle-1"></div>
            <div className="decoration-circle circle-2"></div>
            <div className="decoration-circle circle-3"></div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="auth-form-container">
          {/* Progress Steps */}
          <div className="forgot-progress">
            <div className={`progress-step ${step >= 1 ? "active" : ""} ${step > 1 ? "completed" : ""}`}>
              <span className="step-icon">{step > 1 ? "✓" : "📧"}</span>
              <span className="step-label">Verify Identity</span>
            </div>
            <div className={`progress-line ${step > 1 ? "active" : ""}`}></div>
            <div className={`progress-step ${step >= 2 ? "active" : ""} ${step > 2 ? "completed" : ""}`}>
              <span className="step-icon">{step > 2 ? "✓" : "🔢"}</span>
              <span className="step-label">Enter OTP</span>
            </div>
            <div className={`progress-line ${step > 2 ? "active" : ""}`}></div>
            <div className={`progress-step ${step >= 3 ? "active" : ""}`}>
              <span className="step-icon">🔐</span>
              <span className="step-label">New Password</span>
            </div>
          </div>

          {/* Step 1: Enter Email/Phone */}
          {step === 1 && (
            <>
              <div className="auth-form-header">
                <div className="step-icon-large">🔑</div>
                <h2>Forgot Password?</h2>
                <p>No worries! Enter your email or phone number and we'll send you an OTP to reset your password.</p>
              </div>

              <form onSubmit={handleSendOtp} className="auth-form">
                <div className="form-group">
                  <label htmlFor="emailOrPhone">Email or Phone Number</label>
                  <div className="input-wrapper">
                    <span className="input-icon">📧</span>
                    <input
                      type="text"
                      id="emailOrPhone"
                      name="emailOrPhone"
                      placeholder="Enter your email or phone"
                      value={formData.emailOrPhone}
                      onChange={handleChange}
                      className={errors.emailOrPhone ? "input-error" : ""}
                    />
                  </div>
                  {errors.emailOrPhone && <span className="error-message">{errors.emailOrPhone}</span>}
                </div>

                <button 
                  type="submit" 
                  className={`btn btn-primary btn-full ${isLoading ? "loading" : ""}`}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className="spinner"></span>
                      <span>Sending OTP...</span>
                    </>
                  ) : (
                    <span>Send OTP</span>
                  )}
                </button>
              </form>
            </>
          )}

          {/* Step 2: Enter OTP */}
          {step === 2 && (
            <>
              <div className="auth-form-header">
                <div className="step-icon-large">📱</div>
                <h2>Verify OTP</h2>
                <p>We've sent a 6-digit code to <strong>{getMaskedContact()}</strong>. Enter it below to continue.</p>
              </div>

              <form onSubmit={handleVerifyOtp} className="auth-form">
                <div className="form-group">
                  <label>Enter 6-digit OTP</label>
                  <div className="otp-inputs" onPaste={handleOtpPaste}>
                    {formData.otp.map((digit, index) => (
                      <input
                        key={index}
                        id={`otp-${index}`}
                        type="text"
                        inputMode="numeric"
                        maxLength="1"
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(index, e)}
                        className={`otp-input ${errors.otp ? "input-error" : ""}`}
                      />
                    ))}
                  </div>
                  {errors.otp && <span className="error-message center">{errors.otp}</span>}
                </div>

                <div className="resend-section">
                  <p>
                    Didn't receive the code?{" "}
                    <button 
                      type="button"
                      className={`resend-btn ${resendTimer > 0 ? "disabled" : ""}`}
                      onClick={handleResendOtp}
                      disabled={resendTimer > 0}
                    >
                      {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend OTP"}
                    </button>
                  </p>
                </div>

                <div className="form-buttons">
                  <button 
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setStep(1)}
                  >
                    Back
                  </button>
                  <button 
                    type="submit" 
                    className={`btn btn-primary ${isLoading ? "loading" : ""}`}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <span className="spinner"></span>
                        <span>Verifying...</span>
                      </>
                    ) : (
                      <span>Verify OTP</span>
                    )}
                  </button>
                </div>
              </form>
            </>
          )}

          {/* Step 3: New Password */}
          {step === 3 && (
            <>
              <div className="auth-form-header">
                <div className="step-icon-large">🔐</div>
                <h2>Create New Password</h2>
                <p>Your identity has been verified. Set your new password below.</p>
              </div>

              <form onSubmit={handleResetPassword} className="auth-form">
                <div className="form-group">
                  <label htmlFor="newPassword">New Password</label>
                  <div className="input-wrapper">
                    <span className="input-icon">🔒</span>
                    <input
                      type={showPassword ? "text" : "password"}
                      id="newPassword"
                      name="newPassword"
                      placeholder="Create a strong password"
                      value={formData.newPassword}
                      onChange={handleChange}
                      className={errors.newPassword ? "input-error" : ""}
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? "🙈" : "👁️"}
                    </button>
                  </div>
                  {formData.newPassword && (
                    <div className="password-strength">
                      <div className="strength-bar">
                        <div 
                          className="strength-fill" 
                          style={{ 
                            width: `${(passwordStrength.strength / 5) * 100}%`,
                            backgroundColor: passwordStrength.color 
                          }}
                        ></div>
                      </div>
                      <span className="strength-label" style={{ color: passwordStrength.color }}>
                        {passwordStrength.label}
                      </span>
                    </div>
                  )}
                  {errors.newPassword && <span className="error-message">{errors.newPassword}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="confirmPassword">Confirm New Password</label>
                  <div className="input-wrapper">
                    <span className="input-icon">🔒</span>
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      id="confirmPassword"
                      name="confirmPassword"
                      placeholder="Confirm your new password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className={errors.confirmPassword ? "input-error" : ""}
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? "🙈" : "👁️"}
                    </button>
                  </div>
                  {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
                </div>

                <button 
                  type="submit" 
                  className={`btn btn-primary btn-full ${isLoading ? "loading" : ""}`}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className="spinner"></span>
                      <span>Resetting Password...</span>
                    </>
                  ) : (
                    <span>Reset Password</span>
                  )}
                </button>
              </form>
            </>
          )}

          <div className="auth-footer">
            <p>
              Remember your password?{" "}
              <Link to="/login" className="auth-link">
                Back to Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
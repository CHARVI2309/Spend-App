/**
 * AuthPage — Login and signup forms
 * Uses RTK Query mutations via useAuth hook
 */

import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import ThemePicker from "./ThemePicker";

export default function AuthPage() {
  const { login, signup, isLoggingIn, isSigningUp, loginError, signupError } = useAuth();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const isSignup = mode === "signup";
  const isSubmitting = isLoggingIn || isSigningUp;
  const error = isSignup ? signupError : loginError;

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (isSignup) {
        await signup({ name, email, password });
      } else {
        await login({ email, password });
      }
    } catch {
      // Errors displayed via RTK Query error state
    }
  }

  function switchMode(next) {
    setMode(next);
    setName("");
    setEmail("");
    setPassword("");
  }

  return (
    <div className="auth-page">
      <div className="auth-top">
        <ThemePicker />
      </div>

      <div className="auth-card card">
        {/* Logo */}
        <div className="auth-welcome">
          <h1 className="logo">
            Spend<span>.</span>
          </h1>
          <p className="auth-hero">
            {isSignup
              ? "Welcome! Create your account to start tracking expenses."
              : "Welcome back! Sign in to manage your spending."}
          </p>
        </div>

        {/* Tabs */}
        <div className="auth-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={!isSignup}
            className={`auth-tab ${!isSignup ? "active" : ""}`}
            onClick={() => switchMode("login")}
          >
            Log in
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isSignup}
            className={`auth-tab ${isSignup ? "active" : ""}`}
            onClick={() => switchMode("signup")}
          >
            Sign up
          </button>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="error-banner" role="alert" aria-live="polite">
            {error}
          </div>
        )}

        {/* Form */}
        <form className="form auth-form" onSubmit={handleSubmit} noValidate>
          {isSignup && (
            <div className="field">
              <label htmlFor="auth-name">Full name</label>
              <input
                id="auth-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                required
                autoComplete="name"
                disabled={isSubmitting}
              />
            </div>
          )}

          <div className="field">
            <label htmlFor="auth-email">Email</label>
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              autoComplete="email"
              disabled={isSubmitting}
            />
          </div>

          <div className="field">
            <label htmlFor="auth-password">Password</label>
            <div className="password-wrap">
              <input
                id="auth-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isSignup ? "At least 6 characters" : "Your password"}
                required
                minLength={isSignup ? 6 : undefined}
                autoComplete={isSignup ? "new-password" : "current-password"}
                disabled={isSubmitting}
              />
              <button
                type="button"
                className="btn-show-password"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                tabIndex={-1}
              >
                {showPassword ? "🙈" : "👁"}
              </button>
            </div>
          </div>

          <button type="submit" className="btn-primary" disabled={isSubmitting}>
            {isSubmitting ? (
              <span className="btn-loading">
                <span className="spinner" aria-hidden="true" />
                {isSignup ? "Creating account…" : "Signing in…"}
              </span>
            ) : isSignup ? (
              "Create account"
            ) : (
              "Log in"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

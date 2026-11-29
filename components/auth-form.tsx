"use client";

import Link from "next/link";
import { useState } from "react";
import { BookOpen, Eye, EyeOff, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";

type Mode = "login" | "register" | "forgot";

export default function AuthForm({ mode }: { mode: Mode }) {
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const title = mode === "login" ? "Welcome back" : mode === "register" ? "Create your student account" : "Reset your password";
  const subtitle = mode === "login"
    ? "Sign in with your registered mobile number."
    : mode === "register"
      ? "Send a registration request to EXAM LIBRARY."
      : "Verify your registered mobile number to reset your password.";

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const data = new FormData(event.currentTarget);
    if (mode === "register" && data.get("password") !== data.get("confirmPassword")) {
      setError("Passwords do not match. Please check and try again.");
      return;
    }
    setSubmitted(true);
  }

  return <main className="auth-shell">
    <section className="auth-brand-panel">
      <Link href="/" className="auth-brand"><img className="auth-brand-logo" src="/exam-library/exam-library-logo.svg" alt="" /><span>EXAM LIBRARY<small>YOUR STUDY SPACE</small></span></Link>
      <div className="auth-brand-copy"><span className="auth-kicker">A BETTER PLACE TO FOCUS</span><h1>Your study routine,<br/>made simpler.</h1><p>Library information and your student services in one organized space.</p><div className="auth-feature"><ShieldCheck size={18}/> A dedicated student portal experience</div></div>
      <small className="auth-brand-foot">© {new Date().getFullYear()} EXAM LIBRARY</small>
    </section>
    <section className="auth-form-panel">
      <div className="auth-form-wrap">
        <Link href="/" className="auth-back">← Back to student portal</Link>
        <div className="auth-mobile-logo"><img className="auth-brand-logo" src="/exam-library/exam-library-logo.svg" alt="" /><b>EXAM LIBRARY</b></div>
        <div className="auth-heading"><div className="auth-icon"><BookOpen size={22}/></div><h2>{title}</h2><p>{subtitle}</p></div>
        {submitted ? <div className="auth-success"><CheckCircle2 size={28}/><strong>{mode === "register" ? "Registration request prepared" : mode === "forgot" ? "Reset request prepared" : "Sign-in form submitted"}</strong><p>{mode === "register" ? "This preview does not create an account. In the live system, your request will remain Pending Approval until the library verifies it." : mode === "forgot" ? "OTP delivery and password reset are not connected in this frontend preview. No SMS was sent and no password was changed." : "Authentication is not connected yet. No account session was created."}</p><button className="primary-btn" onClick={() => setSubmitted(false)}>Back to form</button></div> :
        <form className="auth-form" onSubmit={submit}>
          {mode === "register" && <label>Full Name<input name="fullName" required minLength={2} placeholder="Enter your full name" autoComplete="name"/></label>}
          <label>Mobile Number<input name="mobile" required type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} minLength={10} placeholder="Enter 10-digit mobile number" autoComplete="tel"/></label>
          {mode !== "forgot" && <label>Password<div className="password-wrap"><input name="password" required minLength={8} type={showPassword?"text":"password"} placeholder="At least 8 characters" autoComplete={mode==="login"?"current-password":"new-password"}/><button type="button" aria-label="Toggle password visibility" onClick={()=>setShowPassword(v=>!v)}>{showPassword?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></label>}
          {mode === "register" && <label>Confirm Password<input name="confirmPassword" required minLength={8} type="password" placeholder="Enter password again" autoComplete="new-password"/></label>}
          {mode === "login" && <div className="auth-inline"><span>Secure student access</span><Link href="/forgot-password">Forgot password?</Link></div>}
          {mode === "forgot" && <p className="auth-preview-note">OTP-based reset will be connected during backend integration.</p>}
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button className="primary-btn auth-submit" type="submit">{mode==="login"?"Sign in":mode==="register"?"Submit registration":"Continue"} <ArrowRight size={17}/></button>
        </form>}
        {mode==="login" && <p className="auth-switch">New to EXAM LIBRARY? <Link href="/register">Create an account</Link></p>}
        {mode==="register" && <p className="auth-switch">Already registered? <Link href="/login">Sign in</Link></p>}
        {mode==="forgot" && <p className="auth-switch"><Link href="/login">Return to sign in</Link></p>}
        <div className="auth-preview-note">Frontend preview only · Authentication and OTP delivery are not connected.</div>
      </div>
    </section>
  </main>;
}

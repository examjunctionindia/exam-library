"use client";

import Link from "next/link";
import { useState } from "react";
import { BookOpen, Eye, EyeOff, ArrowRight, ShieldCheck, CheckCircle2, Phone, KeyRound } from "lucide-react";

type Mode = "login" | "register" | "forgot";
export default function AuthForm({ mode }: { mode: Mode }) {
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState<"mobile" | "otp" | "password">("mobile");
  const title = mode === "login" ? "Welcome back" : mode === "register" ? "Create your student account" : "Reset your password";
  const subtitle = mode === "login" ? "Sign in with your registered mobile number." : mode === "register" ? "Send a registration request to EXAM LIBRARY." : "Verify your registered mobile number to reset your password.";
  return <main className="auth-shell">
    <section className="auth-brand-panel">
      <Link href="/" className="auth-brand"><span className="brand-mark">E</span><span>EXAM LIBRARY<small>YOUR STUDY SPACE</small></span></Link>
      <div className="auth-brand-copy"><span className="auth-kicker">A BETTER PLACE TO FOCUS</span><h1>Your study routine,<br/>made simpler.</h1><p>Library information and your student services in one organized space.</p><div className="auth-feature"><ShieldCheck size={18}/> A dedicated student portal experience</div></div>
      <small className="auth-brand-foot">© {new Date().getFullYear()} EXAM LIBRARY</small>
    </section>
    <section className="auth-form-panel">
      <div className="auth-form-wrap">
        <Link href="/" className="auth-back">← Back to student portal</Link>
        <div className="auth-mobile-logo"><span className="brand-mark">E</span><b>EXAM LIBRARY</b></div>
        <div className="auth-heading"><div className="auth-icon">{mode === "forgot" ? <KeyRound size={22}/> : <BookOpen size={22}/>}</div><h2>{title}</h2><p>{subtitle}</p></div>
        {submitted ? <div className="auth-success"><CheckCircle2 size={28}/><strong>{mode === "register" ? "Registration request noted" : mode === "forgot" ? "Reset request noted" : "Sign-in preview"}</strong><p>This is a frontend preview only. No account was created, no login was performed, and no OTP was sent. Backend integration is still pending.</p><button className="primary-btn" onClick={()=>{setSubmitted(false);setStep("mobile");}}>Back to form</button></div> :
        <form className="auth-form" onSubmit={e=>{e.preventDefault(); if(mode==="forgot" && step==="mobile"){setStep("otp");return;} if(mode==="forgot" && step==="otp"){setStep("password");return;} setSubmitted(true);}}>
          {mode === "register" && <label>Full Name<input required minLength={2} placeholder="Enter your full name" autoComplete="name"/></label>}
          {mode === "register" && <label>Mobile Number<input required type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} placeholder="10-digit mobile number" autoComplete="tel"/></label>}
          {mode === "login" && <label>Mobile Number<input required type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} placeholder="Enter registered mobile number" autoComplete="tel"/></label>}
          {mode === "forgot" && step === "mobile" && <label>Registered Mobile Number<input required type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} placeholder="Enter registered mobile number"/></label>}
          {mode === "forgot" && step === "otp" && <><label>OTP<input required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} placeholder="Enter 6-digit OTP"/></label><p className="auth-preview-note">OTP delivery will work after backend integration.</p></>}
          {mode === "forgot" && step === "password" && <><label>New Password<div className="password-wrap"><input required minLength={8} type={showPassword?"text":"password"} placeholder="Create a new password"/><button type="button" aria-label="Toggle password visibility" onClick={()=>setShowPassword(v=>!v)}>{showPassword?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></label><label>Confirm New Password<input required minLength={8} type="password" placeholder="Re-enter new password"/></label></>}
          {(mode === "login" || mode === "register") && <label>Password<div className="password-wrap"><input required minLength={8} type={showPassword?"text":"password"} placeholder="Enter password" autoComplete={mode==="login"?"current-password":"new-password"}/><button type="button" aria-label="Toggle password visibility" onClick={()=>setShowPassword(v=>!v)}>{showPassword?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></label>}
          {mode === "register" && <label>Confirm Password<input required minLength={8} type="password" placeholder="Re-enter password"/></label>}
          {mode === "login" && <div className="auth-inline"><label className="remember"><input type="checkbox"/> Remember me</label><Link href="/forgot-password">Forgot password?</Link></div>}
          {mode === "register" && <p className="auth-preview-note">After backend approval, your account status will be Pending until the library verifies your request.</p>}
          <button className="primary-btn auth-submit" type="submit">{mode==="login"?"Sign in":mode==="register"?"Submit registration":step==="mobile"?"Send OTP":step==="otp"?"Verify OTP":"Reset password"} <ArrowRight size={17}/></button>
        </form>}
        {mode==="login" && <p className="auth-switch">New to EXAM LIBRARY? <Link href="/register">Create an account</Link></p>}
        {mode==="register" && <p className="auth-switch">Already registered? <Link href="/login">Sign in</Link></p>}
        {mode==="forgot" && <p className="auth-switch"><Link href="/login">Return to sign in</Link></p>}
        <div className="auth-preview-note">Frontend preview only · Authentication and OTP services will be connected later.</div>
      </div>
    </section>
  </main>;
}

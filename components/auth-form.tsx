"use client";

import Link from "next/link";
import { useState } from "react";
import { BookOpen, Eye, EyeOff, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";

type Mode = "login" | "register" | "forgot";
export default function AuthForm({ mode }: { mode: Mode }) {
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const title = mode === "login" ? "Welcome back" : mode === "register" ? "Create your student account" : "Reset your password";
  const subtitle = mode === "login" ? "Sign in to access your library account." : mode === "register" ? "Register to get started with EXAM LIBRARY." : "Enter your registered email to request a reset link.";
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
        <div className="auth-heading"><div className="auth-icon"><BookOpen size={22}/></div><h2>{title}</h2><p>{subtitle}</p></div>
        {submitted ? <div className="auth-success"><CheckCircle2 size={28}/><strong>Preview action received</strong><p>This frontend preview is not connected to an authentication service. No account was created and no email was sent.</p><button className="primary-btn" onClick={()=>setSubmitted(false)}>Back to form</button></div> :
        <form className="auth-form" onSubmit={e=>{e.preventDefault();setSubmitted(true);}}>
          {mode === "register" && <label>Full name<input required minLength={2} placeholder="Enter your full name" autoComplete="name"/></label>}
          {mode !== "forgot" && <label>{mode === "login" ? "Email or phone number" : "Email address"}<input required type={mode==="login"?"text":"email"} placeholder={mode==="login"?"Enter email or phone number":"name@example.com"} autoComplete={mode==="login"?"username":"email"}/></label>}
          {mode === "forgot" && <label>Registered email address<input required type="email" placeholder="name@example.com" autoComplete="email"/></label>}
          {mode !== "forgot" && <label>Password<div className="password-wrap"><input required minLength={8} type={showPassword?"text":"password"} placeholder="Enter password" autoComplete={mode==="login"?"current-password":"new-password"}/><button type="button" aria-label="Toggle password visibility" onClick={()=>setShowPassword(v=>!v)}>{showPassword?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></label>}
          {mode === "register" && <label>Phone number <span className="optional">(optional)</span><input type="tel" inputMode="tel" placeholder="Enter phone number" autoComplete="tel"/></label>}
          {mode === "login" && <div className="auth-inline"><label className="remember"><input type="checkbox"/> Remember me</label><Link href="/forgot-password">Forgot password?</Link></div>}
          {mode === "register" && <label className="remember terms-check"><input required type="checkbox"/> I agree to follow the library rules and terms.</label>}
          <button className="primary-btn auth-submit" type="submit">{mode==="login"?"Sign in":mode==="register"?"Create account":"Request reset"} <ArrowRight size={17}/></button>
        </form>}
        {mode==="login" && <p className="auth-switch">New to EXAM LIBRARY? <Link href="/register">Create an account</Link></p>}
        {mode==="register" && <p className="auth-switch">Already registered? <Link href="/login">Sign in</Link></p>}
        {mode==="forgot" && <p className="auth-switch"><Link href="/login">Return to sign in</Link></p>}
        <div className="auth-preview-note">Frontend preview only · Authentication will be connected in a later phase.</div>
      </div>
    </section>
  </main>;
}

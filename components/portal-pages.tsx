"use client";

import { useState } from "react";
import { BookOpen, Users, Armchair, CalendarCheck, Wallet, Bell, ClipboardList, Settings, ShieldCheck, Search, Plus, ArrowUpRight } from "lucide-react";

export function AccessForm({ mode }: { mode: "login" | "register" }) {
  const [notice, setNotice] = useState("");
  const isLogin = mode === "login";
  return <main className="auth-wrap">
    <section className="auth-card">
      <a className="brand" href="/">EXAM LIBRARY<span>YOUR STUDY SPACE</span></a>
      <div className="eyebrow" style={{marginTop:34}}>{isLogin ? "WELCOME BACK" : "GET STARTED"}</div>
      <h1>{isLogin ? "Student Login" : "Student Registration"}</h1>
      <p className="placeholder">{isLogin ? "Sign in to view your library account." : "Submit your details to request library admission."}</p>
      <form onSubmit={(e)=>{e.preventDefault();setNotice("Preview only: account services will activate after secure backend and database setup.");}}>
        {!isLogin && <label>Full Name<input required placeholder="Enter your full name"/></label>}
        <label>Mobile Number<input required inputMode="numeric" pattern="[0-9]{10}" placeholder="10-digit mobile number"/></label>
        {isLogin ? <label>Password<input required type="password" placeholder="Enter password"/></label> : <>
          <label>Email (optional)<input type="email" placeholder="Enter email address"/></label>
          <label>Create Password<input required type="password" minLength={8} placeholder="At least 8 characters"/></label>
          <label>Preferred Shift<select defaultValue=""><option value="" disabled>Select shift</option><option>Morning</option><option>Afternoon</option><option>Evening</option><option>Full Day</option></select></label>
        </>}
        <button className="primary-btn" type="submit">{isLogin ? "Login" : "Submit Registration"}</button>
      </form>
      {notice && <p className="notice">{notice}</p>}
      <p className="placeholder" style={{marginTop:18}}>{isLogin ? <>New student? <a href="/register" style={{color:"var(--blue)"}}>Register here</a></> : <>Already registered? <a href="/login" style={{color:"var(--blue)"}}>Login</a></>}</p>
      <a href="/" className="back-link">← Back to student preview</a>
    </section>
  </main>;
}

const metrics = [
  { label:"Total Students", value:"—", note:"No live records yet", icon:Users },
  { label:"Available Seats", value:"—", note:"Configure total seats first", icon:Armchair },
  { label:"Today's Attendance", value:"—", note:"Attendance not connected", icon:CalendarCheck },
  { label:"Pending Fees", value:"—", note:"No payment records yet", icon:Wallet }
];

function Panel({ role }: { role: "owner" | "staff" }) {
  const isOwner = role === "owner";
  const links = isOwner
    ? ["Overview","Students & Admissions","Seat Management","Membership Plans","Fees & Payments","Attendance","Staff & Roles","Notifications","Reports","Library Settings"]
    : ["Overview","Student Check-in","Seat Status","Attendance Register","Fee Status","Notifications"];
  const [active, setActive] = useState("Overview");
  const [query, setQuery] = useState("");
  return <div className="shell">
    <aside className="sidebar"><a className="brand" href="/">EXAM LIBRARY<span>{isOwner ? "FOUNDER / OWNER PANEL" : "STAFF PANEL"}</span></a>
      <nav className="nav">{links.map((x,i)=>{const Icon=[ClipboardList,Users,Armchair,BookOpen,Wallet,CalendarCheck,ShieldCheck,Bell,ArrowUpRight,Settings][i] || ClipboardList;return <button key={x} className={active===x?"active":""} onClick={()=>setActive(x)}><Icon size={17} style={{verticalAlign:"middle",marginRight:9}}/>{x}</button>;})}</nav>
      <div className="side-foot">Independent EXAM LIBRARY system<br/>Role: {isOwner ? "Founder / Owner" : "Staff"} · Preview only</div>
    </aside>
    <main className="main">
      <header className="topbar"><div><div className="eyebrow">{isOwner ? "MANAGEMENT CONSOLE" : "OPERATIONS CONSOLE"}</div><div style={{fontWeight:800,marginTop:5}}>{active}</div></div><div className="top-actions"><a className="icon-btn" href="/">Student Site</a><div className="avatar">{isOwner?"O":"T"}</div></div></header>
      <section className="welcome"><div><div className="eyebrow" style={{color:"#c8d8ff"}}>{isOwner?"FOUNDER / OWNER":"LIBRARY STAFF"}</div><h1>{isOwner?"Library at a glance":"Daily library operations"}</h1><p>{isOwner?"Manage admissions, seats, staff, fees and reports from one place.":"Manage student check-in, attendance and seat status."}</p></div><div className="welcome-badge">Preview mode</div></section>
      <div className="section-title"><h2>Key Overview</h2><small>Live database not connected</small></div>
      <section className="grid">{metrics.map((m)=><div className="card" key={m.label}><div className="card-icon"><m.icon size={19}/></div><div className="stat-label">{m.label}</div><div className="stat-value">{m.value}</div><div className="stat-note">{m.note}</div></div>)}</section>
      <div className="section-title"><h2>{active}</h2><small>Actions will be enabled after backend setup</small></div>
      <section className="card">
        <div className="top-actions" style={{justifyContent:"space-between",flexWrap:"wrap"}}><div><strong>{active} workspace</strong><p className="placeholder">This is a visual workflow preview. No student records or operational changes are being saved.</p></div>{isOwner && <button className="primary-btn compact" onClick={()=>setActive("Students & Admissions")}><Plus size={16}/> Add Student</button>}</div>
        <div className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={"Search "+active.toLowerCase()+" (demo only)"}/></div>
        <div className="placeholder" style={{padding:"18px 0"}}>{query ? "Search preview: live results require database connection." : "No live data yet. Planned workflows, role permissions, validation, and audit logs will be connected in the backend phase."}</div>
      </section>
    </main>
  </div>;
}

export function OwnerPanel() { return <Panel role="owner"/>; }
export function StaffPanel() { return <Panel role="staff"/>; }
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Armchair, CalendarCheck, Wallet, Bell, Moon, Sun, Home, Library, Settings, CircleHelp, CreditCard, UserRound, ChevronRight } from "lucide-react";

const pages = ["Home", "My Library", "My Seat", "Attendance", "Fees & Payments", "Membership", "Notifications", "Library Rules", "Help & Support", "Settings"];
const icons = [Home, Library, Armchair, CalendarCheck, Wallet, CreditCard, Bell, BookOpen, CircleHelp, Settings];

export default function StudentDashboard() {
  const [page, setPage] = useState("Home");
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("exam-library-theme");
    const isDark = saved === "dark";
    setDark(isDark);
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
  }, []);
  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    localStorage.setItem("exam-library-theme", next ? "dark" : "light");
  }
  const nav = (mobile = false) => (mobile ? [0,1,2,4,9] : pages.map((_,i)=>i)).map((index) => {
    const Icon = icons[index];
    return <button key={pages[index]} className={page === pages[index] ? "active" : ""} onClick={() => setPage(pages[index])}><Icon size={mobile ? 17 : 18} style={{verticalAlign:"middle",marginRight:mobile?3:10}} />{pages[index]}</button>;
  });
  return <div className="shell">
    <aside className="sidebar">
      <div className="brand">EXAM LIBRARY<span>YOUR STUDY SPACE</span></div>
      <nav className="nav">{nav()}</nav>
      <div className="side-foot">A focused place to learn.<br/>Student Portal · Preview v0.1</div>
    </aside>
    <main className="main">
      <header className="topbar">
        <div><div className="eyebrow">Student Portal</div><div style={{fontWeight:800,marginTop:5}}>{page}</div></div>
        <div className="top-actions"><button className="icon-btn" aria-label="Toggle theme" onClick={toggleTheme}>{dark ? <Sun size={18}/> : <Moon size={18}/>}</button><div className="avatar">S</div></div>
      </header>
      {page === "Home" ? <>
        <motion.section className="welcome" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}>
          <div><div className="eyebrow" style={{color:"#c8d8ff"}}>WELCOME TO YOUR LIBRARY</div><h1>Your learning space,<br/>all in one place.</h1><p>Keep your study routine organized and stay on track.</p></div>
          <div className="welcome-badge">✦ &nbsp; Student Dashboard</div>
        </motion.section>
        <div className="section-title"><h2>Your Overview</h2><small>Demo preview · not connected to live data</small></div>
        <section className="grid">
          {[
            {label:"Membership",value:"Not assigned",note:"Membership details will appear here",icon:UserRound},
            {label:"Seat Number",value:"—",note:"Seat allocation pending",icon:Armchair},
            {label:"Attendance",value:"—",note:"Attendance record pending",icon:CalendarCheck},
            {label:"Pending Fees",value:"—",note:"Fee details pending",icon:Wallet}
          ].map((item)=><div className="card" key={item.label}><div className="card-icon"><item.icon size={19}/></div><div className="stat-label">{item.label}</div><div className="stat-value">{item.value}</div><div className="stat-note">{item.note}</div></div>)}
        </section>
        <div className="section-title"><h2>Quick Access</h2><small>Go to a section</small></div>
        <section className="quick-grid">
          {[["My Library","Browse your library"],["My Seat","Seat information"],["Attendance","View attendance"],["Fees & Payments","Fee overview"]].map(([name,desc],i)=><button className="quick" key={name} onClick={()=>setPage(name)}><b>{["▤","▣","◷","₹"][i]}</b>{name}<small>{desc}</small></button>)}
        </section>
        <section className="bottom-grid">
          <div className="card"><div className="section-title" style={{margin:"0 0 8px"}}><h2>Recent Updates</h2><Bell size={18}/></div><div className="row"><div><strong>Welcome to EXAM LIBRARY</strong><small>Demo notification · Connect backend later</small></div><span className="pill">Info</span></div><div className="placeholder" style={{paddingTop:10}}>Live notifications will appear here after backend integration.</div></div>
          <div className="card"><div className="section-title" style={{margin:"0 0 8px"}}><h2>Membership Status</h2><ChevronRight size={18}/></div><div className="stat-value">Awaiting setup</div><p className="placeholder">Your membership dates and status will be shown here once your account is configured.</p></div>
        </section>
      </> : <section className="card" style={{marginTop:24,minHeight:260}}><div className="card-icon"><BookOpen size={20}/></div><h2>{page}</h2><p className="placeholder">This section is part of the EXAM LIBRARY student portal plan. Its live features will be added after the backend, database, and access rules are designed.</p><span className="pill">Coming in a later phase</span></section>}
    </main>
    <nav className="mobile-nav">{nav(true)}</nav>
  </div>;
}
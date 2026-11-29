"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Home, BookOpen, Armchair, CalendarDays, Wallet, CreditCard, Bell, FileText,
  CircleHelp, Settings, Moon, Sun, Search, ChevronRight, Menu, X, UserRound,
  Clock3, CheckCircle2, AlertCircle, MapPin, Phone, Mail, LogOut, Download,
  ShieldCheck, LifeBuoy, CalendarCheck, BadgeIndianRupee, LayoutDashboard
} from "lucide-react";

type Page = "Home" | "My Library" | "Seat Availability" | "My Seat" | "Attendance" | "Membership" | "Fees & Payments" | "Payment History" | "Notifications" | "Library Rules" | "Help & Support" | "My Profile" | "Settings";

const pages: { name: Page; icon: typeof Home; group: string }[] = [
  { name: "Home", icon: Home, group: "Overview" },
  { name: "My Library", icon: BookOpen, group: "Library" },
  { name: "Seat Availability", icon: LayoutDashboard, group: "Library" },
  { name: "My Seat", icon: Armchair, group: "Library" },
  { name: "Attendance", icon: CalendarDays, group: "My Account" },
  { name: "Membership", icon: ShieldCheck, group: "My Account" },
  { name: "Fees & Payments", icon: Wallet, group: "My Account" },
  { name: "Payment History", icon: CreditCard, group: "My Account" },
  { name: "Notifications", icon: Bell, group: "Information" },
  { name: "Library Rules", icon: FileText, group: "Information" },
  { name: "Help & Support", icon: LifeBuoy, group: "Information" },
  { name: "My Profile", icon: UserRound, group: "Account" },
  { name: "Settings", icon: Settings, group: "Account" }
];

const demoSeatRows = ["A", "B", "C", "D", "E"];
const demoSeats = demoSeatRows.flatMap(row => Array.from({ length: 8 }, (_, i) => ({
  id: row + (i + 1), status: (row === "A" && i < 3) || (row === "C" && i === 4) || (row === "E" && i === 1) ? "Occupied" : (row === "B" && i === 5 ? "Maintenance" : "Available")
})));

const initialNotifications = [
  { id: 1, title: "Welcome to EXAM LIBRARY", body: "Your student portal preview is ready. Your actual account details will appear after registration.", date: "Today", read: false, type: "General" },
  { id: 2, title: "Membership information", body: "Membership plans and renewal information will be published by the library management.", date: "Yesterday", read: false, type: "Important" },
  { id: 3, title: "Library hours", body: "Please check the library notice board for the currently applicable opening hours.", date: "Earlier", read: true, type: "Notice" }
];

function StatCard({ icon: Icon, label, value, note }: { icon: typeof Home; label: string; value: string; note: string }) {
  return <div className="card stat-card"><div className="card-icon"><Icon size={19}/></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-note">{note}</div></div>;
}
function SectionHeading({ title, note }: { title: string; note?: string }) {
  return <div className="section-title"><div><h2>{title}</h2>{note && <small>{note}</small>}</div></div>;
}
function EmptyState({ title, text }: { title: string; text: string }) {
  return <div className="empty-state"><div className="empty-icon"><BookOpen size={24}/></div><strong>{title}</strong><p>{text}</p></div>;
}

export default function StudentDashboard() {
  const [page, setPage] = useState<Page>("Home");
  const [dark, setDark] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [search, setSearch] = useState("");
  const [seatFilter, setSeatFilter] = useState("All");
  const [selectedSeat, setSelectedSeat] = useState("B3");
  const [notifications, setNotifications] = useState(initialNotifications);
  const [profileName, setProfileName] = useState("Student Name");
  const [profilePhone, setProfilePhone] = useState("");
  const [supportMessage, setSupportMessage] = useState("");
  const [supportSent, setSupportSent] = useState(false);
  const [notice, setNotice] = useState("");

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
  function go(next: Page) {
    setPage(next); setMobileMenu(false); setSearch(""); setNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  const unread = notifications.filter(n => !n.read).length;
  const filteredSeats = useMemo(() => demoSeats.filter(s => seatFilter === "All" || s.status === seatFilter), [seatFilter]);
  const filteredLibrary = useMemo(() => ["Reading Hall", "Quiet Study Zone", "General Study Area", "Reference Section"].filter(x => x.toLowerCase().includes(search.toLowerCase())), [search]);

  function renderPage() {
    switch (page) {
      case "Home":
        return <>
          <motion.section className="welcome" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div><div className="eyebrow light">WELCOME TO YOUR LIBRARY</div><h1>Your learning space,<br/>all in one place.</h1><p>Keep your study routine organized and stay on track.</p></div>
            <div className="welcome-badge"><BookOpen size={19}/> Student Dashboard</div>
          </motion.section>
          <SectionHeading title="Your Overview" note="Demo preview · no live student data connected"/>
          <div className="grid">
            <StatCard icon={ShieldCheck} label="Membership" value="Not assigned" note="Membership details pending"/>
            <StatCard icon={Armchair} label="Seat Number" value="—" note="Seat allocation pending"/>
            <StatCard icon={CalendarCheck} label="Attendance" value="—" note="Attendance record pending"/>
            <StatCard icon={BadgeIndianRupee} label="Pending Fees" value="—" note="Fee details pending"/>
          </div>
          <SectionHeading title="Quick Access" note="Open a student portal section"/>
          <div className="quick-grid">
            {[
              { title: "My Library", desc: "Library information", icon: BookOpen },
              { title: "Seat Availability", desc: "Explore available seats", icon: LayoutDashboard },
              { title: "Attendance", desc: "Attendance overview", icon: CalendarDays },
              { title: "Fees & Payments", desc: "Fees and payment history", icon: Wallet }
            ].map(item => <button className="quick" key={item.title} onClick={() => go(item.title as Page)}><span className="quick-icon"><item.icon size={21}/></span><b>{item.title}</b><small>{item.desc}</small><ChevronRight className="quick-arrow" size={17}/></button>)}
          </div>
          <div className="bottom-grid">
            <div className="card"><div className="card-heading"><h2>Recent Updates</h2><button className="text-button" onClick={() => go("Notifications")}>View all</button></div>
              {notifications.slice(0,2).map(n => <div className="notice-row" key={n.id}><span className="notice-dot"/><div><strong>{n.title}</strong><small>{n.date} · {n.type}</small></div></div>)}
            </div>
            <div className="card"><div className="card-heading"><h2>Need help?</h2><LifeBuoy size={19}/></div><p className="muted">Have a question about membership, seats, or library services?</p><button className="primary-btn" onClick={() => go("Help & Support")}>Contact support <ChevronRight size={16}/></button></div>
          </div>
        </>;
      case "My Library":
        return <><SectionHeading title="My Library" note="Library facilities and information"/><div className="search-box"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search library sections..."/></div><div className="grid two-col">{filteredLibrary.map((item,i)=><div className="card facility-card" key={item}><div className="card-icon"><BookOpen size={20}/></div><h3>{item}</h3><p className="muted">Information and access details will be provided by the library.</p><span className="pill">Details pending</span></div>)}</div><div className="info-banner"><AlertCircle size={19}/><span>Library timings, facilities, and access conditions are confirmed by the library management.</span></div></>;
      case "Seat Availability":
        return <><SectionHeading title="Seat Availability" note="Illustrative seat layout · not live availability"/><div className="card"><div className="card-heading"><h2>Seat map</h2><span className="pill">Demo layout</span></div><div className="seat-legend"><span><i className="seat-dot available"/> Available</span><span><i className="seat-dot occupied"/> Occupied</span><span><i className="seat-dot maintenance"/> Unavailable</span></div><div className="seat-grid">{filteredSeats.map(seat=><button key={seat.id} disabled={seat.status!=="Available"} className={`seat ${seat.status.toLowerCase()} ${selectedSeat===seat.id?"selected":""}`} onClick={()=>setSelectedSeat(seat.id)}>{seat.id}</button>)}</div><div className="seat-selection"><div><small>Selected seat</small><strong>{selectedSeat}</strong></div><p className="muted">This is a sample layout. Seat selection does not reserve a real seat.</p></div></div><div className="filter-row"><span>Filter seats</span>{["All","Available","Occupied","Maintenance"].map(f=><button key={f} className={seatFilter===f?"filter active-filter":"filter"} onClick={()=>setSeatFilter(f)}>{f}</button>)}</div></>;
      case "My Seat":
        return <><SectionHeading title="My Seat" note="Your current seat allocation"/><div className="card seat-summary"><div className="card-icon"><Armchair size={22}/></div><div><div className="eyebrow">ASSIGNED SEAT</div><div className="big-value">Not assigned</div><p className="muted">Your seat details will appear here after the library allocates a seat.</p></div></div><div className="grid two-col"><StatCard icon={MapPin} label="Floor / Section" value="—" note="Not assigned"/><StatCard icon={Clock3} label="Seat timing" value="—" note="Not assigned"/></div><div className="info-banner"><AlertCircle size={19}/><span>Seat requests and changes must be confirmed by authorized library staff.</span></div><button className="primary-btn" onClick={()=>go("Seat Availability")}>View seat layout <ChevronRight size={16}/></button></>;
      case "Attendance":
        return <><SectionHeading title="Attendance" note="Attendance summary and monthly record"/><div className="grid three-col"><StatCard icon={CalendarCheck} label="Present days" value="—" note="No records yet"/><StatCard icon={Clock3} label="Absent days" value="—" note="No records yet"/><StatCard icon={CalendarDays} label="Attendance rate" value="—" note="Calculated from actual records"/></div><div className="card table-card"><div className="card-heading"><h2>Attendance history</h2><span className="pill">No live records</span></div><EmptyState title="Attendance will appear here" text="Your daily check-in and attendance history will be available after your account is connected to the library system."/></div></>;
      case "Membership":
        return <><SectionHeading title="Membership" note="Membership plan and validity details"/><div className="card membership-card"><div className="membership-top"><span className="pill">MEMBERSHIP STATUS</span><ShieldCheck size={24}/></div><h2>Membership not activated</h2><p>Your membership plan, start date, expiry date, and benefits will be displayed here after approval by the library.</p><div className="membership-details"><div><small>Plan</small><b>—</b></div><div><small>Start date</small><b>—</b></div><div><small>Expiry date</small><b>—</b></div></div></div><div className="info-banner"><AlertCircle size={19}/><span>Membership activation and renewal are managed by the library office.</span></div></>;
      case "Fees & Payments":
        return <><SectionHeading title="Fees & Payments" note="Fee summary and payment options"/><div className="grid two-col"><StatCard icon={Wallet} label="Total fees" value="—" note="No fee record available"/><StatCard icon={BadgeIndianRupee} label="Amount due" value="—" note="No outstanding balance data"/></div><div className="card table-card"><div className="card-heading"><h2>Fee details</h2><span className="pill">Pending integration</span></div><EmptyState title="No fee details yet" text="When the library adds your fee record, the amount, due date, and payment status will appear here."/></div><div className="info-banner"><ShieldCheck size={19}/><span>Online payments are not enabled in this preview. Do not make payments through this demo page.</span></div><button className="secondary-btn" onClick={()=>go("Payment History")}>View payment history <ChevronRight size={16}/></button></>;
      case "Payment History":
        return <><SectionHeading title="Payment History" note="Receipts and previous payments"/><div className="card table-card"><EmptyState title="No payment history" text="Your confirmed payments and downloadable receipts will appear here after secure payment integration."/></div></>;
      case "Notifications":
        return <><SectionHeading title="Notifications" note={`${unread} unread updates`}/><div className="notification-actions"><button className="text-button" onClick={()=>setNotifications(ns=>ns.map(n=>({...n,read:true})))}>Mark all as read</button></div><div className="card">{notifications.map(n=><div className={`notification ${n.read?"read":""}`} key={n.id}><div className="notification-icon"><Bell size={18}/></div><div className="notification-content"><div className="notification-title">{n.title}<span className="pill">{n.type}</span></div><p>{n.body}</p><small>{n.date}</small></div>{!n.read&&<button className="text-button" onClick={()=>setNotifications(ns=>ns.map(x=>x.id===n.id?{...x,read:true}:x))}>Read</button>}</div>)}</div></>;
      case "Library Rules":
        return <><SectionHeading title="Library Rules" note="Please follow the library's official policies"/><div className="card rules-list">{["Maintain silence and respect other members.","Keep your study area clean and organized.","Use your allocated seat only, where applicable.","Follow the library's entry, exit, and attendance procedures.","Take care of library furniture, equipment, and shared facilities.","Follow staff instructions and the latest official notices.","Clear membership dues according to the applicable schedule."].map((rule,i)=><div className="rule" key={rule}><span>{String(i+1).padStart(2,"0")}</span><p>{rule}</p></div>)}<p className="muted rules-note">These are general sample rules. The library's approved rules and notices take precedence.</p></div></>;
      case "Help & Support":
        return <><SectionHeading title="Help & Support" note="Send a question to the library team"/><div className="grid two-col"><div className="card"><div className="card-icon"><Phone size={19}/></div><h3>Contact the library</h3><p className="muted">Official phone and email details will be published here by management.</p><p className="muted">Contact details not configured</p></div><div className="card"><div className="card-icon"><CircleHelp size={19}/></div><h3>Common help topics</h3><p className="muted">Membership · Seat allocation · Attendance · Fees · Account access</p></div></div><form className="card support-form" onSubmit={e=>{e.preventDefault();setSupportSent(true);setSupportMessage("");}}><h3>Write a message</h3><label>Your question<textarea required minLength={8} value={supportMessage} onChange={e=>{setSupportMessage(e.target.value);setSupportSent(false);}} placeholder="Describe how the library team can help..."/></label><button className="primary-btn" type="submit">Submit message <ChevronRight size={16}/></button>{supportSent&&<p className="success-text">Preview only: message was not sent. Support backend is not connected.</p>}</form></>;
      case "My Profile":
        return <><SectionHeading title="My Profile" note="Manage your basic student details"/><form className="card profile-form" onSubmit={e=>{e.preventDefault();setNotice("Preview only: profile changes are not saved to a server.");}}><div className="profile-avatar">S</div><label>Full name<input value={profileName} onChange={e=>setProfileName(e.target.value)}/></label><label>Phone number<input value={profilePhone} onChange={e=>setProfilePhone(e.target.value)} placeholder="Not provided" inputMode="tel"/></label><label>Email address<input value="Not connected" readOnly/></label><label>Student ID<input value="Assigned after registration" readOnly/></label><button className="primary-btn" type="submit">Save profile <CheckCircle2 size={16}/></button>{notice&&<p className="success-text">{notice}</p>}</form></>;
      case "Settings":
        return <><SectionHeading title="Settings" note="Personalize your student portal"/><div className="card settings-list"><div className="settings-row"><div className="settings-icon">{dark?<Moon size={19}/>:<Sun size={19}/>}</div><div><strong>Appearance</strong><small>Switch between light and dark theme</small></div><button className="secondary-btn compact" onClick={toggleTheme}>{dark?"Dark":"Light"} · Change</button></div><div className="settings-row"><div className="settings-icon"><Bell size={19}/></div><div><strong>Notifications</strong><small>View updates from your library</small></div><button className="secondary-btn compact" onClick={()=>go("Notifications")}>Open</button></div><div className="settings-row"><div className="settings-icon"><UserRound size={19}/></div><div><strong>Profile</strong><small>Review your basic details</small></div><button className="secondary-btn compact" onClick={()=>go("My Profile")}>Open</button></div></div><div className="info-banner"><ShieldCheck size={19}/><span>Account security, password changes, and privacy controls will be enabled with secure login integration.</span></div></>;
    }
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <button className="brand" onClick={()=>go("Home")}><span className="brand-mark">E</span><span>EXAM LIBRARY<small>YOUR STUDY SPACE</small></span></button>
      <div className="sidebar-label">STUDENT MENU</div>
      <nav className="side-nav">{pages.map(item=>{const Icon=item.icon;return <button key={item.name} className={page===item.name?"active":""} onClick={()=>go(item.name)}><Icon size={18}/><span>{item.name}</span>{item.name==="Notifications"&&unread>0&&<i className="nav-count">{unread}</i>}</button>;})}</nav>
      <div className="sidebar-bottom"><div className="help-mini"><LifeBuoy size={18}/><strong>Need assistance?</strong><small>Our help section is here.</small><button onClick={()=>go("Help & Support")}>Get help <ChevronRight size={14}/></button></div><small className="version">Student Portal · Preview v0.2</small></div>
    </aside>
    <main className="main-area">
      <header className="topbar">
        <div className="mobile-brand"><span className="brand-mark">E</span><b>EXAM LIBRARY</b></div>
        <div className="breadcrumb"><span>Student Portal</span><ChevronRight size={14}/><b>{page}</b></div>
        <div className="top-actions"><button className="icon-btn" aria-label="Toggle theme" onClick={toggleTheme}>{dark?<Sun size={19}/>:<Moon size={19}/>}</button><button className="notification-btn" aria-label="Notifications" onClick={()=>go("Notifications")}><Bell size={19}/>{unread>0&&<i/>}</button><Link className="auth-nav-link" href="/login">Sign in</Link><Link className="auth-nav-cta" href="/register">Register</Link><button className="profile-chip" onClick={()=>go("My Profile")}><span className="avatar">S</span><span>Student</span><ChevronRight size={14}/></button><button className="mobile-menu-btn" onClick={()=>setMobileMenu(v=>!v)} aria-label="Open menu">{mobileMenu?<X/>:<Menu/>}</button></div>
      </header>
      {mobileMenu&&<div className="mobile-drawer"><div className="drawer-head"><b>Student Menu</b><button onClick={()=>setMobileMenu(false)}><X size={19}/></button></div>{pages.map(item=>{const Icon=item.icon;return <button key={item.name} onClick={()=>go(item.name)}><Icon size={18}/>{item.name}</button>;})}</div>}
      <div className="page-content">{renderPage()}<footer className="page-footer"><span>© {new Date().getFullYear()} EXAM LIBRARY</span><span>Student Portal · Frontend Preview</span></footer></div>
    </main>
    <nav className="mobile-bottom-nav">{([{name:"Home",icon:Home},{name:"My Library",icon:BookOpen},{name:"My Seat",icon:Armchair},{name:"Fees & Payments",icon:Wallet},{name:"My Profile",icon:UserRound}] as const).map(item=>{const Icon=item.icon;return <button key={item.name} className={page===item.name?"active":""} onClick={()=>go(item.name)}><Icon size={19}/><span>{item.name==="Fees & Payments"?"Fees":item.name==="My Profile"?"Profile":item.name}</span></button>;})}</nav>
    <div className="demo-ribbon">DEMO PREVIEW · NO LIVE DATA</div>
  </div>;
}

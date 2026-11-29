"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Home, Armchair, CalendarDays, Wallet, UserRound, Bell, ChevronRight,
  ShieldCheck, BadgeIndianRupee, CalendarCheck, Clock3, CheckCircle2,
  CircleHelp, FileText, Settings, Sun, Moon, Languages, LogOut, Phone,
  Mail, MapPin, BookOpen, Info, CreditCard, Menu, X, ArrowUpRight,
  ReceiptText, LockKeyhole, LayoutGrid
} from "lucide-react";

type Page = "Home" | "Seats" | "Attendance" | "Fees" | "Profile" | "Membership" | "Notifications" | "Library Rules" | "Help & Support" | "Settings" | "Payment History";
type Language = "en" | "hi";
type SeatStatus = "Available" | "Occupied" | "Reserved" | "Maintenance";

const navItems = [
  { id: "Home" as Page, label: "Home", icon: Home },
  { id: "Seats" as Page, label: "Seats", icon: Armchair },
  { id: "Attendance" as Page, label: "Attendance", icon: CalendarDays },
  { id: "Fees" as Page, label: "Fees", icon: Wallet },
  { id: "Profile" as Page, label: "Profile", icon: UserRound },
];
const seats: { id: string; status: SeatStatus }[] = Array.from({ length: 40 }, (_, index) => {
  const row = String.fromCharCode(65 + Math.floor(index / 8));
  const number = (index % 8) + 1;
  const id = row + number;
  const status: SeatStatus = [ "A1", "A2", "A3", "B6", "C5", "E2" ].includes(id) ? "Occupied" :
    id === "D4" ? "Reserved" : id === "B7" ? "Maintenance" : "Available";
  return { id, status };
});
const copy = {
  en: {
    hi: "Hi", student: "Student", membership: "Membership", active: "Not assigned",
    mySeat: "My Seat", attendance: "Attendance", pendingFees: "Pending Fees",
    latest: "Latest Notifications", viewAll: "View all", quick: "Quick Access",
    availability: "Seat Availability", rules: "Library Rules", support: "Help & Support",
    seats: "Seats", home: "Home", fees: "Fees", profile: "Profile",
    expiry: "Expiry date", remaining: "Remaining days", status: "Status",
    notConnected: "Library data is not connected yet", noLive: "Preview only · no live student data",
  },
  hi: {
    hi: "नमस्ते", student: "विद्यार्थी", membership: "सदस्यता", active: "जानकारी उपलब्ध नहीं",
    mySeat: "मेरी सीट", attendance: "उपस्थिति", pendingFees: "बाकी फीस",
    latest: "नवीनतम सूचनाएँ", viewAll: "सभी देखें", quick: "Quick Access",
    availability: "खाली सीटें", rules: "लाइब्रेरी नियम", support: "सहायता",
    seats: "सीटें", home: "होम", fees: "फीस", profile: "प्रोफाइल",
    expiry: "समाप्ति तिथि", remaining: "बाकी दिन", status: "स्थिति",
    notConnected: "लाइब्रेरी का डेटा अभी जुड़ा नहीं है", noLive: "केवल Preview · वास्तविक विद्यार्थी डेटा नहीं",
  },
};

function Card({ children, className = "", onClick }: { children: React.ReactNode; className?: string; onClick?: () => void }) {
  return <section className={`el-card ${className}`} onClick={onClick}>{children}</section>;
}
function PageTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return <div className="el-page-title"><div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div></div>;
}
function ValueCard({ icon: Icon, title, value, note }: { icon: typeof Home; title: string; value: string; note?: string }) {
  return <Card className="el-value-card"><span className="el-icon"><Icon size={19}/></span><span className="el-muted">{title}</span><strong>{value}</strong>{note && <small>{note}</small>}</Card>;
}

export default function StudentPortal() {
  const [page, setPage] = useState<Page>("Home");
  const [seatTab, setSeatTab] = useState<"My Seat" | "Seat Availability">("My Seat");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [language, setLanguage] = useState<Language>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [readNotifications, setReadNotifications] = useState<number[]>([]);
  const [seatFilter, setSeatFilter] = useState<"All" | SeatStatus>("All");
  const [emailUpdates, setEmailUpdates] = useState(false);
  const [noticeUpdates, setNoticeUpdates] = useState(true);
  const [expandedRule, setExpandedRule] = useState("General Rules");
  const t = copy[language];

  useEffect(() => {
    const savedTheme = localStorage.getItem("exam-library-theme");
    const savedLanguage = localStorage.getItem("exam-library-language");
    const nextTheme = savedTheme === "dark" ? "dark" : "light";
    const nextLanguage = savedLanguage === "hi" ? "hi" : "en";
    setTheme(nextTheme);
    setLanguage(nextLanguage);
    document.documentElement.dataset.theme = nextTheme;
  }, []);

  function changeTheme(next: "light" | "dark") {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("exam-library-theme", next);
  }
  function changeLanguage(next: Language) {
    setLanguage(next);
    localStorage.setItem("exam-library-language", next);
  }
  function go(next: Page) {
    setPage(next);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const unread = 3 - readNotifications.length;
  const visibleSeats = useMemo(() => seats.filter(seat => seatFilter === "All" || seat.status === seatFilter), [seatFilter]);
  const pageLabels: Record<Page, string> = {
    Home: t.home, Seats: t.seats, Attendance: t.attendance, Fees: t.fees, Profile: t.profile,
    Membership: t.membership, Notifications: t.latest, "Library Rules": t.rules,
    "Help & Support": t.support, Settings: "Settings", "Payment History": "Payment History"
  };

  function renderHome() {
    return <>
      <div className="el-greeting"><p>{t.hi},</p><h1>Student 👋</h1></div>
      <Card className="el-membership-strip" onClick={() => go("Membership")}>
        <div className="el-membership-mark"><ShieldCheck size={20}/></div>
        <div className="el-membership-copy"><span>{t.membership}</span><strong>{t.active}</strong><small>{t.notConnected}</small></div>
        <ChevronRight size={19}/>
      </Card>
      <div className="el-home-grid">
        <button onClick={() => { setSeatTab("My Seat"); go("Seats"); }}><span className="el-home-icon"><Armchair size={19}/></span><small>{t.mySeat}</small><strong>—</strong></button>
        <button onClick={() => go("Attendance")}><span className="el-home-icon"><CalendarCheck size={19}/></span><small>{t.attendance}</small><strong>—</strong></button>
        <button onClick={() => go("Membership")}><span className="el-home-icon"><ShieldCheck size={19}/></span><small>{t.membership}</small><strong>—</strong></button>
        <button onClick={() => go("Fees")}><span className="el-home-icon"><BadgeIndianRupee size={19}/></span><small>{t.pendingFees}</small><strong>—</strong></button>
      </div>
      <div className="el-section-heading"><h2>{t.latest}</h2><button onClick={() => go("Notifications")}>{t.viewAll}<ChevronRight size={15}/></button></div>
      <Card className="el-home-notice">
        <div className="el-notice-line"><span className="el-notice-dot"/><div><strong>Welcome to EXAM LIBRARY</strong><small>{t.notConnected}</small></div><span className="el-notice-time">—</span></div>
        <div className="el-notice-line"><span className="el-notice-dot muted-dot"/><div><strong>Library updates</strong><small>New notices will appear here.</small></div><span className="el-notice-time">—</span></div>
      </Card>
      <div className="el-section-heading"><h2>{t.quick}</h2></div>
      <div className="el-quick-grid">
        <button onClick={() => { setSeatTab("Seat Availability"); go("Seats"); }}><LayoutGrid size={18}/><span>{t.availability}</span><ArrowUpRight size={15}/></button>
        <button onClick={() => go("Library Rules")}><FileText size={18}/><span>{t.rules}</span><ArrowUpRight size={15}/></button>
        <button onClick={() => go("Help & Support")}><CircleHelp size={18}/><span>{t.support}</span><ArrowUpRight size={15}/></button>
      </div>
    </>;
  }

  function renderSeats() {
    return <>
      <PageTitle title="Seats" subtitle="Your seat information and library seat availability"/>
      <div className="el-tabs" role="tablist">
        <button className={seatTab === "My Seat" ? "selected" : ""} onClick={() => setSeatTab("My Seat")}>My Seat</button>
        <button className={seatTab === "Seat Availability" ? "selected" : ""} onClick={() => setSeatTab("Seat Availability")}>Seat Availability</button>
      </div>
      <AnimatePresence mode="wait">
        {seatTab === "My Seat" ? <motion.div key="my-seat" initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}>
          <Card className="el-my-seat-card"><span className="el-icon"><Armchair size={21}/></span><small>ASSIGNED SEAT</small><strong className="el-seat-number">—</strong><span className="el-status-chip">Not assigned</span><p>{t.notConnected}</p></Card>
          <div className="el-detail-grid"><ValueCard icon={CalendarDays} title="Allotment Date" value="—"/><ValueCard icon={ShieldCheck} title="Membership Validity" value="—"/></div>
          <div className="el-info-note"><Info size={17}/> Seat allotment is managed by the library. This preview does not assign or reserve seats.</div>
        </motion.div> : <motion.div key="availability" initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}>
          <Card>
            <div className="el-card-heading"><div><h2>Seat Availability</h2><p>Illustrative layout · live status not connected</p></div><span className="el-mini-label">Preview</span></div>
            <div className="el-seat-legend"><span><i className="available"/> Available</span><span><i className="occupied"/> Occupied</span><span><i className="reserved"/> Reserved</span><span><i className="maintenance"/> Maintenance</span></div>
            <div className="el-seat-grid">{visibleSeats.map(seat => <div key={seat.id} className={`el-seat ${seat.status.toLowerCase()}`} title={seat.status}>{seat.id}</div>)}</div>
            <div className="el-seat-filters">{(["All", "Available", "Occupied", "Reserved", "Maintenance"] as const).map(filter => <button key={filter} onClick={() => setSeatFilter(filter)} className={seatFilter === filter ? "active" : ""}>{filter}</button>)}</div>
          </Card>
          <div className="el-info-note"><Info size={17}/> Seat colours are sample data for design preview. Actual availability will come from the library system.</div>
        </motion.div>}
      </AnimatePresence>
    </>;
  }

  function renderAttendance() {
    return <><PageTitle title="Attendance" subtitle="Your attendance record"/><Card className="el-pending-card"><span className="el-icon"><CalendarDays size={22}/></span><h2>Attendance design pending</h2><p>Attendance summary, monthly view and history will be added after the page design is finalized.</p></Card></>;
  }

  function renderFees() {
    return <>
      <PageTitle title="Fees" subtitle="Fee details and payment history"/>
      <div className="el-fee-summary">
        <ValueCard icon={Wallet} title="Current Fees" value="—" note="Not connected"/>
        <ValueCard icon={CheckCircle2} title="Paid Fees" value="—" note="Not connected"/>
        <ValueCard icon={BadgeIndianRupee} title="Pending Fees" value="—" note="Not connected"/>
        <ValueCard icon={Clock3} title="Due Date" value="—" note="Not available"/>
      </div>
      <Card className="el-table-card"><div className="el-card-heading"><div><h2>Current Fee Details</h2><p>Fee records will appear here</p></div><ReceiptText size={20}/></div><div className="el-empty-inline">No fee details are connected to this preview.</div></Card>
      <div className="el-section-heading"><h2>Payment History</h2><button onClick={() => go("Payment History")}>View all <ChevronRight size={15}/></button></div>
      <Card className="el-table-card"><div className="el-empty-inline">Confirmed payments and receipts will appear here after backend integration.</div><button className="el-outline-button" onClick={() => go("Payment History")}>Open Payment History <ChevronRight size={15}/></button></Card>
      <div className="el-info-note"><LockKeyhole size={17}/> Online payments are not enabled. This preview cannot collect or verify payments.</div>
    </>;
  }

  function renderProfile() {
    return <>
      <PageTitle title="Profile" subtitle="Your personal and account information"/>
      <Card className="el-profile-hero"><div className="el-profile-avatar">S</div><div><h2>Student</h2><p>Student ID · Not assigned</p><span className="el-status-chip">Account status · Pending setup</span></div></Card>
      <Card className="el-menu-card">
        <h3>Personal Information</h3>
        {[["Full Name", "Student"], ["Mobile Number", "Not connected"], ["Address", "Not provided"], ["Registration Date", "—"]].map(([label, value]) => <div className="el-profile-row" key={label}><span>{label}</span><strong>{value}</strong></div>)}
      </Card>
      <button className="el-menu-row" onClick={() => go("Membership")}><span className="el-menu-icon"><ShieldCheck size={19}/></span><span><b>Membership</b><small>Plan, validity and status</small></span><ChevronRight size={18}/></button>
      <button className="el-menu-row" onClick={() => go("Settings")}><span className="el-menu-icon"><Settings size={19}/></span><span><b>Account Settings</b><small>Theme, language and preferences</small></span><ChevronRight size={18}/></button>
      <button className="el-menu-row" onClick={() => go("Library Rules")}><span className="el-menu-icon"><FileText size={19}/></span><span><b>Library Rules</b><small>Library policies and guidelines</small></span><ChevronRight size={18}/></button>
      <button className="el-menu-row" onClick={() => go("Help & Support")}><span className="el-menu-icon"><CircleHelp size={19}/></span><span><b>Help & Support</b><small>Library contact information</small></span><ChevronRight size={18}/></button>
      <button className="el-menu-row" onClick={() => go("Settings")}><span className="el-menu-icon"><LockKeyhole size={19}/></span><span><b>Change Password</b><small>Available after secure login is connected</small></span><ChevronRight size={18}/></button>
      <Link className="el-menu-row el-logout-row" href="/login"><span className="el-menu-icon"><LogOut size={19}/></span><span><b>Logout</b><small>Return to sign in</small></span><ChevronRight size={18}/></Link>
    </>;
  }

  function renderPage() {
    switch (page) {
      case "Home": return renderHome();
      case "Seats": return renderSeats();
      case "Attendance": return renderAttendance();
      case "Fees": return renderFees();
      case "Profile": return renderProfile();
      case "Membership": return <><PageTitle title="Membership" subtitle="Your membership plan and validity"/><Card className="el-membership-page"><div className="el-membership-page-top"><span className="el-icon"><ShieldCheck size={21}/></span><span className="el-status-chip">Status · Not assigned</span></div><h2>Membership details</h2><p>Membership information will appear here after it is assigned by the library.</p><div className="el-detail-grid"><ValueCard icon={FileText} title="Membership Type" value="—"/><ValueCard icon={CalendarDays} title="Start Date" value="—"/><ValueCard icon={Clock3} title="Expiry Date" value="—"/></div></Card></>;
      case "Notifications": return <><PageTitle title="Notifications" subtitle="Updates from your library"/><Card className="el-pending-card"><span className="el-icon"><Bell size={22}/></span><h2>Notifications design pending</h2><p>The notification categories and layout are waiting for final approval.</p></Card></>;
      case "Library Rules": return <><PageTitle title="Library Rules" subtitle="Library policies and guidelines"/><div className="el-rules-list">{["General Rules", "Library Timings", "Attendance Rules", "Seat Rules", "Fees Rules"].map((rule, index) => <Card key={rule} className="el-rule-card"><button onClick={() => setExpandedRule(expandedRule === rule ? "" : rule)}><span className="el-rule-number">0{index + 1}</span><b>{rule}</b><ChevronRight className={expandedRule === rule ? "turned" : ""} size={18}/></button>{expandedRule === rule && <p>Official {rule.toLowerCase()} will be published here by EXAM LIBRARY management.</p>}</Card>)}</div></>;
      case "Help & Support": return <><PageTitle title="Help & Support" subtitle="Contact your library"/><Card className="el-contact-card"><span className="el-icon"><Phone size={20}/></span><h2>Library Contact</h2><p>Official contact details will be provided by the library.</p><div className="el-contact-row"><Phone size={17}/><span>Phone number · Not provided</span></div><div className="el-contact-row"><Mail size={17}/><span>Email address · Not provided</span></div><div className="el-contact-row"><MapPin size={17}/><span>Library address · Not provided</span></div><div className="el-contact-row"><Clock3 size={17}/><span>Opening hours · Not provided</span></div></Card></>;
      case "Settings": return <><PageTitle title="Account Settings" subtitle="Personalize your student portal"/><Card className="el-settings-group"><h2>Appearance</h2><p>Choose your preferred theme</p><div className="el-choice-row"><button className={theme === "light" ? "chosen" : ""} onClick={() => changeTheme("light")}><Sun size={18}/>Light Mode</button><button className={theme === "dark" ? "chosen" : ""} onClick={() => changeTheme("dark")}><Moon size={18}/>Dark Mode</button></div><small className="el-pending-note">System Mode · Pending</small></Card><Card className="el-settings-group"><h2>Language</h2><p>Select your preferred language</p><div className="el-choice-row"><button className={language === "en" ? "chosen" : ""} onClick={() => changeLanguage("en")}><Languages size={18}/>English</button><button className={language === "hi" ? "chosen" : ""} onClick={() => changeLanguage("hi")}><Languages size={18}/>हिंदी</button></div></Card><Card className="el-settings-group"><h2>Account Preferences</h2><div className="el-toggle-row"><div><b>Library announcements</b><small>Receive important library updates</small></div><button aria-pressed={noticeUpdates} className={noticeUpdates ? "el-toggle on" : "el-toggle"} onClick={() => setNoticeUpdates(v => !v)}><span/></button></div><div className="el-toggle-row"><div><b>Email updates</b><small>Receive account-related email updates</small></div><button aria-pressed={emailUpdates} className={emailUpdates ? "el-toggle on" : "el-toggle"} onClick={() => setEmailUpdates(v => !v)}><span/></button></div></Card></>;
      case "Payment History": return <><PageTitle title="Payment History" subtitle="Your previous payments and receipts"/><Card className="el-pending-card"><span className="el-icon"><CreditCard size={22}/></span><h2>No payment records</h2><p>Confirmed payment history and receipts will appear here after secure payment integration.</p></Card></>;
    }
  }

  const desktopLinks: Page[] = ["Home", "Seats", "Attendance", "Fees", "Profile", "Membership", "Notifications", "Library Rules", "Help & Support", "Settings"];
  return <div className="el-app-shell">
    <aside className="el-sidebar">
      <button className="el-brand" onClick={() => go("Home")}><span className="el-brand-mark">E</span><span>EXAM LIBRARY<small>YOUR STUDY SPACE</small></span></button>
      <div className="el-side-label">STUDENT PORTAL</div>
      {desktopLinks.map(link => { const Icon = ({Home, Seats: Armchair, Attendance: CalendarDays, Fees: Wallet, Profile: UserRound, Membership: ShieldCheck, Notifications: Bell, "Library Rules": FileText, "Help & Support": CircleHelp, Settings, "Payment History": ReceiptText}[link] || Home); return <button key={link} className={page === link ? "active" : ""} onClick={() => go(link)}><Icon size={18}/><span>{pageLabels[link]}</span>{link === "Notifications" && unread > 0 && <i>{unread}</i>}</button>; })}
      <div className="el-sidebar-foot"><BookOpen size={18}/><b>Your study space</b><small>EXAM LIBRARY Student Portal</small></div>
    </aside>
    <main className="el-main">
      <header className="el-header">
        <button className="el-mobile-brand" onClick={() => go("Home")}><span className="el-brand-mark">E</span><b>EXAM LIBRARY</b></button>
        <div className="el-header-spacer"/>
        <button className="el-header-icon" aria-label="Notifications" onClick={() => go("Notifications")}><Bell size={19}/>{unread > 0 && <i/>}</button>
        <button className="el-header-avatar" aria-label="Open profile" onClick={() => go("Profile")}>S</button>
        <button className="el-mobile-menu" aria-label="Open menu" onClick={() => setMenuOpen(v => !v)}>{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
      </header>
      {menuOpen && <div className="el-mobile-drawer">{desktopLinks.map(link => <button key={link} onClick={() => go(link)}>{pageLabels[link]}<ChevronRight size={15}/></button>)}</div>}
      <div className="el-content"><AnimatePresence mode="wait"><motion.div key={page + (page === "Seats" ? seatTab : "")} initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: .16 }}>{renderPage()}</motion.div></AnimatePresence>
        <footer className="el-footer"><span>© {new Date().getFullYear()} EXAM LIBRARY</span><span>Student Portal · Frontend Preview</span></footer>
      </div>
    </main>
    <nav className="el-bottom-nav" aria-label="Student navigation">{navItems.map(item => { const Icon = item.icon; return <button key={item.id} className={page === item.id ? "active" : ""} onClick={() => go(item.id)}><Icon size={19}/><span>{pageLabels[item.id]}</span></button>; })}</nav>
    <div className="el-demo-badge">FRONTEND PREVIEW · NO LIVE DATA</div>
  </div>;
}

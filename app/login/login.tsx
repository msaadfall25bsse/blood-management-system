"use client";

import { useState } from "react";
import Link from "next/link";

type Role = "admin" | "donor" | "receiver";

const roles = {
  admin: {
    name: "Admin",
    tag: "Powerhouse — full control of everything",
    email: "admin@bloodlink.org",
    password: "admin123",
    title: "Admin Login",
    description:
      "The powerhouse account. Admin sees and controls donors, stock, requests, members and reports — everything. New admins join only by invite.",
  },
  donor: {
    name: "Donor",
    tag: "Book, donate, track your history",
    email: "usman.ali@bloodlink.org",
    password: "donor123",
    title: "Donor Login",
    description:
      "Your own dashboard: eligibility, appointments, donation history and urgent needs that match your group.",
  },
  receiver: {
    name: "Blood Receiver",
    tag: "Hospital — request & track blood",
    email: "bloodbank@dhqmansehra.org",
    password: "hospital123",
    title: "Blood Receiver Login",
    description:
      "For hospitals. Send blood requests, track their status and check live stock availability.",
  },
} as const;

function DropIcon({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l6 7.2a8 8 0 1 1-12 0L12 3z" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3z" />
      <path d="m9 12 2 2 4-4.5" />
    </svg>
  );
}

function HeartIcon({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 20.5S3.5 15.5 3.5 9.3A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 8.5 3.3c0 6.2-8.5 11.2-8.5 11.2z" />
    </svg>
  );
}

function HospitalIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 21V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v15" />
      <path d="M2 21h20M12 8v6M9 11h6" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

export default function LoginPage({ initialRole = "admin" }: { initialRole?: Role }) {
  const [role, setRole] = useState<Role>(initialRole);
  const [email, setEmail] = useState<string>(roles[initialRole].email);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const current = roles[role];

  const selectRole = (nextRole: Role) => {
    setRole(nextRole);
    setEmail(roles[nextRole].email);
    setPassword("");
    setShowPassword(false);
  };

  const fillDemo = () => {
    setEmail(current.email);
    setPassword(current.password);
  };

  return (
    <main className="auth">
      <style>{`
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=Sora:wght@600;700;800&display=swap');
:root{--bg:#f4f6f8;--ink:#17202b;--muted:#687482;--line:#e4e8ed;--red:#d92d20;--red-dark:#b42318;--red-soft:#fef2f1;--navy:#101b2c;--blue:#175cd3;--blue-soft:#eef4ff;--shadow:0 1px 2px rgba(16,24,40,.05),0 8px 24px -18px rgba(16,24,40,.25)}
*{box-sizing:border-box}
body{margin:0;font-family:"IBM Plex Sans",system-ui,sans-serif;background:var(--bg);color:var(--ink);font-size:15px;line-height:1.45}
button,input{font:inherit}
button{cursor:pointer;min-height:38px}
:focus-visible{outline:3px solid rgba(217,45,32,.35);outline-offset:2px}
.auth{min-height:100vh;display:grid;grid-template-columns:1.02fr 1fr;background:#fff}
.auth-left{background:linear-gradient(160deg,#0c1524 0%,var(--navy) 55%,#3d0f0c 130%);color:#dbe4f0;padding:40px 44px;display:flex;flex-direction:column}
.brand-row{display:flex;align-items:center;gap:12px}
.drop{width:42px;height:42px;border-radius:12px;background:var(--red);display:grid;place-items:center;flex:none;box-shadow:0 8px 18px -8px rgba(217,45,32,.9);color:#fff}
.brand-row h1{font-family:Sora,sans-serif;margin:0;letter-spacing:-.02em;font-size:19px;color:#fff}
.auth-left h2{font-family:Sora,sans-serif;margin:52px 0 14px;letter-spacing:-.02em;color:#fff;font-size:38px;line-height:1.14;max-width:480px}
.auth-left h2 em{font-style:normal;color:#ff8a7a}
.auth-left .lead{color:#a9bcd4;font-size:15.5px;max-width:460px;line-height:1.6;margin:0}
.portal-list{margin-top:34px;display:grid;gap:12px;max-width:500px}
.portal-item{display:flex;gap:14px;align-items:flex-start;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:15px 17px}
.portal-item .ic{width:42px;height:42px;border-radius:11px;display:grid;place-items:center;flex:none;color:#fff}
.portal-item b{color:#fff;font-size:15px;display:block}
.portal-item p{color:#93a5bc;font-size:13px;margin:2px 0 0;line-height:1.5}
.auth-stats{display:flex;gap:34px;margin-top:auto;padding-top:38px;flex-wrap:wrap}
.auth-stats b{font-family:Sora,sans-serif;font-size:24px;color:#fff;display:block}
.auth-stats span{font-size:12.5px;color:#93a5bc}
.auth-right{padding:38px 44px;display:flex;align-items:center;justify-content:center;background:var(--bg)}
.auth-card{width:100%;max-width:560px}
.auth-card h2{font-family:Sora,sans-serif;margin:0;letter-spacing:-.02em;font-size:26px}
.auth-card .auth-sub{color:var(--muted);margin:5px 0 20px;font-size:14px}
.role-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:20px}
.role-card{--accent:var(--navy);--accent-soft:#e8eef7;background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:15px 12px;text-align:left;display:flex;flex-direction:column;gap:8px;transition:border-color .15s,background .15s;color:var(--ink)}
.role-card .ic{width:40px;height:40px;border-radius:11px;background:var(--accent-soft);color:var(--accent);display:grid;place-items:center}
.role-card b{font-size:14.5px;line-height:1.25}
.role-card span{font-size:12px;color:var(--muted);line-height:1.4}
.role-card.on{border-color:var(--accent);background:var(--accent-soft);box-shadow:0 10px 22px -16px rgba(16,24,40,.45)}
.role-card.on .ic{background:var(--accent);color:#fff}
.role-admin{--accent:#101b2c;--accent-soft:#e8eef7}
.role-donor{--accent:#d92d20;--accent-soft:#fef2f1}
.role-receiver{--accent:#175cd3;--accent-soft:#eef4ff}
.auth-form{background:#fff;border:1px solid var(--line);border-radius:16px;box-shadow:var(--shadow);padding:24px}
.field{margin-bottom:15px}
.field label{font-size:13px;font-weight:600;display:block;margin-bottom:6px}
.auth-form .field input{border:1px solid var(--line);border-radius:10px;padding:10px 12px;background:#fff;color:var(--ink);width:100%;height:auto}
.auth-form .btn-primary{width:100%;padding:13px;font-size:15px}
.pass-wrap{position:relative}
.pass-wrap input{padding-right:64px}
.pass-wrap button{position:absolute;right:6px;top:50%;transform:translateY(-50%);background:none;border:0;color:var(--muted);font-size:12.5px;font-weight:700;padding:6px 8px;min-height:32px}
.demo-box{border:1.5px dashed #c7d0da;border-radius:12px;padding:13px 15px;margin-bottom:16px;display:flex;gap:12px;align-items:center;flex-wrap:wrap;background:#fdfefe}
.demo-box p{font-size:13px;color:var(--muted);flex:1;min-width:180px;margin:0}
.demo-box b{color:var(--ink)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:1px solid var(--line);background:#fff;color:var(--ink);font-weight:600;font-size:14px;padding:9px 16px;border-radius:10px;text-decoration:none}
.btn.primary{background:var(--red);border-color:var(--red);color:#fff}
.btn.primary:hover{background:var(--red-dark)}
.btn.small{padding:6px 12px;font-size:13px;min-height:34px;border-radius:8px}
.btn.dark{background:var(--navy);border-color:var(--navy);color:#fff}
.forgot-row{text-align:right;margin:-6px 0 14px}
.forgot-row button{background:none;border:0;color:var(--muted);font-size:13px;font-weight:600;padding:4px;min-height:32px}
.note{display:flex;gap:10px;background:var(--blue-soft);border:1px solid #cfdefc;color:#1d4b8f;border-radius:12px;padding:13px 16px;font-size:13.5px;margin-top:16px}
.auth-switch{text-align:center;margin:16px 0 0;font-size:14px;color:var(--muted)}
.auth-switch button,.auth-switch a{background:none;border:0;color:var(--red-dark);font-weight:700;padding:4px;min-height:32px;text-decoration:none;font-family:inherit}
@media(max-width:1100px){.auth{grid-template-columns:1fr}.auth-left{padding:28px 22px 8px}.auth-left h2{font-size:29px;margin:30px 0 10px}.portal-list{margin-top:22px}.auth-stats{padding:24px 0 18px}.auth-right{padding:24px 16px 44px;align-items:flex-start}}
@media(max-width:640px){.role-cards{grid-template-columns:1fr}.auth-left{padding:24px 16px 10px}.auth-right{padding:20px 12px 36px}.auth-card h2{font-size:23px}.auth-form{padding:18px}.portal-item{padding:13px}.auth-stats{gap:18px}.auth-left h2{font-size:27px}}
@media(max-width:420px){.demo-box{align-items:flex-start}.demo-box p{min-width:100%}}
      `}</style>

      <section className="auth-left">
        <div className="brand-row">
          <div className="drop" aria-hidden="true"><DropIcon /></div>
          <h1>
            BloodLink
            <small style={{ display: "block", color: "#93a5bc", fontSize: "11.5px", fontWeight: 500, marginTop: "2px" }}>
              Community Blood Donation &amp; Stock System
            </small>
          </h1>
        </div>

        <h2>One system.<br /><em>Three separate portals.</em></h2>
        <p className="lead">
          Admin runs everything. Donors give blood. Hospitals receive it. Donors and hospitals register instantly — emergencies never wait. Admin joins only by invite.
        </p>

        <div className="portal-list">
          <div className="portal-item">
            <span className="ic" style={{ background: "#22365a" }}><ShieldIcon /></span>
            <div><b>Admin — Powerhouse</b><p>One Main Admin controls everything and invites any other admin. No public admin registration.</p></div>
          </div>
          <div className="portal-item">
            <span className="ic" style={{ background: "var(--red)" }}><HeartIcon size={22} /></span>
            <div><b>Donor</b><p>Registers instantly, books appointments, tracks history and answers urgent needs.</p></div>
          </div>
          <div className="portal-item">
            <span className="ic" style={{ background: "var(--blue)" }}><HospitalIcon /></span>
            <div><b>Blood Receiver (Hospital)</b><p>Registers instantly and requests blood — emergency first. Admin and Hospital are not the same.</p></div>
          </div>
        </div>

        <div className="auth-stats">
          <div><b>1,248</b><span>Registered donors</span></div>
          <div><b>298</b><span>Units in stock</span></div>
          <div><b>12</b><span>Partner hospitals</span></div>
        </div>
      </section>

      <section className="auth-right">
        <div className="auth-card">
          <h2>{current.title}</h2>
          <p className="auth-sub">{current.description}</p>

          <div className="role-cards" role="tablist" aria-label="Choose your portal">
            <button type="button" className={`role-card role-admin${role === "admin" ? " on" : ""}`} onClick={() => selectRole("admin")} aria-pressed={role === "admin"}>
              <span className="ic"><ShieldIcon /></span>
              <span><b>Admin · Powerhouse</b><br /><span>{roles.admin.tag}</span></span>
            </button>
            <button type="button" className={`role-card role-donor${role === "donor" ? " on" : ""}`} onClick={() => selectRole("donor")} aria-pressed={role === "donor"}>
              <span className="ic"><HeartIcon /></span>
              <span><b>Donor</b><br /><span>{roles.donor.tag}</span></span>
            </button>
            <button type="button" className={`role-card role-receiver${role === "receiver" ? " on" : ""}`} onClick={() => selectRole("receiver")} aria-pressed={role === "receiver"}>
              <span className="ic"><HospitalIcon /></span>
              <span><b>Blood Receiver</b><br /><span>{roles.receiver.tag}</span></span>
            </button>
          </div>

          <form className="auth-form" onSubmit={(event) => event.preventDefault()}>
            <div className="demo-box">
              <p><b>Demo account</b> — {current.email} · password <b>{current.password}</b></p>
              <button type="button" className="btn small dark" onClick={fillDemo}>Fill Demo Login</button>
            </div>

            <div className="field">
              <label htmlFor="authEmail">{role === "receiver" ? "Hospital Email" : role === "donor" ? "Email or Mobile Number" : "Admin Email"}</label>
              <input id="authEmail" type={role === "donor" ? "text" : "email"} placeholder={current.email} value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="username" />
            </div>

            <div className="field">
              <label htmlFor="authPassword">Password</label>
              <div className="pass-wrap">
                <input id="authPassword" type={showPassword ? "text" : "password"} placeholder="Enter your password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={6} autoComplete="current-password" />
                <button type="button" onClick={() => setShowPassword((visible) => !visible)}>{showPassword ? "Hide" : "Show"}</button>
              </div>
            </div>

            <p className="forgot-row"><button type="button">Forgot password?</button></p>
            <button className="btn primary btn-primary" type="submit">Login as {current.name}</button>

            {role === "admin" ? (
              <>
                <div className="note"><LockIcon /><div style={{ flex: 1 }}><b>No public admin registration.</b> There is one Main Admin. Other admins join only through an invite he sends.</div></div>
                <p className="auth-switch">Invited by the Main Admin? <button type="button">I have an invite code →</button></p>
              </>
            ) : (
              <p className="auth-switch">
                New {role === "donor" ? "donor" : "hospital"}?{" "}
                <Link href={`/registration?role=${role}`}>Create your account — active instantly →</Link>
              </p>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}

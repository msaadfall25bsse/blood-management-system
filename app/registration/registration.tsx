"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

type RegistrationRole = "donor" | "receiver";

function DropIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
      <path d="M12 2.7 5.6 10a8 8 0 1 0 12.8 0L12 2.7z" />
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

function HeartIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m4 12.5 5 5L20 6.5" />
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

export default function Registration({ initialRole }: { initialRole: RegistrationRole }) {
  const [role, setRole] = useState<RegistrationRole>(initialRole);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [successName, setSuccessName] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);

    if (password !== confirmPassword) {
      setError("Passwords do not match. Please write the same password twice.");
      return;
    }

    if (role === "donor") {
      const age = Number(form.get("age"));
      if (!age || age < 18 || age > 60) {
        setError("Donor age must be between 18 and 60 years.");
        return;
      }
    }

    setSuccessName(String(form.get("name") || "").trim().split(" ")[0]);
  };

  if (successName) {
    return (
      <main className="auth">
        <Style />
        <AuthLeft />
        <section className="auth-right">
          <div className="auth-card">
            <div className="auth-form success-box">
              <div className="big-ic"><CheckIcon /></div>
              <h3>Account Active, {successName}!</h3>
              <p>
                Your {role === "donor" ? "donor" : "hospital"} account is <b>registered and active right now</b> — no approval, no waiting.{" "}
                {role === "donor"
                  ? "You can book an appointment or answer an urgent need immediately."
                  : "You can send a blood request immediately — emergency cases never wait."}
              </p>
              <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
                <Link className="btn primary" style={{ width: "auto", padding: "12px 22px" }} href={role === "donor" ? "/donor" : "/hospital"}>
                  Enter My Dashboard →
                </Link>
                <Link className="btn" href="/login">Go to Login</Link>
              </div>
            </div>
            <p className="foot-note">Web UI design preview with demo data · Instant registration · Admin by invite only</p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="auth">
      <Style />
      <AuthLeft />
      <section className="auth-right">
        <div className="auth-card">
          <h2>{role === "donor" ? "Register as a Donor" : "Register Your Hospital"}</h2>
          <p className="auth-sub">
            {role === "donor"
              ? "Join 1,248 donors. Your account is active the moment you register — book appointments and get urgent-need alerts right away."
              : "Register as a Blood Receiver. Your account is active the moment you register — request blood immediately, emergency cases never wait."}
          </p>

          <RoleCards role={role} setRole={setRole} />

          <form className="auth-form" onSubmit={submit}>
            {role === "donor" ? (
              <div className="form-grid">
                <div className="field full"><label htmlFor="regName">Full Name</label><input id="regName" name="name" type="text" placeholder="e.g. Muhammad Ali" required /></div>
                <div className="field"><label htmlFor="regGroup">Blood Group</label><select id="regGroup" name="group" style={{ width: "100%" }}>{["A+","A-","B+","B-","AB+","AB-","O+","O-"].map((group) => <option key={group}>{group}</option>)}</select></div>
                <div className="field"><label htmlFor="regAge">Age <small>18 – 60</small></label><input id="regAge" name="age" type="number" min="18" max="60" placeholder="25" required /></div>
                <div className="field"><label htmlFor="regPhone">Mobile Number</label><input id="regPhone" name="phone" type="tel" placeholder="03xx xxxxxxx" required /></div>
                <div className="field"><label htmlFor="regCity">City</label><input id="regCity" name="city" type="text" placeholder="Mansehra" required /></div>
                <div className="field full"><label htmlFor="regEmail">Email Address</label><input id="regEmail" name="email" type="email" placeholder="you@example.com" required /></div>
              </div>
            ) : (
              <div className="form-grid">
                <div className="field full"><label htmlFor="regName">Hospital Name</label><input id="regName" name="name" type="text" placeholder="e.g. City Care Hospital" required /></div>
                <div className="field"><label htmlFor="regLicence">Licence Number</label><input id="regLicence" name="licence" type="text" placeholder="PHC-0000" required /></div>
                <div className="field"><label htmlFor="regContact">Contact Person</label><input id="regContact" name="contact" type="text" placeholder="Dr. / Mr. name" required /></div>
                <div className="field"><label htmlFor="regPhone">Phone Number</label><input id="regPhone" name="phone" type="tel" placeholder="0997 000 000" required /></div>
                <div className="field"><label htmlFor="regCity">City</label><input id="regCity" name="city" type="text" placeholder="Mansehra" required /></div>
                <div className="field full"><label htmlFor="regEmail">Hospital Email</label><input id="regEmail" name="email" type="email" placeholder="bloodbank@hospital.org" required /></div>
              </div>
            )}

            <div className="form-grid">
              <div className="field">
                <label htmlFor="regPass">Create Password</label>
                <div className="pass-wrap"><input id="regPass" type={showPassword ? "text" : "password"} placeholder="Minimum 6 characters" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={6} autoComplete="new-password" /><button type="button" onClick={() => setShowPassword((visible) => !visible)}>{showPassword ? "Hide" : "Show"}</button></div>
              </div>
              <div className="field">
                <label htmlFor="regPass2">Confirm Password</label>
                <div className="pass-wrap"><input id="regPass2" type={showPassword ? "text" : "password"} placeholder="Repeat password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required minLength={6} autoComplete="new-password" /></div>
              </div>
            </div>

            {error && <div className="error-note" role="alert">{error}</div>}
            <div className="note green" style={{ marginBottom: "15px" }}><CheckIcon /><div><b>No waiting:</b> your account becomes <b>active instantly</b> when you tap Register. No approval request — in an emergency, there is no time to wait.</div></div>
            <button className="btn primary" style={{ width: "100%", padding: "13px", fontSize: "15px" }} type="submit">Register — Activate Instantly</button>
            <p className="auth-switch">Already registered? <Link href="/login">Login here →</Link></p>
          </form>
        </div>
      </section>
    </main>
  );
}

function RoleCards({ role, setRole }: { role: RegistrationRole; setRole: (role: RegistrationRole) => void }) {
  return (
    <div className="role-cards" role="tablist" aria-label="Choose your portal">
      <Link className="role-card role-admin" href="/login?role=admin">
        <span className="ic"><ShieldIcon /></span>
        <span><b>Admin · Powerhouse</b><br /><span>Powerhouse — full control of everything</span></span>
      </Link>
      <button type="button" className={`role-card role-donor${role === "donor" ? " on" : ""}`} onClick={() => setRole("donor")} aria-pressed={role === "donor"}>
        <span className="ic"><HeartIcon /></span>
        <span><b>Donor</b><br /><span>Book, donate, track your history</span></span>
      </button>
      <button type="button" className={`role-card role-receiver${role === "receiver" ? " on" : ""}`} onClick={() => setRole("receiver")} aria-pressed={role === "receiver"}>
        <span className="ic"><HospitalIcon /></span>
        <span><b>Blood Receiver</b><br /><span>Hospital — request &amp; track blood</span></span>
      </button>
    </div>
  );
}

function AuthLeft() {
  return (
    <section className="auth-left">
      <div className="brand-row">
        <div className="drop" aria-hidden="true"><DropIcon /></div>
        <h1>BloodLink<small style={{ display: "block", color: "#93a5bc", fontSize: "11.5px", fontWeight: 500, marginTop: "2px" }}>Community Blood Donation &amp; Stock System</small></h1>
      </div>
      <h2>One system.<br /><em>Three separate portals.</em></h2>
      <p className="lead">Admin runs everything. Donors give blood. Hospitals receive it. Donors and hospitals register instantly — emergencies never wait. Admin joins only by invite.</p>
      <div className="portal-list">
        <div className="portal-item"><span className="ic" style={{ background: "#22365a" }}><ShieldIcon /></span><div><b>Admin — Powerhouse</b><p>One Main Admin controls everything and invites any other admin. No public admin registration.</p></div></div>
        <div className="portal-item"><span className="ic" style={{ background: "var(--red)" }}><HeartIcon /></span><div><b>Donor</b><p>Registers instantly, books appointments, tracks history and answers urgent needs.</p></div></div>
        <div className="portal-item"><span className="ic" style={{ background: "var(--blue)" }}><HospitalIcon /></span><div><b>Blood Receiver (Hospital)</b><p>Registers instantly and requests blood — emergency first. Admin and Hospital are not the same.</p></div></div>
      </div>
      <div className="auth-stats"><div><b>1,248</b><span>Registered donors</span></div><div><b>298</b><span>Units in stock</span></div><div><b>12</b><span>Partner hospitals</span></div></div>
    </section>
  );
}

function Style() {
  return (
    <style>{`
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=Sora:wght@600;700;800&display=swap');
:root{--bg:#f4f6f8;--ink:#17202b;--muted:#687482;--line:#e4e8ed;--red:#d92d20;--red-dark:#b42318;--red-soft:#fef2f1;--navy:#101b2c;--blue:#175cd3;--blue-soft:#eef4ff;--green:#12805c;--green-soft:#e7f6f0;--shadow:0 1px 2px rgba(16,24,40,.05),0 8px 24px -18px rgba(16,24,40,.25)}
*{box-sizing:border-box}body{margin:0;font-family:"IBM Plex Sans",system-ui,sans-serif;background:var(--bg);color:var(--ink);font-size:15px;line-height:1.45}button,input,select{font:inherit}button{cursor:pointer;min-height:38px}:focus-visible{outline:3px solid rgba(217,45,32,.35);outline-offset:2px}
.auth{min-height:100vh;display:grid;grid-template-columns:1.02fr 1fr;background:#fff}.auth-left{background:linear-gradient(160deg,#0c1524 0%,var(--navy) 55%,#3d0f0c 130%);color:#dbe4f0;padding:40px 44px;display:flex;flex-direction:column}.brand-row{display:flex;align-items:center;gap:12px}.drop{width:42px;height:42px;border-radius:12px;background:var(--red);display:grid;place-items:center;flex:none;box-shadow:0 8px 18px -8px rgba(217,45,32,.9)}.brand-row h1{font-family:Sora,sans-serif;margin:0;letter-spacing:-.02em;font-size:19px;color:#fff}.auth-left h2{font-family:Sora,sans-serif;margin:52px 0 14px;letter-spacing:-.02em;color:#fff;font-size:38px;line-height:1.14;max-width:480px}.auth-left h2 em{font-style:normal;color:#ff8a7a}.auth-left .lead{color:#a9bcd4;font-size:15.5px;max-width:460px;line-height:1.6;margin:0}.portal-list{margin-top:34px;display:grid;gap:12px;max-width:500px}.portal-item{display:flex;gap:14px;align-items:flex-start;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:15px 17px}.portal-item .ic{width:42px;height:42px;border-radius:11px;display:grid;place-items:center;flex:none;color:#fff}.portal-item b{color:#fff;font-size:15px;display:block}.portal-item p{color:#93a5bc;font-size:13px;margin:2px 0 0;line-height:1.5}.auth-stats{display:flex;gap:34px;margin-top:auto;padding-top:38px;flex-wrap:wrap}.auth-stats b{font-family:Sora,sans-serif;font-size:24px;color:#fff;display:block}.auth-stats span{font-size:12.5px;color:#93a5bc}
.auth-right{padding:38px 44px;display:flex;align-items:center;justify-content:center;background:var(--bg)}.auth-card{width:100%;max-width:560px}.auth-card h2{font-family:Sora,sans-serif;margin:0;letter-spacing:-.02em;font-size:26px}.auth-card .auth-sub{color:var(--muted);margin:5px 0 20px;font-size:14px}.role-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:20px}.role-card{--accent:var(--navy);--accent-soft:#e8eef7;background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:15px 12px;text-align:left;display:flex;flex-direction:column;gap:8px;color:var(--ink);text-decoration:none}.role-card .ic{width:40px;height:40px;border-radius:11px;background:var(--accent-soft);color:var(--accent);display:grid;place-items:center}.role-card b{font-size:14.5px;line-height:1.25}.role-card span{font-size:12px;color:var(--muted);line-height:1.4}.role-card.on{border-color:var(--accent);background:var(--accent-soft);box-shadow:0 10px 22px -16px rgba(16,24,40,.45)}.role-card.on .ic{background:var(--accent);color:#fff}.role-admin{--accent:#101b2c;--accent-soft:#e8eef7}.role-donor{--accent:#d92d20;--accent-soft:#fef2f1}.role-receiver{--accent:#175cd3;--accent-soft:#eef4ff}
.auth-form{background:#fff;border:1px solid var(--line);border-radius:16px;box-shadow:var(--shadow);padding:24px}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}.form-grid .full{grid-column:1/-1}.field{margin-bottom:15px}.field label{font-size:13px;font-weight:600;display:block;margin-bottom:6px}.field label small{color:var(--muted);font-weight:500}.auth-form input,.auth-form select{border:1px solid var(--line);border-radius:10px;padding:10px 12px;background:#fff;color:var(--ink);width:100%}.pass-wrap{position:relative}.pass-wrap input{padding-right:64px}.pass-wrap button{position:absolute;right:6px;top:50%;transform:translateY(-50%);background:none;border:0;color:var(--muted);font-size:12.5px;font-weight:700;padding:6px 8px;min-height:32px}.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:1px solid var(--line);background:#fff;color:var(--ink);font-weight:600;font-size:14px;padding:9px 16px;border-radius:10px;text-decoration:none}.btn.primary{background:var(--red);border-color:var(--red);color:#fff}.btn.primary:hover{background:var(--red-dark)}.note{display:flex;gap:10px;background:var(--blue-soft);border:1px solid #cfdefc;color:#1d4b8f;border-radius:12px;padding:13px 16px;font-size:13.5px}.note.green{background:var(--green-soft);border-color:#a9dec6;color:#0b5c40}.error-note{background:var(--red-soft);border:1px solid #f5c6c0;color:#8f1d12;border-radius:12px;padding:13px 16px;font-size:13.5px;margin-bottom:15px}.auth-switch{text-align:center;margin:16px 0 0;font-size:14px;color:var(--muted)}.auth-switch a{background:none;border:0;color:var(--red-dark);font-weight:700;padding:4px;min-height:32px;text-decoration:none}.foot-note{color:var(--muted);font-size:12.5px;text-align:center;margin-top:18px}.success-box{text-align:center;padding:14px 6px}.success-box .big-ic{width:66px;height:66px;border-radius:50%;background:var(--green-soft);color:var(--green);display:grid;place-items:center;margin:0 auto 16px}.success-box h3{font-family:Sora,sans-serif;font-size:21px;margin:0 0 7px}.success-box p{color:var(--muted);font-size:14px;max-width:420px;margin:0 auto 18px;line-height:1.6}
@media(max-width:1100px){.auth{grid-template-columns:1fr}.auth-left{padding:28px 22px 8px}.auth-left h2{font-size:29px;margin:30px 0 10px}.portal-list{margin-top:22px}.auth-stats{padding:24px 0 18px}.auth-right{padding:24px 16px 44px;align-items:flex-start}}@media(max-width:820px){.form-grid{grid-template-columns:1fr}.form-grid .full{grid-column:auto}}@media(max-width:640px){.role-cards{grid-template-columns:1fr}.auth-left{padding:24px 16px 10px}.auth-right{padding:20px 12px 36px}.auth-card h2{font-size:23px}.auth-form{padding:18px}.portal-item{padding:13px}.auth-stats{gap:18px}.auth-left h2{font-size:27px}}
    `}</style>
  );
}

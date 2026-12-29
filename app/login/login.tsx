"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  AuthHero,
  AuthPanel,
  CheckIcon,
  GoogleAccountModal,
  GoogleButton,
  LockIcon,
  RoleCards,
  type AuthRole,
  type DemoGoogleAccount,
} from "./auth-ui";
import { verifyDemoPassword } from "./demo-credentials";
import { setAdminSession } from "../admin/admin-session";

const roles: Record<AuthRole, {
  name: string;
  emailLabel: string;
  email: string;
  password: string;
  title: string;
  description: string;
  person: string;
}> = {
  admin: {
    name: "Admin",
    emailLabel: "Admin Email",
    email: "admin@bloodlink.org",
    password: "admin123",
    title: "Admin Login",
    description: "The powerhouse account. Admin sees and controls donors, stock, requests, members and reports — everything. New admins join only by invite.",
    person: "Muhammad Saad",
  },
  donor: {
    name: "Donor",
    emailLabel: "Email or Mobile Number",
    email: "usman.ali@bloodlink.org",
    password: "donor123",
    title: "Donor Login",
    description: "Your own dashboard: eligibility, appointments, donation history and urgent needs that match your group.",
    person: "Usman Ali",
  },
  receiver: {
    name: "Blood Receiver",
    emailLabel: "Hospital Email",
    email: "bloodbank@dhqmansehra.org",
    password: "hospital123",
    title: "Blood Receiver Login",
    description: "For hospitals. Send blood requests, track their status and check live stock availability.",
    person: "DHQ Hospital Mansehra",
  },
};

type LoginMode = "login" | "invite" | "success";
type GoogleView = "portals" | "accounts" | null;

export default function LoginPage({ initialRole = "admin" }: { initialRole?: AuthRole }) {
  const router = useRouter();
  const [role, setRole] = useState<AuthRole>(initialRole);
  const [email, setEmail] = useState(roles[initialRole].email);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authShow, setAuthShow] = useState(false);
  const [mode, setMode] = useState<LoginMode>("login");
  const [googleView, setGoogleView] = useState<GoogleView>(null);
  const [message, setMessage] = useState("");
  const [successName, setSuccessName] = useState("");

  const current = roles[role];

  const showLogin = () => {
    setAuthShow(true);
    setMode("login");
    setMessage("");
    window.setTimeout(() => document.getElementById("auth-panel")?.scrollIntoView({ behavior: "smooth" }), 0);
  };

  const chooseRole = (nextRole: AuthRole) => {
    setRole(nextRole);
    setEmail(roles[nextRole].email);
    setPassword("");
    setMessage("");
  };

  const submitLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (email.trim().toLowerCase() !== current.email) {
      setMessage("This email is not registered for the selected demo portal.");
      return;
    }

    try {
      const validPassword = await verifyDemoPassword(role, current.email, password, current.password);
      if (!validPassword) {
        setMessage("Wrong password. This account's password was changed or the demo credentials do not match. Try again or reset your password.");
        return;
      }
    } catch {
      setMessage("This browser could not access the demo sign-in storage. Please allow session storage and try again.");
      return;
    }

    if (role === "admin") {
      try {
        setAdminSession();
      } catch {
        setMessage("This browser could not save the demo admin session. Allow session storage and try again.");
        return;
      }
      router.push("/admin");
      return;
    }

    setSuccessName(current.person);
    setMode("success");
    setMessage(`Design preview — signed in as ${current.name}.`);
  };

  const selectGoogleAccount = (account: DemoGoogleAccount) => {
    setGoogleView(null);
    if (account.kind === "other") {
      setMessage("Only the Main Admin or an invited email can sign in as Admin.");
      return;
    }
    if (account.kind === "new") {
      router.push(`/registration?role=${role}&method=Google&name=${encodeURIComponent(account.name)}&email=${encodeURIComponent(account.email)}`);
      return;
    }
    if (role === "admin") {
      try {
        setAdminSession();
      } catch {
        setMessage("This browser could not save the demo admin session. Allow session storage and try again.");
        return;
      }
      router.push("/admin");
      return;
    }
    setSuccessName(account.name);
    setMode("success");
    setAuthShow(true);
    setMessage(`Design preview — signed in with Google as ${account.name}.`);
  };

  const fillDemo = () => {
    setEmail(current.email);
    setPassword(current.password);
    setMessage("");
  };

  const submitInvite = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const inviteCode = String(data.get("inviteCode")).trim().toUpperCase();
    const inviteEmail = String(data.get("inviteEmail")).trim();
    const inviteName = String(data.get("inviteName")).trim();
    const invitePassword = String(data.get("invitePassword"));
    const confirmPassword = String(data.get("confirmPassword"));

    if (invitePassword !== confirmPassword) {
      setMessage("Passwords do not match. Please write the same password twice.");
      return;
    }
    if (inviteCode !== "BL-ADMIN-7K2P" || inviteEmail.toLowerCase() !== "bilal@bloodlink.org") {
      setMessage("This invite code or email is not valid. Only an invite sent by the Main Admin works.");
      return;
    }
    setSuccessName(inviteName);
    setMode("success");
    setMessage("Design preview — invited Admin account accepted.");
  };

  return (
    <main className={`auth${authShow ? " show-auth" : ""}`}>
      <AuthHero
        onLogin={showLogin}
        onGoogle={() => {
          setAuthShow(true);
          setGoogleView("portals");
        }}
      />

      <AuthPanel onBack={() => {
        setAuthShow(false);
        setGoogleView(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}>
        {mode === "success" ? (
          <div className="auth-form success-box">
            <div className="big-ic"><CheckIcon size={34} /></div>
            <h3>Welcome, {successName.split(" ")[0]}!</h3>
            <p>{message || `Signed in as ${current.name}.`}</p>
            <p className="google-note">Design preview — connect an authentication provider to enable real accounts and sessions.</p>
            <button type="button" className="btn primary" style={{ width: "auto", padding: "12px 22px" }} onClick={() => {
              setMode("login");
              setMessage("");
            }}>Back to Login / Sign in</button>
          </div>
        ) : mode === "invite" ? (
          <>
            <h2>Accept Admin Invite</h2>
            <p className="auth-sub">Admin accounts are never created from a public form. Enter the one-time invite code the Main Admin sent you, then create your password.</p>
            <form className="auth-form" onSubmit={submitInvite}>
              <div className="demo-box"><p><b>Demo invite</b> — code <b>BL-ADMIN-7K2P</b> (sent to Dr. Bilal Ahmed)</p></div>
              <div className="field"><label htmlFor="inviteCode">Invite Code</label><input id="inviteCode" name="inviteCode" placeholder="BL-ADMIN-XXXX" required autoComplete="off" /></div>
              <div className="field"><label htmlFor="inviteName">Your Full Name</label><input id="inviteName" name="inviteName" placeholder="e.g. Dr. Bilal Ahmed" required /></div>
              <div className="field"><label htmlFor="inviteEmail">Your Email <small>(same as invite)</small></label><input id="inviteEmail" name="inviteEmail" type="email" placeholder="name@bloodlink.org" required /></div>
              <div className="form-grid">
                <div className="field"><label htmlFor="invitePassword">Create Password</label><input id="invitePassword" name="invitePassword" type="password" placeholder="Minimum 6 characters" minLength={6} required autoComplete="new-password" /></div>
                <div className="field"><label htmlFor="confirmPassword">Confirm Password</label><input id="confirmPassword" name="confirmPassword" type="password" placeholder="Repeat password" minLength={6} required autoComplete="new-password" /></div>
              </div>
              {message && <div className="error-note" role="alert">{message}</div>}
              <div className="note"><LockIcon /><div>The code works <b>once</b> and expires in 48 hours. No invite from the Main Admin = no admin account.</div></div>
              <button className="btn primary" type="submit">Create My Admin Account</button>
              <p className="auth-switch"><button type="button" onClick={() => { setMode("login"); setMessage(""); }}>Already an admin? Login here →</button></p>
            </form>
          </>
        ) : (
          <>
            <h2>Login / Sign in</h2>
            <p className="auth-sub">{current.title} — {current.description}</p>
            <div className="auth-steps" aria-label="Sign in steps">
              <span className="on"><i>1</i>Sign in</span><b aria-hidden="true">—</b><span><i>2</i>Complete profile</span><b aria-hidden="true">—</b><span><i>3</i>Dashboard</span>
            </div>
            <RoleCards role={role} onSelect={chooseRole} />
            <form className="auth-form" onSubmit={submitLogin}>
              <GoogleButton onClick={() => setGoogleView("accounts")} />
              <p className="google-note">
                {role === "admin"
                  ? "Admin Google sign-in works only for the Main Admin / invited email."
                  : `Fastest way — no password to remember. New here? Your account is created instantly, then we ask age, ${role === "donor" ? "blood group" : "licence"} and other details in the next step.`}
              </p>
              <div className="divider">or continue with email</div>
              <div className="demo-box">
                <p><b>Demo account</b> — {current.email} · password <b>{current.password}</b></p>
                <button type="button" className="btn small dark" onClick={fillDemo}>Fill Demo Login</button>
              </div>
              <div className="field">
                <label htmlFor="authEmail">{current.emailLabel}</label>
                <input id="authEmail" type={role === "donor" ? "text" : "email"} placeholder={current.email} value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="username" />
              </div>
              <div className="field">
                <label htmlFor="authPassword">Password</label>
                <div className="pass-wrap">
                  <input id="authPassword" type={showPassword ? "text" : "password"} placeholder="Enter your password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={6} autoComplete="current-password" />
                  <button type="button" onClick={() => setShowPassword((visible) => !visible)}>{showPassword ? "Hide" : "Show"}</button>
                </div>
              </div>
              {message && <div className="error-note" role="alert">{message}</div>}
              <p className="forgot-row"><Link href={`/forgot-password?role=${role}`}>Forgot password?</Link></p>
              <button className="btn primary" type="submit">Login as {current.name}</button>
              {role === "admin" ? (
                <>
                  <div className="note" style={{ marginTop: 16 }}><LockIcon /><div style={{ flex: 1 }}><b>No public admin registration.</b> There is one Main Admin. Other admins join only through an invite he sends — then they can sign in with Google or email + password.</div></div>
                  <p className="auth-switch">Invited by the Main Admin? <button type="button" onClick={() => { setMode("invite"); setMessage(""); }}>I have an invite code →</button></p>
                </>
              ) : (
                <p className="auth-switch">New {role === "donor" ? "donor" : "hospital"}? <Link href={`/registration?role=${role}`}>Create account with email — active instantly →</Link></p>
              )}
            </form>
          </>
        )}
      </AuthPanel>

      {googleView && (
        <GoogleAccountModal
          view={googleView}
          role={role}
          onClose={() => setGoogleView(null)}
          onChooseRole={(nextRole) => {
            chooseRole(nextRole);
            setGoogleView("accounts");
          }}
          onSelectAccount={selectGoogleAccount}
        />
      )}
    </main>
  );
}

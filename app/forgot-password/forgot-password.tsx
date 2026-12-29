"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  AuthHero,
  AuthPanel,
  AuthSteps,
  CheckIcon,
  GoogleButton,
  LockIcon,
  RoleCards,
  type AuthRole,
} from "../login/auth-ui";
import { updateDemoPassword, verifyDemoPassword } from "../login/demo-credentials";

type ResetRole = AuthRole;
type ResetStep = 1 | 2 | 3 | 4;

const demoAccounts: Record<ResetRole, { name: string; email: string; password: string }> = {
  admin: {
    name: "Muhammad Saad",
    email: "admin@bloodlink.org",
    password: "admin123",
  },
  donor: {
    name: "Usman Ali",
    email: "usman.ali@bloodlink.org",
    password: "donor123",
  },
  receiver: {
    name: "DHQ Hospital Mansehra",
    email: "bloodbank@dhqmansehra.org",
    password: "hospital123",
  },
};

const resetStepLabels = ["Your email", "Verify code", "New password"];

function createResetCode() {
  const buffer = new Uint32Array(1);
  let value: number;
  do {
    window.crypto.getRandomValues(buffer);
    value = buffer[0];
  } while (value >= 4_294_967_200);
  return String(100_000 + (value % 900_000));
}

export default function ForgotPassword({ initialRole }: { initialRole: ResetRole }) {
  const router = useRouter();
  const [role, setRole] = useState<ResetRole>(initialRole);
  const [step, setStep] = useState<ResetStep>(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [expiresAt, setExpiresAt] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const account = demoAccounts[role];
  const portalTitle = role === "receiver" ? "Blood Receiver" : role[0].toUpperCase() + role.slice(1);
  const passwordLengthValid = newPassword.length >= 8;
  const passwordMixValid = /[A-Za-z]/.test(newPassword) && /[0-9]/.test(newPassword);
  const passwordsMatch = Boolean(newPassword && newPassword === confirmPassword);

  useEffect(() => {
    if (!notice) return;
    const timeout = window.setTimeout(() => setNotice(""), 3500);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  const selectRole = (selected: AuthRole) => {
    setRole(selected);
    setStep(1);
    setEmail("");
    setCode("");
    setError("");
    setNotice("");
  };

  const sendCode = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setNotice("");
    if (email.trim().toLowerCase() !== account.email.toLowerCase()) {
      setError(`This email is not registered for the ${role === "receiver" ? "Blood Receiver" : role} portal. Use the registered email shown in the demo account.`);
      return;
    }

    setEmail(account.email);
    setCode(createResetCode());
    setExpiresAt(Date.now() + 10 * 60 * 1000);
    setAttempts(0);
    setStep(2);
    setNotice(`Reset code sent to ${account.email} — check the email preview and enter the code.`);
  };

  const resendCode = () => {
    setCode(createResetCode());
    setExpiresAt(Date.now() + 10 * 60 * 1000);
    setAttempts(0);
    setError("");
    setNotice("A new code preview is ready. The previous code no longer works.");
  };

  const verifyCode = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setNotice("");
    const formData = new FormData(event.currentTarget);
    const submittedCode = String(formData.get("code") ?? "").trim();

    if (Date.now() > expiresAt) {
      setStep(1);
      setCode("");
      setError("That code expired (10 minutes). Write your email again to get a new code.");
      return;
    }

    if (submittedCode !== code) {
      const nextAttempts = attempts + 1;
      setAttempts(nextAttempts);
      if (nextAttempts >= 5) {
        setStep(1);
        setCode("");
        setError("Too many wrong attempts — that code is cancelled for safety. Request a new code.");
        return;
      }
      setError(`Wrong code. Check the email preview and try again — ${5 - nextAttempts} attempt(s) left.`);
      return;
    }

    setStep(3);
    setError("");
    setNotice("Code verified — now create your new password.");
  };

  const changePassword = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (!passwordLengthValid) {
      setError("New password must be at least 8 characters.");
      return;
    }
    if (!passwordMixValid) {
      setError("New password must contain letters and numbers both.");
      return;
    }
    if (!passwordsMatch) {
      setError("Passwords do not match. Write the same new password twice.");
      return;
    }

    try {
      const isOldPassword = await verifyDemoPassword(
        role,
        email,
        newPassword,
        account.password,
      );
      if (isOldPassword) {
        setError("This is your old password. Choose a different new password.");
        return;
      }
      await updateDemoPassword(role, email, newPassword);
      setCode("");
      setStep(4);
    } catch {
      setError("The password could not be saved in this browser session. Allow session storage and try again.");
    }
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setNotice(`Reset code copied: ${code}`);
    } catch {
      setNotice("Clipboard access is unavailable. Use the code shown in the email preview.");
    }
  };

  const backToLogin = () => router.push(`/login?role=${role}`);

  return (
    <main className="auth show-auth">
      <AuthHero onLogin={backToLogin} onGoogle={backToLogin} />
      <AuthPanel onBack={backToLogin}>
        <h2>Forgot Password</h2>
        <p className="auth-sub">
          {step === 1
            ? "Write your registered email — we will send a 6-digit reset code. Google users do not need this: sign in with Google directly."
            : step === 2
              ? "We sent a 6-digit code to your email. Write it below to prove this account is yours."
              : step === 3
                ? `Code verified. Now create a new password for your ${portalTitle} account.`
                : "Your password has been changed."}
        </p>
        <AuthSteps step={step} labels={resetStepLabels} />

        {step === 4 ? (
          <div className="auth-form success-box">
            <div className="big-ic"><CheckIcon size={34} /></div>
            <h3>Password Changed Successfully</h3>
            <p>
              The new password is active for <b>{email}</b> (
              {portalTitle} portal). Your old password will no longer work — login now with the new password.
            </p>
            <button type="button" className="btn primary" style={{ width: "auto", padding: "12px 24px" }} onClick={backToLogin}>
              Login with New Password →
            </button>
          </div>
        ) : step === 2 ? (
          <form className="auth-form" onSubmit={verifyCode}>
            <div className="account-chip">
              <MailIcon />
              <span>Code sent to <b>{email}</b> · {portalTitle} portal</span>
              <button type="button" className="btn small" onClick={() => {
                setStep(1);
                setCode("");
                setError("");
                setNotice("");
              }}>Change email</button>
            </div>
            <div className="mail-preview">
              <div className="mail-head">
                <MailIcon />
                <span><b>BloodLink</b> · Password reset code</span>
                <span className="badge b-amber">Demo email preview</span>
              </div>
              <div className="code-display" aria-label={`Your reset code is ${code.split("").join(" ")}`}>{code}</div>
              <p className="small muted" style={{ textAlign: "center" }}>
                Valid for <b>10 minutes</b> · one-time use · never share this code with anyone.
              </p>
              <div className="forgot-actions">
                <button type="button" className="btn" onClick={copyCode}>Copy Code</button>
                <button type="button" className="btn" onClick={resendCode}>Resend Code</button>
              </div>
            </div>
            {error && <div className="form-error" role="alert">{error}</div>}
            <div className="field">
              <label htmlFor="forgotCode">Enter 6-Digit Code</label>
              <input
                id="forgotCode"
                name="code"
                className="code-input"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9]{6}"
                maxLength={6}
                placeholder="------"
                required
              />
            </div>
            <button className="btn primary" type="submit">Verify Code →</button>
            <p className="auth-switch"><Link href={`/login?role=${role}`}>← Back to Login / Sign in</Link></p>
          </form>
        ) : step === 3 ? (
          <form className="auth-form" onSubmit={changePassword}>
            <div className="account-chip">
              <LockIcon />
              <span>New password for <b>{email}</b> · {portalTitle} portal</span>
            </div>
            {error && <div className="form-error" role="alert">{error}</div>}
            <div className="field">
              <label htmlFor="newPass">New Password</label>
              <div className="pass-wrap">
                <input id="newPass" type={showNewPassword ? "text" : "password"} placeholder="Create a strong password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} required autoComplete="new-password" />
                <button type="button" onClick={() => setShowNewPassword((visible) => !visible)}>{showNewPassword ? "Hide" : "Show"}</button>
              </div>
            </div>
            <ul className="pw-rules">
              <li className={passwordLengthValid ? "ok" : ""}>At least 8 characters</li>
              <li className={passwordMixValid ? "ok" : ""}>Letters and numbers both</li>
              <li className={passwordsMatch ? "ok" : ""}>Confirm password matches</li>
            </ul>
            <div className="field">
              <label htmlFor="newPass2">Confirm New Password</label>
              <div className="pass-wrap">
                <input id="newPass2" type={showConfirmPassword ? "text" : "password"} placeholder="Repeat the new password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required autoComplete="new-password" />
                <button type="button" onClick={() => setShowConfirmPassword((visible) => !visible)}>{showConfirmPassword ? "Hide" : "Show"}</button>
              </div>
            </div>
            <button className="btn primary" type="submit">Change Password</button>
            <p className="auth-switch"><button type="button" onClick={() => {
              setStep(1);
              setCode("");
              setError("");
            }}>← Back to Login / Sign in</button></p>
          </form>
        ) : (
          <>
            <RoleCards role={role} onSelect={selectRole} />
            <form className="auth-form" onSubmit={sendCode}>
              <div className="demo-box">
                <p><b>Try it</b> — demo {portalTitle} email: <b>{account.email}</b></p>
                <button type="button" className="btn small dark" onClick={() => { setEmail(account.email); setError(""); }}>Fill Demo Email</button>
              </div>
              {error && <div className="form-error" role="alert">{error}</div>}
              <div className="field">
                <label htmlFor="forgotEmail">
                  {role === "receiver" ? "Registered Hospital Email" : role === "admin" ? "Registered Admin Email" : "Registered Email Address"}
                </label>
                <input id="forgotEmail" type="email" placeholder={account.email} value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" />
              </div>
              {role === "admin" && (
                <div className="note" style={{ marginBottom: 15 }}>
                  <LockIcon />
                  <div><b>Admin security:</b> the reset code goes only to the registered Main Admin / invited admin email, expires in 10 minutes and works one time only.</div>
                </div>
              )}
              <button className="btn primary" type="submit">Send Reset Code</button>
              <div className="divider">or</div>
              <GoogleButton onClick={backToLogin} />
              <p className="google-note">Signed in with Google before? No password needed — continue with Google.</p>
              <p className="auth-switch"><Link href={`/login?role=${role}`}>← Back to Login / Sign in</Link></p>
            </form>
          </>
        )}
      </AuthPanel>
      <div className={`toast${notice ? " show" : ""}`} role="status">{notice}</div>
    </main>
  );
}

function MailIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

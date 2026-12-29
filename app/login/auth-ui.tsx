"use client";

import { Fragment, type ReactNode } from "react";

export type AuthRole = "admin" | "donor" | "receiver";

export type DemoGoogleAccount = {
  kind: "existing" | "invited" | "new" | "other";
  name: string;
  email: string;
  label: string;
};

const roleDetails: Record<AuthRole, { name: string; tag: string }> = {
  admin: { name: "Admin", tag: "Powerhouse — full control of everything" },
  donor: { name: "Donor", tag: "Book, donate, track your history" },
  receiver: { name: "Blood Receiver", tag: "Hospital — request & track blood" },
};

export function BloodDropIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
      <path d="M12 2.7 5.6 10a8 8 0 1 0 12.8 0L12 2.7z" />
    </svg>
  );
}

export function ShieldIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3z" />
      <path d="m9 12 2 2 4-4.5" />
    </svg>
  );
}

export function HeartIcon({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 20.5S3.5 15.5 3.5 9.3A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 8.5 3.3c0 6.2-8.5 11.2-8.5 11.2z" />
    </svg>
  );
}

export function HospitalIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 21V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v15" />
      <path d="M2 21h20M12 8v6M9 11h6" />
    </svg>
  );
}

export function LockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

export function CheckIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m4 12.5 5 5L20 6.5" />
    </svg>
  );
}

export function GoogleIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  );
}

export function AuthHero({
  onLogin,
  onGoogle,
}: {
  onLogin: () => void;
  onGoogle: () => void;
}) {
  return (
    <section className="auth-left">
      <div className="brand-row">
        <div className="drop" aria-hidden="true"><BloodDropIcon /></div>
        <h1>
          BloodLink
          <small style={{ display: "block", color: "#93a5bc", fontSize: "11.5px", fontWeight: 500, marginTop: 2 }}>
            Community Blood Donation &amp; Stock System
          </small>
        </h1>
      </div>
      <h2>One system.<br /><em>Three separate portals.</em></h2>
      <p className="lead">
        Admin runs everything. Donors give blood. Hospitals receive it. First sign in with Google or email — age, blood group and other details are asked after. Emergencies never wait.
      </p>
      <div className="hero-cta">
        <button type="button" className="btn primary" onClick={onLogin}>Login / Sign in</button>
        <button type="button" className="btn" onClick={onGoogle}><GoogleIcon /><span>Continue with Google</span></button>
      </div>
      <p className="hero-cta-note">
        Like other software: tap Login / Sign in, choose Google or email + password. New donor or hospital? Account is created instantly — complete your profile in the next step.
      </p>
      <div className="portal-list">
        <div className="portal-item">
          <span className="ic" style={{ background: "#22365a" }}><ShieldIcon /></span>
          <div><b>Admin — Powerhouse</b><p>One Main Admin controls everything and invites any other admin. No public admin registration.</p></div>
        </div>
        <div className="portal-item">
          <span className="ic" style={{ background: "var(--auth-red)" }}><HeartIcon size={22} /></span>
          <div><b>Donor</b><p>Registers instantly, books appointments, tracks history and answers urgent needs.</p></div>
        </div>
        <div className="portal-item">
          <span className="ic" style={{ background: "var(--auth-blue)" }}><HospitalIcon /></span>
          <div><b>Blood Receiver (Hospital)</b><p>Registers instantly and requests blood — emergency first. Admin and Hospital are not the same.</p></div>
        </div>
      </div>
      <div className="auth-stats">
        <div><b>1,248</b><span>Registered donors</span></div>
        <div><b>298</b><span>Units in stock</span></div>
        <div><b>12</b><span>Partner hospitals</span></div>
      </div>
    </section>
  );
}

export function RoleCards({
  role,
  onSelect,
}: {
  role: AuthRole;
  onSelect: (role: AuthRole) => void;
}) {
  return (
    <div className="role-cards" role="tablist" aria-label="Choose your portal">
      {(["admin", "donor", "receiver"] as const).map((item) => {
        const detail = roleDetails[item];
        const Icon = item === "admin" ? ShieldIcon : item === "donor" ? HeartIcon : HospitalIcon;
        return (
          <button
            type="button"
            key={item}
            className={`role-card role-${item}${role === item ? " on" : ""}`}
            onClick={() => onSelect(item)}
            aria-pressed={role === item}
          >
            <span className="ic"><Icon /></span>
            <span><b>{detail.name}{item === "admin" ? " · Powerhouse" : ""}</b><br /><span>{detail.tag}</span></span>
          </button>
        );
      })}
    </div>
  );
}

export function AuthSteps({
  step,
  labels = ["Sign in", "Complete profile", "Dashboard"],
}: {
  step: 1 | 2 | 3 | 4;
  labels?: string[];
}) {
  return (
    <div className="auth-steps" aria-label="Sign in steps">
      {labels.map((label, index) => {
        const number = index + 1;
        const status = number < step ? "done" : number === step ? "on" : "";
        return (
          <Fragment key={label}>
            {index > 0 && <b aria-hidden="true">—</b>}
            <span className={status}><i>{number < step ? "✓" : number}</i>{label}</span>
          </Fragment>
        );
      })}
    </div>
  );
}

export function GoogleButton({
  label = "Continue with Google",
  onClick,
}: {
  label?: string;
  onClick: () => void;
}) {
  return (
    <button type="button" className="google-btn" onClick={onClick}>
      <GoogleIcon /><span>{label}</span>
    </button>
  );
}

export function GoogleAccountModal({
  view,
  role,
  onClose,
  onChooseRole,
  onSelectAccount,
}: {
  view: "portals" | "accounts";
  role: AuthRole;
  onClose: () => void;
  onChooseRole: (role: AuthRole) => void;
  onSelectAccount: (account: DemoGoogleAccount) => void;
}) {
  const accounts: DemoGoogleAccount[] = role === "admin"
    ? [
        { kind: "existing", name: "Muhammad Saad", email: "admin@bloodlink.org", label: "Main Admin" },
        { kind: "invited", name: "Dr. Bilal Ahmed", email: "bilal@bloodlink.org", label: "Invited Admin" },
        { kind: "other", name: "Use another Google account", email: "Only Main Admin / invited email works", label: "" },
      ]
    : role === "donor"
      ? [
          { kind: "existing", name: "Usman Ali", email: "usman.ali@gmail.com", label: "Existing donor" },
          { kind: "new", name: "Ahmed Raza", email: "ahmed.raza@gmail.com", label: "New donor" },
        ]
      : [
          { kind: "existing", name: "DHQ Hospital Mansehra", email: "bloodbank.dhq@gmail.com", label: "Existing hospital" },
          { kind: "new", name: "City Care Hospital", email: "citycare.hospital@gmail.com", label: "New hospital" },
        ];
  const title = view === "portals" ? "Continue with Google" : "Sign in with Google";

  return (
    <div className="modal-back" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="google-dialog-title">
        <header className="modal-head">
          <div>
            <h3 id="google-dialog-title">{title}</h3>
            <p>{view === "portals" ? "Choose your portal first" : `BloodLink · ${roleDetails[role].name} portal`}</p>
          </div>
        </header>
        <div className="modal-body">
          {view === "portals" ? (
            <>
              <p className="muted small" style={{ marginBottom: 14 }}>
                First choose your portal — then choose your Google account. New donor or hospital? Account is created instantly, details (age, blood group, licence) are asked after.
              </p>
              {(["donor", "receiver", "admin"] as const).map((item) => {
                const detail = roleDetails[item];
                const Icon = item === "admin" ? ShieldIcon : item === "donor" ? HeartIcon : HospitalIcon;
                return (
                  <button type="button" className="g-account" key={item} onClick={() => onChooseRole(item)}>
                    <span className="avatar" style={{ background: "var(--auth-red-soft)", color: "var(--auth-red-dark)" }}><Icon /></span>
                    <span style={{ minWidth: 0 }}><b>{detail.name}{item === "admin" ? " · Powerhouse" : ""}</b><span>{detail.tag}</span></span>
                    <span className="tag">Google →</span>
                  </button>
                );
              })}
            </>
          ) : (
            <>
              <div className="google-modal-brand">
                <GoogleIcon size={34} />
                <h3>Choose an account</h3>
                <p className="muted small">to continue to <b>BloodLink</b> as {roleDetails[role].name}</p>
              </div>
              {accounts.map((account) => (
                <button type="button" className="g-account" key={account.email} onClick={() => onSelectAccount(account)}>
                  <span className="avatar">{initials(account.name)}</span>
                  <span style={{ minWidth: 0 }}><b>{account.name}</b><span>{account.email}</span></span>
                  {account.label && <span className="tag">{account.label}</span>}
                </button>
              ))}
              <p className="muted small" style={{ textAlign: "center", marginTop: 6 }}>
                Design preview — demo Google accounts. {role === "admin"
                  ? "Admin Google sign-in works only for the Main Admin or an invited email."
                  : "New account? Age, blood group and other details are asked in the next step — Complete profile."}
              </p>
            </>
          )}
        </div>
        <footer className="modal-foot">
          <button type="button" className="btn" onClick={onClose}>Cancel</button>
        </footer>
      </section>
    </div>
  );
}

function initials(name: string) {
  return name.split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join("").toUpperCase();
}

export function AuthPanel({
  children,
  onBack,
}: {
  children: ReactNode;
  onBack: () => void;
}) {
  return (
    <section className="auth-right">
      <div className="auth-card" id="auth-panel">
        <button type="button" className="btn small mobile-back" onClick={onBack}>← Back</button>
        {children}
        <p className="foot-note">Web UI design preview with demo data · Google or email sign-in · Complete profile after · Admin by invite only</p>
      </div>
    </section>
  );
}

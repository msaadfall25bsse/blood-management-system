"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  AuthHero,
  AuthPanel,
  AuthSteps,
  CheckIcon,
  GoogleAccountModal,
  GoogleButton,
  RoleCards,
  type AuthRole,
  type DemoGoogleAccount,
} from "../login/auth-ui";

type RegistrationRole = Exclude<AuthRole, "admin">;
type RegistrationMethod = "Google" | "email + password";
type RegistrationStage = "sign-in" | "profile" | "success";
type GoogleView = "portals" | "accounts" | null;

type PendingProfile = {
  role: RegistrationRole;
  name: string;
  email: string;
  method: RegistrationMethod;
};

export default function Registration({
  initialRole,
  initialMethod,
  initialName = "",
  initialEmail = "",
}: {
  initialRole: RegistrationRole;
  initialMethod?: "Google";
  initialName?: string;
  initialEmail?: string;
}) {
  const router = useRouter();
  const [role, setRole] = useState<RegistrationRole>(initialRole);
  const [stage, setStage] = useState<RegistrationStage>(initialMethod ? "profile" : "sign-in");
  const [pendingProfile, setPendingProfile] = useState<PendingProfile | null>(
    initialMethod ? { role: initialRole, name: initialName, email: initialEmail, method: "Google" } : null,
  );
  const [showAuth, setShowAuth] = useState(true);
  const [googleView, setGoogleView] = useState<GoogleView>(null);
  const [message, setMessage] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [profileName, setProfileName] = useState(initialName);
  const [successName, setSuccessName] = useState("");

  const updateRole = (selected: AuthRole) => {
    if (selected === "admin") {
      router.push("/login");
      return;
    }
    setRole(selected);
    setMessage("");
    if (pendingProfile) {
      setPendingProfile({ ...pendingProfile, role: selected });
    }
  };

  const startProfile = (profile: PendingProfile) => {
    setPendingProfile(profile);
    setProfileName(profile.name);
    setPassword("");
    setConfirmPassword("");
    setStage("profile");
    setMessage("");
    setGoogleView(null);
    setShowAuth(true);
  };

  const submitSignIn = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name")).trim();
    const email = String(formData.get("email")).trim();
    if (password !== confirmPassword) {
      setMessage("Passwords do not match. Please write the same password twice.");
      return;
    }
    startProfile({ role, name, email, method: "email + password" });
  };

  const submitProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");
    const formData = new FormData(event.currentTarget);
    const age = Number(formData.get("age"));
    const weight = Number(formData.get("weight"));
    if (role === "donor" && (!age || age < 18 || age > 60)) {
      setMessage("Donor age must be between 18 and 60 years.");
      return;
    }
    if (role === "donor" && (!weight || weight < 50)) {
      setMessage("Donor weight must be at least 50 kg.");
      return;
    }
    setSuccessName(String(formData.get("name")).trim());
    setStage("success");
  };

  const selectGoogleAccount = (account: DemoGoogleAccount) => {
    if (account.kind === "existing") {
      setGoogleView(null);
      setMessage("This demo Google account already has a profile. Choose Login / Sign in instead.");
      return;
    }
    startProfile({ role, name: account.name, email: account.email, method: "Google" });
  };

  const currentProfile = pendingProfile ?? {
    role,
    name: "",
    email: "",
    method: "email + password" as const,
  };

  return (
    <main className={`auth${showAuth ? " show-auth" : ""}`}>
      <AuthHero
        onLogin={() => {
          setShowAuth(true);
          window.setTimeout(() => document.getElementById("registration-panel")?.scrollIntoView({ behavior: "smooth" }), 0);
        }}
        onGoogle={() => {
          setShowAuth(true);
          setGoogleView("portals");
        }}
      />
      <AuthPanel onBack={() => {
        setShowAuth(false);
        setGoogleView(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}>
        <div id="registration-panel">
          {stage === "success" ? (
            <div className="auth-form success-box">
              <div className="big-ic"><CheckIcon size={34} /></div>
              <h3>Account Active, {successName.split(" ")[0]}!</h3>
              <p>
                Your {role === "donor" ? "donor" : "hospital"} account is <b>registered and active right now</b> — no approval, no waiting.{" "}
                {role === "donor"
                  ? "You can book an appointment or answer an urgent need immediately."
                  : "You can send a blood request immediately — emergency cases never wait."}
              </p>
              <p className="google-note">Design preview — connect an authentication provider to save profiles and enable real accounts.</p>
              <Link className="btn primary" style={{ width: "auto", padding: "12px 22px" }} href="/login">Go to Login / Sign in</Link>
            </div>
          ) : stage === "profile" ? (
            <>
              <h2>Complete Your Profile</h2>
              <p className="auth-sub">
                You are signed in with <b>{currentProfile.method}</b> as <b>{currentProfile.email}</b>. Now only the required details — your {role === "donor" ? "donor" : "hospital"} account becomes active instantly after this step. No approval wait.
              </p>
              <AuthSteps step={2} />
              <form className="auth-form" onSubmit={submitProfile}>
                {role === "donor" ? (
                  <div className="form-grid">
                    <div className="field full"><label htmlFor="cpName">Full Name</label><input id="cpName" name="name" value={profileName} onChange={(event) => setProfileName(event.target.value)} required /></div>
                    <div className="field full"><label htmlFor="cpEmail">Email <small>(signed in with {currentProfile.method})</small></label><input id="cpEmail" type="email" value={currentProfile.email} readOnly /></div>
                    <div className="field"><label htmlFor="cpGroup">Blood Group</label><select id="cpGroup" name="group" defaultValue="O+" style={{ width: "100%" }}>{["A+","A-","B+","B-","AB+","AB-","O+","O-"].map((group) => <option key={group}>{group}</option>)}</select></div>
                    <div className="field"><label htmlFor="cpAge">Age <small>18 – 60</small></label><input id="cpAge" name="age" type="number" min="18" max="60" placeholder="25" required /></div>
                    <div className="field"><label htmlFor="cpPhone">Mobile Number</label><input id="cpPhone" name="phone" type="tel" placeholder="03xx xxxxxxx" required /></div>
                    <div className="field"><label htmlFor="cpCity">City</label><input id="cpCity" name="city" placeholder="Mansehra" required /></div>
                    <div className="field full"><label htmlFor="cpWeight">Weight <small>kg · minimum 50</small></label><input id="cpWeight" name="weight" type="number" min="50" placeholder="65" required /></div>
                  </div>
                ) : (
                  <div className="form-grid">
                    <div className="field full"><label htmlFor="cpName">Hospital Name</label><input id="cpName" name="name" value={profileName} onChange={(event) => setProfileName(event.target.value)} required /></div>
                    <div className="field full"><label htmlFor="cpEmail">Hospital Email <small>(signed in with {currentProfile.method})</small></label><input id="cpEmail" type="email" value={currentProfile.email} readOnly /></div>
                    <div className="field"><label htmlFor="cpLicence">Licence Number</label><input id="cpLicence" name="licence" placeholder="PHC-0000" required /></div>
                    <div className="field"><label htmlFor="cpContact">Contact Person</label><input id="cpContact" name="contact" placeholder="Dr. / Mr. name" required /></div>
                    <div className="field"><label htmlFor="cpPhone">Phone Number</label><input id="cpPhone" name="phone" type="tel" placeholder="0997 000 000" required /></div>
                    <div className="field"><label htmlFor="cpCity">City</label><input id="cpCity" name="city" placeholder="Mansehra" required /></div>
                  </div>
                )}
                {message && <div className="error-note" role="alert">{message}</div>}
                <div className="note green" style={{ marginBottom: 15 }}><CheckIcon /><div><b>No waiting:</b> account <b>active instantly</b> after Complete Profile — in an emergency, there is no time to wait.</div></div>
                <button className="btn primary" type="submit">Complete Profile — Activate Account</button>
                <p className="auth-switch"><button type="button" onClick={() => { setStage("sign-in"); setMessage(""); }}>← Back to Login / Sign in</button></p>
              </form>
            </>
          ) : (
            <>
              <h2>Create {role === "donor" ? "Donor" : "Hospital"} Account</h2>
              <p className="auth-sub">
                Step 1 is only sign-in. {role === "donor" ? "Age, blood group, phone and city" : "Licence, contact person, phone and city"} are asked in Step 2 — Complete profile — right after.
              </p>
              <AuthSteps step={1} />
              <RoleCards role={role} onSelect={updateRole} />
              <form className="auth-form" onSubmit={submitSignIn}>
                <GoogleButton label="Sign up with Google" onClick={() => setGoogleView("accounts")} />
                <p className="google-note">Recommended — no password to create or remember.</p>
                <div className="divider">or create account with email</div>
                <div className="field"><label htmlFor="regName">{role === "donor" ? "Full Name" : "Hospital Name"}</label><input id="regName" name="name" placeholder={role === "donor" ? "e.g. Muhammad Ali" : "e.g. City Care Hospital"} required autoComplete="name" /></div>
                <div className="field"><label htmlFor="regEmail">{role === "donor" ? "Email Address" : "Hospital Email"}</label><input id="regEmail" name="email" type="email" placeholder={role === "donor" ? "you@example.com" : "bloodbank@hospital.org"} required autoComplete="email" /></div>
                <div className="form-grid">
                  <div className="field"><label htmlFor="regPass">Create Password</label><div className="pass-wrap"><input id="regPass" type={showPassword ? "text" : "password"} placeholder="Minimum 6 characters" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={6} autoComplete="new-password" /><button type="button" onClick={() => setShowPassword((visible) => !visible)}>{showPassword ? "Hide" : "Show"}</button></div></div>
                  <div className="field"><label htmlFor="regPass2">Confirm Password</label><input id="regPass2" type={showPassword ? "text" : "password"} placeholder="Repeat password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required minLength={6} autoComplete="new-password" /></div>
                </div>
                {message && <div className="error-note" role="alert">{message}</div>}
                <button className="btn primary" type="submit">Continue — Complete Profile →</button>
                <p className="auth-switch">Already registered? <Link href="/login">Login here →</Link></p>
              </form>
              <p className="google-note">Email account and profile saving are in design-preview mode until authentication is configured.</p>
            </>
          )}
        </div>
      </AuthPanel>
      {googleView && (
        <GoogleAccountModal
          view={googleView}
          role={role}
          onClose={() => setGoogleView(null)}
          onChooseRole={(nextRole) => {
            updateRole(nextRole);
            setGoogleView("accounts");
          }}
          onSelectAccount={selectGoogleAccount}
        />
      )}
    </main>
  );
}

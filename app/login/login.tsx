"use client";

import { useState } from "react";

type Role = "admin" | "donor" | "hospital";

export default function LoginPage() {
  const [role, setRole] = useState<Role>("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#f6f7fb", padding: 24 }}>
      <section style={{ width: "100%", maxWidth: 440, background: "#fff", borderRadius: 20, padding: 32, boxShadow: "0 20px 50px rgba(0,0,0,.08)" }}>
        <h1 style={{ margin: 0, fontSize: 28 }}>Blood Donation System</h1>
        <p style={{ color: "#666" }}>Login to your account</p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, margin: "20px 0" }}>
          {(["admin", "donor", "hospital"] as Role[]).map((item) => (
            <button
              key={item}
              onClick={() => setRole(item)}
              style={{
                padding: 12,
                borderRadius: 12,
                border: "1px solid #ddd",
                background: role === item ? "#c62828" : "#fff",
                color: role === item ? "#fff" : "#111",
                textTransform: "capitalize",
                cursor: "pointer",
              }}
            >
              {item}
            </button>
          ))}
        </div>

        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter email" style={{ width: "100%", padding: 12, margin: "8px 0 16px", borderRadius: 12, border: "1px solid #ddd" }} />

        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" style={{ width: "100%", padding: 12, margin: "8px 0 20px", borderRadius: 12, border: "1px solid #ddd" }} />

        <button style={{ width: "100%", padding: 14, border: 0, borderRadius: 12, background: "#c62828", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
          Login as {role}
        </button>

        <p style={{ textAlign: "center", color: "#666" }}>
          New donor or hospital? <a href="/register">Register</a>
        </p>
      </section>
    </main>
  );
}
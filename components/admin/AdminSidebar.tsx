"use client";

import { adminModules, type AdminModule } from "@/app/admin/module-list";
import AdminIcon, { type AdminIconName } from "./AdminIcon";

const iconByModule: Record<string, AdminIconName> = {
  Dashboard: "dashboard",
  "Blood Stock": "blood",
  "Blood Requests": "requests",
  Emergency: "emergency",
  Donations: "donations",
  Donors: "donors",
  Hospitals: "hospitals",
  "Users & Roles": "users",
  Reports: "reports",
  Settings: "settings",
};

export default function AdminSidebar({
  activeModule,
  open,
  onNavigate,
  onLogout,
}: {
  activeModule: string;
  open: boolean;
  onNavigate: (module: string) => void;
  onLogout: () => void;
}) {
  const mainModules = adminModules.filter((module) => module.section === "main");
  const manageModules = adminModules.filter((module) => module.section === "manage");

  const renderLinks = (modules: readonly AdminModule[]) =>
    modules.map((module) => (
      <a
        key={module.id}
        href={`#${module.id.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
        className={activeModule === module.id ? "active" : ""}
        aria-current={activeModule === module.id ? "page" : undefined}
        onClick={(event) => {
          event.preventDefault();
          onNavigate(module.id);
        }}
      >
        <AdminIcon name={iconByModule[module.id]} />
        {module.label}
        {"count" in module && <span className="count">{module.count}</span>}
      </a>
    ));

  return (
    <aside className={`sidebar${open ? " open" : ""}`} aria-label="Admin modules">
      <div className="brand">
        <div className="brand-mark"><AdminIcon name="blood-solid" size={21} /></div>
        <div><b>Community Blood</b><span>Admin Panel</span></div>
      </div>
      <p className="nav-label">Main Menu</p>
      <nav className="nav">{renderLinks(mainModules)}</nav>
      <p className="nav-label">Manage</p>
      <nav className="nav">{renderLinks(manageModules)}</nav>
      <div className="side-foot">
        <div className="admin-chip">
          <div className="avatar">A</div>
          <div><b>Admin</b><span>Super Admin</span></div>
          <button className="logout" type="button" aria-label="Log out" onClick={onLogout}>
            <AdminIcon name="logout" />
          </button>
        </div>
      </div>
    </aside>
  );
}

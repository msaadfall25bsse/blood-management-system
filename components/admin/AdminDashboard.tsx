"use client";

import { useCallback, useState, useSyncExternalStore, type MouseEvent } from "react";
import { useRouter } from "next/navigation";
import BloodStockOverview from "@/app/admin/blood-stock/BloodStockOverview";
import CriticalStockAlert from "@/app/admin/emergency/CriticalStockAlert";
import RecentActivity from "@/app/admin/donations/RecentActivity";
import RecentDonors from "@/app/admin/donors/RecentDonors";
import DashboardStats from "@/app/admin/dashboard/DashboardStats";
import BloodRequests from "@/app/admin/requests/BloodRequests";
import WeeklyChart from "@/app/admin/reports/WeeklyChart";
import { clearAdminSession } from "@/app/admin/admin-session";
import AdminNotifications from "./AdminNotifications";
import AdminSidebar from "./AdminSidebar";
import AdminToast from "./AdminToast";
import AdminTopbar from "./AdminTopbar";
import AdminIcon from "./AdminIcon";

function getDashboardClock() {
  const now = new Date();
  const greeting = now.getHours() < 12
    ? "Good morning"
    : now.getHours() < 17
      ? "Good afternoon"
      : "Good evening";
  const date = now.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return `${greeting}, Admin\n${date}`;
}

function subscribeToClock(onChange: () => void) {
  const timer = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(timer);
}

export default function AdminDashboard() {
  const router = useRouter();
  const clock = useSyncExternalStore(
    subscribeToClock,
    getDashboardClock,
    () => "Welcome back, Admin\nOverview of blood stock, donors & requests",
  );
  const [greeting, subtitle] = clock.split("\n");
  const [activeModule, setActiveModule] = useState("Dashboard");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [hasUnreadNotifications, setHasUnreadNotifications] = useState(true);
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");

  const dismissToast = useCallback(() => setToast(""), []);
  const showToast = useCallback((message: string) => setToast(message), []);

  const navigateModule = (module: string) => {
    setActiveModule(module);
    setDrawerOpen(false);
    if (module !== "Dashboard") {
      showToast(`${module} module — ye next step mein banega. Abhi Dashboard ready hai.`);
    }
  };

  const handleLogout = () => {
    clearAdminSession();
    router.replace("/login?role=admin");
  };

  const closeOverlaysOnOutsideClick = (event: MouseEvent<HTMLDivElement>) => {
    if (!notificationsOpen) return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (!target.closest("#bellBtn") && !target.closest("#notifPanel")) {
      setNotificationsOpen(false);
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-app" onClick={closeOverlaysOnOutsideClick}>
        <div
          className={`scrim${drawerOpen ? " show" : ""}`}
          id="scrim"
          onClick={() => setDrawerOpen(false)}
        />
        <AdminSidebar
          activeModule={activeModule}
          open={drawerOpen}
          onNavigate={navigateModule}
          onLogout={handleLogout}
        />
        <div className="main">
          <AdminTopbar
            subtitle={subtitle}
            search={search}
            notificationsOpen={notificationsOpen}
            hasUnreadNotifications={hasUnreadNotifications}
            onMenu={() => setDrawerOpen(true)}
            onSearch={setSearch}
            onNotifications={() => {
              setNotificationsOpen((open) => !open);
              setHasUnreadNotifications(false);
            }}
          />
          <main className="content">
            <section className="welcome">
              <div>
                <h2 id="greeting">{greeting}</h2>
                <p>Here is what is happening in the blood bank today.</p>
              </div>
              <div className="actions">
                <button className="btn btn-ghost" type="button" onClick={() => showToast("Add Blood Stock — ye feature is module ke next step mein connect hoga.")}>
                  <AdminIcon name="plus" size={17} />
                  Add Stock
                </button>
                <button className="btn btn-primary" type="button" onClick={() => showToast("New Blood Request — ye feature is module ke next step mein connect hoga.")}>
                  <AdminIcon name="blood" size={17} />
                  New Request
                </button>
              </div>
            </section>

            <CriticalStockAlert onToast={showToast} />
            <DashboardStats />

            <section className="grid-2">
              <BloodStockOverview
                onToast={() => showToast("Blood Stock module — ye feature is module ke next step mein connect hoga.")}
              />
              <WeeklyChart />
            </section>

            <section className="grid-2b">
              <BloodRequests search={search} onToast={showToast} />
              <div className="side-panels">
                <RecentDonors onToast={showToast} />
                <RecentActivity />
              </div>
            </section>
          </main>
        </div>
        <AdminNotifications open={notificationsOpen} />
      </div>
      <AdminToast message={toast} onDismiss={dismissToast} />
    </div>
  );
}

"use client";

import AdminIcon from "./AdminIcon";

export default function AdminTopbar({
  subtitle,
  search,
  notificationsOpen,
  hasUnreadNotifications,
  onMenu,
  onSearch,
  onNotifications,
}: {
  subtitle: string;
  search: string;
  notificationsOpen: boolean;
  hasUnreadNotifications: boolean;
  onMenu: () => void;
  onSearch: (value: string) => void;
  onNotifications: () => void;
}) {
  return (
    <header className="topbar">
      <div className="topbar-in">
        <button className="menu-btn" type="button" aria-label="Open menu" onClick={onMenu}>
          <AdminIcon name="menu" size={20} />
        </button>
        <div>
          <h1>Dashboard</h1>
          <p className="sub">{subtitle}</p>
        </div>
        <label className="search">
          <AdminIcon name="search" size={17} />
          <input
            type="search"
            placeholder="Search requests, hospitals…"
            aria-label="Search requests"
            value={search}
            onChange={(event) => onSearch(event.target.value)}
          />
        </label>
        <button
          className="icon-btn"
          id="bellBtn"
          type="button"
          aria-label="Notifications"
          aria-expanded={notificationsOpen}
          onClick={onNotifications}
        >
          <AdminIcon name="bell" />
          {hasUnreadNotifications && <span className="dot" id="bellDot" />}
        </button>
      </div>
    </header>
  );
}

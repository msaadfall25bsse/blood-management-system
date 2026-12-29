"use client";

import { useMemo, useState } from "react";
import AdminCard from "@/components/admin/AdminCard";
import type { AdminToastHandler } from "@/app/admin/admin-types";

type RequestStatus = "pending" | "approved";
type RequestUrgency = "urgent" | "normal";
type RequestItem = {
  id: number;
  name: string;
  sub: string;
  group: string;
  units: number;
  urgency: RequestUrgency;
  status: RequestStatus;
  time: string;
};

const initialRequests: RequestItem[] = [
  { id: 1, name: "City Hospital", sub: "Emergency Ward · Abbottabad", group: "O−", units: 3, urgency: "urgent", status: "pending", time: "10 min ago" },
  { id: 2, name: "Fatima Noor", sub: "Receiver · Ayub Teaching Hospital", group: "A+", units: 2, urgency: "urgent", status: "pending", time: "35 min ago" },
  { id: 3, name: "General Hospital", sub: "Surgery Department · Mansehra", group: "B+", units: 4, urgency: "normal", status: "pending", time: "1 hour ago" },
  { id: 4, name: "Ali Hamza", sub: "Receiver · City Hospital", group: "AB+", units: 1, urgency: "normal", status: "approved", time: "2 hours ago" },
  { id: 5, name: "Shifa Medical Centre", sub: "ICU · Abbottabad", group: "O+", units: 5, urgency: "urgent", status: "approved", time: "3 hours ago" },
  { id: 6, name: "Maryam Bibi", sub: "Receiver · General Hospital", group: "A−", units: 2, urgency: "normal", status: "pending", time: "5 hours ago" },
];

const filters = ["all", "urgent", "pending", "approved"] as const;
type RequestFilter = (typeof filters)[number];

export default function BloodRequests({
  search,
  onToast,
}: {
  search: string;
  onToast: AdminToastHandler;
}) {
  const [requests, setRequests] = useState(initialRequests);
  const [filter, setFilter] = useState<RequestFilter>("all");
  const visibleRequests = useMemo(() => requests.filter((request) => {
    const matchesFilter = filter === "all" || request.urgency === filter || request.status === filter;
    const searchText = `${request.name} ${request.sub} ${request.group}`.toLowerCase();
    return matchesFilter && (!search || searchText.includes(search.trim().toLowerCase()));
  }), [filter, requests, search]);

  const approve = (request: RequestItem) => {
    setRequests((current) => current.map((item) =>
      item.id === request.id ? { ...item, status: "approved" } : item,
    ));
    onToast(`Request approved — ${request.units} unit(s) of ${request.group} reserved for ${request.name}.`);
  };

  return (
    <AdminCard id="requestsCard">
      <div className="card-head">
        <h2>Blood Requests</h2>
        <span className="spacer" />
        <div className="tabs" role="tablist" aria-label="Filter blood requests">
          {filters.map((item) => (
            <button
              className={`tab${filter === item ? " active" : ""}`}
              type="button"
              role="tab"
              aria-selected={filter === item}
              key={item}
              onClick={() => setFilter(item)}
            >
              {item[0].toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>
        <p>Latest requests from hospitals and receivers.</p>
      </div>
      <div className="req-list">
        {visibleRequests.length ? visibleRequests.map((request) => {
          const badge = request.status === "approved"
            ? <span className="badge badge-green">Approved</span>
            : request.urgency === "urgent"
              ? <span className="badge badge-red">Urgent</span>
              : <span className="badge badge-amber">Pending</span>;
          return (
            <div className="req" key={request.id}>
              <div className="group-chip">{request.group}</div>
              <div className="who"><b>{request.name}</b><span>{request.sub}</span></div>
              <div className="meta"><b>{request.units} unit{request.units > 1 ? "s" : ""}</b>{request.time}</div>
              {badge}
              {request.status === "pending"
                ? <button className="btn btn-primary btn-sm" type="button" onClick={() => approve(request)}>Approve</button>
                : <span className="badge badge-grey">Done</span>}
            </div>
          );
        }) : <p className="empty">No requests found. Try a different filter or search.</p>}
      </div>
      <a
        className="view-all"
        href="#blood-requests"
        onClick={(event) => {
          event.preventDefault();
          onToast("Blood Requests module — ye feature is module ke next step mein connect hoga.");
        }}
      >
        View all requests →
      </a>
    </AdminCard>
  );
}

"use client";

import AdminIcon from "@/components/admin/AdminIcon";
import type { AdminToastHandler } from "@/app/admin/admin-types";

export default function CriticalStockAlert({ onToast }: { onToast: AdminToastHandler }) {
  return (
    <section className="alert" role="alert">
      <div className="a-ic"><AdminIcon name="emergency" size={20} /></div>
      <div>
        <b>Critical stock alert — O− is running low</b>
        <p>Only 6 units of O− left. 3 emergency requests are waiting for this group.</p>
      </div>
      <button className="btn btn-primary btn-sm" type="button" onClick={() => onToast("Notify O− donors — ye feature is module ke next step mein connect hoga.")}>
        Notify Donors
      </button>
    </section>
  );
}

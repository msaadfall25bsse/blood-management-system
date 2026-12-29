import AdminIcon, { type AdminIconName } from "@/components/admin/AdminIcon";
import AdminCard from "@/components/admin/AdminCard";

const stats: {
  icon: AdminIconName;
  iconClass: string;
  badgeClass: string;
  badge: string;
  value: string;
  label: string;
  deltaClass: string;
  delta: string;
}[] = [
  { icon: "donors", iconClass: "ic-red", badgeClass: "badge-green", badge: "+12%", value: "1,248", label: "Total Donors", deltaClass: "up", delta: "▲ 46 new this month" },
  { icon: "blood", iconClass: "ic-blue", badgeClass: "badge-blue", badge: "8 groups", value: "311", label: "Blood Units in Stock", deltaClass: "down", delta: "▼ 18 units used today" },
  { icon: "requests", iconClass: "ic-amber", badgeClass: "badge-amber", badge: "3 urgent", value: "24", label: "Pending Requests", deltaClass: "up", delta: "▲ 7 new today" },
  { icon: "hospitals", iconClass: "ic-green", badgeClass: "badge-green", badge: "Active", value: "18", label: "Partner Hospitals", deltaClass: "up", delta: "▲ 2 joined this month" },
];

export default function DashboardStats() {
  return (
    <section className="stats" aria-label="Key numbers">
      {stats.map((stat) => (
        <AdminCard className="stat" key={stat.label}>
          <div className="stat-top">
            <div className={`stat-ic ${stat.iconClass}`}><AdminIcon name={stat.icon} size={21} /></div>
            <span className={`badge ${stat.badgeClass}`}>{stat.badge}</span>
          </div>
          <p className="num">{stat.value}</p>
          <p className="lbl">{stat.label}</p>
          <p className={`delta ${stat.deltaClass}`}>{stat.delta}</p>
        </AdminCard>
      ))}
    </section>
  );
}

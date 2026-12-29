import AdminCard from "@/components/admin/AdminCard";
import type { AdminToastHandler } from "@/app/admin/admin-types";

const stock = [
  { group: "A+", units: 68 },
  { group: "A−", units: 24 },
  { group: "B+", units: 54 },
  { group: "B−", units: 17 },
  { group: "O+", units: 92 },
  { group: "O−", units: 6 },
  { group: "AB+", units: 41 },
  { group: "AB−", units: 9 },
];

function stockLevel(units: number) {
  if (units < 10) return { label: "Critical", color: "#d92323", badge: "badge-red" };
  if (units < 30) return { label: "Low", color: "#e8930c", badge: "badge-amber" };
  return { label: "Good", color: "#22a355", badge: "badge-green" };
}

export default function BloodStockOverview({ onToast }: { onToast: AdminToastHandler }) {
  return (
    <AdminCard>
      <div className="card-head">
        <h2>Blood Stock Overview</h2>
        <span className="spacer" />
        <button className="btn btn-ghost btn-sm" type="button" onClick={() => onToast("Blood Stock module — ye feature is module ke next step mein connect hoga.")}>Manage Stock</button>
        <p>Available units by blood group.</p>
      </div>
      <div className="stock-grid">
        {stock.map(({ group, units }) => {
          const level = stockLevel(units);
          const percentage = Math.min(100, Math.round(units));
          return (
            <div className="stock" key={group}>
              <div className="row">
                <span className="g">{group}</span>
                <span className={`badge ${level.badge}`}>{level.label}</span>
              </div>
              <p className="units"><b>{units}</b> units available</p>
              <div className="bar"><i style={{ width: `${percentage}%`, background: level.color }} /></div>
            </div>
          );
        })}
      </div>
      <div className="legend">
        <span><i style={{ background: "#d92323" }} />Critical (&lt; 10)</span>
        <span><i style={{ background: "#e8930c" }} />Low (10–29)</span>
        <span><i style={{ background: "#22a355" }} />Good (30+)</span>
      </div>
    </AdminCard>
  );
}

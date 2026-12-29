import AdminCard from "@/components/admin/AdminCard";
import type { AdminToastHandler } from "@/app/admin/admin-types";

const donors = [
  { name: "Ahmed Raza", meta: "Abbottabad · Last donated 2 months ago", group: "A+", color: "#d92323" },
  { name: "Sardar Samiullah", meta: "Mansehra · Last donated 4 months ago", group: "O+", color: "#1d4ed8" },
  { name: "Ubaidullah Naseem", meta: "Abbottabad · Last donated 1 month ago", group: "B+", color: "#15803d" },
  { name: "Waleed Ahmed", meta: "Havelian · First-time donor", group: "AB+", color: "#b45309" },
];

function initials(name: string) {
  return name.split(" ").map((word) => word[0]).slice(0, 2).join("");
}

export default function RecentDonors({ onToast }: { onToast: AdminToastHandler }) {
  return (
    <AdminCard>
      <div className="card-head">
        <h2>Recent Donors</h2>
        <span className="spacer" />
        <span className="badge badge-green">Available</span>
      </div>
      <div className="list">
        {donors.map((donor) => (
          <div className="list-row" key={donor.name}>
            <div className="mini-av" style={{ background: donor.color }}>{initials(donor.name)}</div>
            <div className="who"><b>{donor.name}</b><span>{donor.meta}</span></div>
            <span className="badge badge-red">{donor.group}</span>
          </div>
        ))}
      </div>
      <a
        className="view-all"
        href="#donors"
        onClick={(event) => {
          event.preventDefault();
          onToast("Donors module — ye feature is module ke next step mein connect hoga.");
        }}
      >
        View all donors →
      </a>
    </AdminCard>
  );
}

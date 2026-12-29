import AdminCard from "@/components/admin/AdminCard";

const activity = [
  { color: "#d92323", text: <><b>Emergency request</b> <span>created by City Hospital (O−, 3 units)</span></>, time: "10m" },
  { color: "#15803d", text: <><b>Donation completed</b> <span>— Ahmed Raza donated 1 unit A+</span></>, time: "42m" },
  { color: "#1d4ed8", text: <><b>Stock added</b> <span>— 12 units of B+ received in blood bank</span></>, time: "2h" },
  { color: "#b45309", text: <><b>New hospital joined</b> <span>— Shifa Medical Centre</span></>, time: "Yesterday" },
];

export default function RecentActivity() {
  return (
    <AdminCard className="activity">
      <div className="card-head"><h2>Recent Activity</h2></div>
      <div className="list">
        {activity.map((item) => (
          <div className="list-row" key={item.time}>
            <span className="dotline" style={{ background: item.color }} />
            <p>{item.text}</p>
            <time>{item.time}</time>
          </div>
        ))}
      </div>
    </AdminCard>
  );
}

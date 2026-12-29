export default function AdminNotifications({ open }: { open: boolean }) {
  return (
    <div className={`notif${open ? " open" : ""}`} id="notifPanel" role="dialog" aria-label="Notifications" aria-modal="false">
      <h3>Notifications</h3>
      <div className="n-row">
        <div className="group-chip">O−</div>
        <div><p><b>Emergency request</b> <span>from City Hospital — 3 units of O− needed.</span></p><time>10 min ago</time></div>
      </div>
      <div className="n-row">
        <div className="group-chip">A+</div>
        <div><p><b>New donor registered</b> <span>— Ahmed Raza (A+) is now available.</span></p><time>42 min ago</time></div>
      </div>
      <div className="n-row">
        <div className="group-chip">B+</div>
        <div><p><b>Stock updated</b> <span>— 12 units of B+ added by blood bank.</span></p><time>2 hours ago</time></div>
      </div>
    </div>
  );
}

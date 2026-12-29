import AdminCard from "@/components/admin/AdminCard";

const week = [
  ["Mon", 18, 14],
  ["Tue", 22, 17],
  ["Wed", 15, 19],
  ["Thu", 26, 20],
  ["Fri", 21, 16],
  ["Sat", 24, 18],
  ["Sun", 16, 14],
] as const;

export default function WeeklyChart() {
  const maximum = 30;
  const base = 178;
  const top = 14;
  const height = base - top;
  const slot = 420 / week.length;
  const barWidth = 15;

  return (
    <AdminCard>
      <div className="card-head">
        <h2>This Week</h2>
        <span className="spacer" />
        <span className="badge badge-grey">Last 7 days</span>
        <p>Donations received vs. requests fulfilled.</p>
      </div>
      <div className="chart-total">
        <div><b>142</b><span>Donations</span></div>
        <div><b>118</b><span>Requests fulfilled</span></div>
      </div>
      <div className="chart-legend">
        <span><i style={{ background: "#d92323" }} />Donations</span>
        <span><i style={{ background: "#3b82f6" }} />Requests</span>
      </div>
      <div className="chart-wrap">
        <svg viewBox="0 0 420 210" width="100%" role="img" aria-label="Bar chart: donations and requests for each day this week">
          {[0, 10, 20, 30].map((value) => {
            const y = base - (value / maximum) * height;
            return <line key={value} x1="0" x2="420" y1={y} y2={y} stroke="var(--line)" strokeWidth="1" />;
          })}
          {week.map(([day, donations, requests], index) => {
            const center = slot * index + slot / 2;
            const donationHeight = (donations / maximum) * height;
            const requestHeight = (requests / maximum) * height;
            return (
              <g key={day}>
                <rect x={center - barWidth - 2} y={base - donationHeight} width={barWidth} height={donationHeight} rx="4" fill="#d92323">
                  <title>{day}: {donations} donations</title>
                </rect>
                <rect x={center + 2} y={base - requestHeight} width={barWidth} height={requestHeight} rx="4" fill="#3b82f6">
                  <title>{day}: {requests} requests</title>
                </rect>
                <text x={center} y={base + 20} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--muted)">{day}</text>
              </g>
            );
          })}
        </svg>
      </div>
    </AdminCard>
  );
}

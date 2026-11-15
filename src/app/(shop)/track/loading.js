import Skeleton from "@/components/ui/Skeleton/Skeleton";

export default function TrackLoading() {
  return (
    <div style={{ maxWidth: "800px", margin: "32px auto", padding: "0 20px 80px", display: "flex", flexDirection: "column", gap: "28px" }} aria-label="Loading logistics tracker...">
      <div style={{ display: "flex", flexDirection: "column", gap: "10px", textAlign: "center", alignItems: "center" }}>
        <Skeleton width="160px" height="12px" variant="pill" />
        <Skeleton width="280px" height="32px" />
        <Skeleton width="420px" height="14px" />
      </div>

      {/* Shipment Tracker Card Shimmer */}
      <div style={{ padding: "28px", border: "1px solid #f0f0f0", borderRadius: "12px", display: "flex", flexDirection: "column", gap: "20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Skeleton width="180px" height="20px" />
          <Skeleton width="110px" height="24px" variant="pill" />
        </div>
        <Skeleton width="100%" height="10px" variant="pill" />
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "12px" }}>
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} style={{ display: "flex", gap: "16px", alignItems: "center" }}>
              <Skeleton width="20px" height="20px" variant="circle" />
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "6px" }}>
                <Skeleton width="60%" height="14px" />
                <Skeleton width="30%" height="11px" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

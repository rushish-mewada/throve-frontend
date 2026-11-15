import Skeleton from "@/components/ui/Skeleton/Skeleton";

export default function AccountLoading() {
  return (
    <div style={{ maxWidth: "1280px", margin: "32px auto", padding: "0 20px 80px", display: "flex", flexDirection: "column", gap: "28px" }} aria-label="Loading account dashboard...">
      {/* Profile Header Shimmer */}
      <div style={{ padding: "28px", border: "1px solid #f0f0f0", borderRadius: "12px", display: "flex", alignItems: "center", gap: "20px" }}>
        <Skeleton width="64px" height="64px" variant="circle" />
        <div style={{ display: "flex", flexDirection: "column", gap: "8px", flex: 1 }}>
          <Skeleton width="180px" height="22px" />
          <Skeleton width="140px" height="13px" />
        </div>
        <Skeleton width="120px" height="32px" variant="pill" />
      </div>

      {/* Tabs Row Shimmer */}
      <div style={{ display: "flex", gap: "12px", borderBottom: "1px solid #f0f0f0", paddingBottom: "12px" }}>
        <Skeleton width="90px" height="34px" variant="pill" />
        <Skeleton width="110px" height="34px" variant="pill" />
        <Skeleton width="120px" height="34px" variant="pill" />
        <Skeleton width="80px" height="34px" variant="pill" />
      </div>

      {/* Orders List Shimmer */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {Array.from({ length: 2 }).map((_, idx) => (
          <div key={idx} style={{ padding: "20px", border: "1px solid #f0f0f0", borderRadius: "10px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Skeleton width="140px" height="16px" />
              <Skeleton width="90px" height="20px" variant="pill" />
            </div>
            <Skeleton width="100%" height="60px" style={{ borderRadius: "6px" }} />
          </div>
        ))}
      </div>
    </div>
  );
}

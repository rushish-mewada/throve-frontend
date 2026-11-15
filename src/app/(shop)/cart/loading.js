import Skeleton from "@/components/ui/Skeleton/Skeleton";

export default function CartLoading() {
  return (
    <div style={{ maxWidth: "800px", margin: "40px auto", padding: "0 20px", display: "flex", flexDirection: "column", gap: "24px" }} aria-label="Loading shopping bag...">
      <Skeleton width="180px" height="30px" />
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {Array.from({ length: 3 }).map((_, idx) => (
          <div key={idx} style={{ display: "flex", gap: "16px", padding: "16px", border: "1px solid #f0f0f0", borderRadius: "8px" }}>
            <Skeleton width="80px" height="106px" style={{ borderRadius: "6px" }} />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>
              <Skeleton width="70%" height="16px" />
              <Skeleton width="40%" height="13px" />
              <Skeleton width="30%" height="16px" style={{ marginTop: "auto" }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

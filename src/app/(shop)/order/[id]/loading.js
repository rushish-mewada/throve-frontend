import Skeleton from "@/components/ui/Skeleton/Skeleton";

export default function OrderConfirmationLoading() {
  return (
    <div style={{ maxWidth: "860px", margin: "40px auto", padding: "0 20px 80px", display: "flex", flexDirection: "column", gap: "24px", alignItems: "center" }} aria-label="Loading order details...">
      <Skeleton width="60px" height="60px" variant="circle" />
      <Skeleton width="220px" height="28px" />
      <Skeleton width="340px" height="14px" />

      <div style={{ width: "100%", padding: "28px", border: "1px solid #f0f0f0", borderRadius: "12px", display: "flex", flexDirection: "column", gap: "18px" }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <Skeleton width="160px" height="18px" />
          <Skeleton width="100px" height="18px" />
        </div>
        <Skeleton width="100%" height="80px" style={{ borderRadius: "8px" }} />
        <Skeleton width="100%" height="80px" style={{ borderRadius: "8px" }} />
      </div>
    </div>
  );
}

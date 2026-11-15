import Skeleton from "@/components/ui/Skeleton/Skeleton";

export default function LoginLoading() {
  return (
    <div style={{ minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px" }} aria-label="Loading sign-in...">
      <div style={{ width: "100%", maxWidth: "440px", padding: "36px", border: "1px solid #f0f0f0", borderRadius: "12px", display: "flex", flexDirection: "column", gap: "20px" }}>
        <Skeleton width="180px" height="26px" style={{ margin: "0 auto" }} />
        <Skeleton width="240px" height="13px" style={{ margin: "0 auto" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "12px" }}>
          <Skeleton width="100%" height="46px" style={{ borderRadius: "6px" }} />
          <Skeleton width="100%" height="48px" style={{ borderRadius: "6px" }} />
        </div>
      </div>
    </div>
  );
}

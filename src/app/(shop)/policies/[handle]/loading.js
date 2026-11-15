import Skeleton from "@/components/ui/Skeleton/Skeleton";

export default function PolicyLoading() {
  return (
    <div style={{ maxWidth: "800px", margin: "40px auto", padding: "0 20px 80px", display: "flex", flexDirection: "column", gap: "20px" }} aria-label="Loading policy...">
      <Skeleton width="220px" height="32px" />
      <Skeleton width="140px" height="13px" variant="pill" />
      <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "16px" }}>
        <Skeleton width="100%" height="14px" />
        <Skeleton width="98%" height="14px" />
        <Skeleton width="94%" height="14px" />
        <Skeleton width="82%" height="14px" />
      </div>
    </div>
  );
}

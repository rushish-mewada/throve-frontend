import Skeleton from "@/components/ui/Skeleton/Skeleton";

export default function AboutLoading() {
  return (
    <div style={{ maxWidth: "860px", margin: "40px auto", padding: "0 20px 80px", display: "flex", flexDirection: "column", gap: "28px" }} aria-label="Loading atelier story...">
      <Skeleton width="100%" height="320px" style={{ borderRadius: "12px" }} />
      <Skeleton width="260px" height="32px" />
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <Skeleton width="100%" height="14px" />
        <Skeleton width="96%" height="14px" />
        <Skeleton width="88%" height="14px" />
      </div>
    </div>
  );
}

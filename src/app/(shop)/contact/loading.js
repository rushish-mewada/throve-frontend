import Skeleton from "@/components/ui/Skeleton/Skeleton";

export default function ContactLoading() {
  return (
    <div style={{ maxWidth: "700px", margin: "40px auto", padding: "0 20px 80px", display: "flex", flexDirection: "column", gap: "20px" }} aria-label="Loading contact form...">
      <Skeleton width="180px" height="32px" />
      <Skeleton width="300px" height="14px" />
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "16px" }}>
        <Skeleton width="100%" height="46px" style={{ borderRadius: "6px" }} />
        <Skeleton width="100%" height="46px" style={{ borderRadius: "6px" }} />
        <Skeleton width="100%" height="110px" style={{ borderRadius: "6px" }} />
        <Skeleton width="140px" height="46px" style={{ borderRadius: "6px" }} />
      </div>
    </div>
  );
}

import Skeleton from "@/components/ui/Skeleton/Skeleton";

export default function FAQLoading() {
  return (
    <div style={{ maxWidth: "800px", margin: "40px auto", padding: "0 20px 80px", display: "flex", flexDirection: "column", gap: "24px" }} aria-label="Loading FAQs...">
      <Skeleton width="180px" height="32px" />
      <Skeleton width="340px" height="14px" />
      <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "16px" }}>
        {Array.from({ length: 5 }).map((_, idx) => (
          <Skeleton key={idx} width="100%" height="56px" style={{ borderRadius: "8px" }} />
        ))}
      </div>
    </div>
  );
}

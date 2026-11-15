import Skeleton from "@/components/ui/Skeleton/Skeleton";

export default function CheckoutLoading() {
  return (
    <div style={{ maxWidth: "1280px", margin: "32px auto", padding: "0 20px 80px", display: "grid", gridTemplateColumns: "1fr", gap: "36px" }} aria-label="Preparing checkout session...">
      <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        {/* Contact & Shipping Shimmers */}
        <div style={{ padding: "24px", border: "1px solid #f0f0f0", borderRadius: "10px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <Skeleton width="180px" height="20px" />
          <Skeleton width="100%" height="44px" style={{ borderRadius: "6px" }} />
          <Skeleton width="100%" height="44px" style={{ borderRadius: "6px" }} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <Skeleton width="100%" height="44px" style={{ borderRadius: "6px" }} />
            <Skeleton width="100%" height="44px" style={{ borderRadius: "6px" }} />
          </div>
        </div>

        {/* Payment Methods Shimmer */}
        <div style={{ padding: "24px", border: "1px solid #f0f0f0", borderRadius: "10px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <Skeleton width="160px" height="20px" />
          <Skeleton width="100%" height="52px" style={{ borderRadius: "6px" }} />
          <Skeleton width="100%" height="52px" style={{ borderRadius: "6px" }} />
        </div>
      </div>
    </div>
  );
}

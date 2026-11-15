import "server-only";
import { fetchStorefront } from "./client.js";

/**
 * Fetch verified reviews for a product by its handle from live backend.
 * Returns empty array when database has 0 reviews.
 *
 * @param {string} handle
 * @returns {Promise<Array<Object>>}
 */
export async function getReviewsForProduct(handle) {
  if (!handle) return [];
  const normalized = String(handle).toLowerCase().trim();
  try {
    const res = await fetchStorefront(`/v1/products/${encodeURIComponent(normalized)}/reviews`, {
      next: { tags: [`product:${normalized}:reviews`] },
      cache: "no-store",
    });
    const reviews = Array.isArray(res?.data?.reviews) ? res.data.reviews : [];
    return reviews.map((r) => ({
      id: r.id,
      name: r.authorName || "Customer",
      verified: Boolean(r.verifiedPurchase),
      stars: r.rating || 5,
      date: r.createdAt ? new Date(r.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "",
      title: r.title || "",
      comment: r.body || "",
      adminResponse: r.adminResponse || null,
      fitFeedback: "True to Size",
      tags: r.isPinned ? ["Featured"] : [],
      likes: 0,
    }));
  } catch {
    return [];
  }
}

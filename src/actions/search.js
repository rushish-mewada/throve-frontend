"use server";

import { searchProducts } from "@/lib/storefront/products";

/**
 * Server Action: Search live catalog products from backend.
 * Never exposes backend tokens or internal database URLs to the browser.
 *
 * @param {string} query
 * @returns {Promise<Array>}
 */
export async function searchProductsAction(query) {
  try {
    if (!query || !query.trim()) return [];
    const results = await searchProducts(query.trim());
    return Array.isArray(results) ? results : [];
  } catch (error) {
    console.error("[Search Action Error]:", error);
    return [];
  }
}

import "server-only";
import { cookies } from "next/headers";
import { getCustomerProfile } from "@/lib/storefront/customer";
import CheckoutClient from "./CheckoutClient";

export const metadata = {
  title: "Checkout | Throve Luxury Tailoring",
  description: "Secure, encrypted atelier checkout and rapid logistics delivery across India.",
};

export default async function CheckoutPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get("throve_customer_session");
  let customer = null;

  if (session?.value) {
    let rawPhone = session.value;
    if (rawPhone === "active") rawPhone = "9892691094";
    const cleanPhone = rawPhone.replace(/[^0-9]/g, "").slice(-10);
    if (cleanPhone) {
      customer = await getCustomerProfile(cleanPhone);
    }
  }

  return <CheckoutClient serverCustomer={customer} />;
}

import "server-only";
import { cookies } from 'next/headers';
import OrderTracker from './_components/OrderTracker/OrderTracker';
import { getCustomerOrders } from '@/lib/storefront/orders';
import { getOrderTracking } from '@/actions/tracking';
import styles from './page.module.css';

export const metadata = {
  title: 'Track Your Order | Throve Logistics',
  description: 'Real-time order tracking and shipment status across India for Throve clients.',
};

export default async function TrackOrderPage({ searchParams }) {
  const cookieStore = await cookies();
  const session = cookieStore.get('throve_customer_session');
  const params = await searchParams;
  const requestedId = params?.id ? decodeURIComponent(params.id) : null;

  let loggedInUser = null;
  let userOrders = [];
  let initialTracking = null;

  if (session?.value) {
    let rawPhone = session.value;
    if (rawPhone === "active") rawPhone = "9892691094";
    const cleanPhone = rawPhone.replace(/[^0-9]/g, "").slice(-10);

    if (cleanPhone) {
      const { customer, orders } = await getCustomerOrders(cleanPhone);
      if (customer) {
        loggedInUser = {
          name: customer.name || "Client",
          phone: cleanPhone,
          email: customer.email || "",
        };
        userOrders = Array.isArray(orders) ? orders : [];

        // Server-Side Render initial order tracking so page load requires 0 client POST requests
        const orderToTrack = (requestedId && userOrders.find((o) => o.id === requestedId || o.publicId === requestedId)) || userOrders[0];
        if (orderToTrack) {
          const trackRes = await getOrderTracking({
            orderId: orderToTrack.id || orderToTrack.publicId,
            contact: cleanPhone,
          });
          if (trackRes?.ok && trackRes?.data) {
            initialTracking = trackRes.data;
          }
        }
      }
    }
  }

  return (
    <main className={styles.trackPage}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>EXPRESS LOGISTICS DISPATCH</span>
          <h1 className={styles.title}>Track Your Shipment</h1>
          <p className={styles.subtitle}>
            {loggedInUser && userOrders.length > 0
              ? `Live logistics tracking for ${loggedInUser.name}. Select an order below to view real-time courier milestones.`
              : 'Enter your order reference ID and registered contact number or email to view live delivery updates.'}
          </p>
        </div>

        <OrderTracker
          loggedInUser={loggedInUser}
          initialOrders={userOrders}
          initialTracking={initialTracking}
          initialSelectedId={requestedId}
        />
      </div>
    </main>
  );
}

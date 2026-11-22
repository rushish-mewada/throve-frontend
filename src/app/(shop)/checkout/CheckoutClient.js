"use client";

import { useEffect, useState, useTransition, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import styles from './page.module.css';
import { processCheckoutAction, initiateCashfreeCheckoutAction, validateCouponAction } from '@/actions/checkout';
import { getCustomerLoyaltyAction } from '@/actions/customer';
import { launchCashfreeCheckout } from '@/lib/cashfree';
import CustomInput from '@/components/ui/CustomInput/CustomInput';
import CustomSelect from '@/components/ui/CustomSelect/CustomSelect';
import Skeleton from '@/components/ui/Skeleton/Skeleton';
import CheckoutLoading from './loading';
import { UpiIcon, GPayIcon, PhonePeIcon, RuPayIcon, MastercardIcon, VisaIcon, CashfreeIcon, CodIcon } from '@/components/ui/PaymentIcons';

const INDIAN_STATES = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
  "Chandigarh", "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa",
  "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka",
  "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
  "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
];

const PIN_PREFIX_STATE_MAP = {
  '11': { state: 'Delhi', city: 'New Delhi' },
  '12': { state: 'Haryana', city: 'Gurugram' },
  '13': { state: 'Haryana', city: 'Faridabad' },
  '14': { state: 'Punjab', city: 'Ludhiana' },
  '15': { state: 'Punjab', city: 'Amritsar' },
  '16': { state: 'Chandigarh', city: 'Chandigarh' },
  '17': { state: 'Himachal Pradesh', city: 'Shimla' },
  '18': { state: 'Jammu and Kashmir', city: 'Srinagar' },
  '19': { state: 'Jammu and Kashmir', city: 'Jammu' },
  '20': { state: 'Uttar Pradesh', city: 'Noida' },
  '21': { state: 'Uttar Pradesh', city: 'Prayagraj' },
  '22': { state: 'Uttar Pradesh', city: 'Lucknow' },
  '24': { state: 'Uttarakhand', city: 'Dehradun' },
  '25': { state: 'Uttar Pradesh', city: 'Meerut' },
  '28': { state: 'Uttar Pradesh', city: 'Agra' },
  '30': { state: 'Rajasthan', city: 'Jaipur' },
  '31': { state: 'Rajasthan', city: 'Udaipur' },
  '34': { state: 'Rajasthan', city: 'Jodhpur' },
  '36': { state: 'Gujarat', city: 'Rajkot' },
  '38': { state: 'Gujarat', city: 'Ahmedabad' },
  '39': { state: 'Gujarat', city: 'Surat' },
  '40': { state: 'Maharashtra', city: 'Mumbai' },
  '41': { state: 'Maharashtra', city: 'Pune' },
  '42': { state: 'Maharashtra', city: 'Nashik' },
  '44': { state: 'Maharashtra', city: 'Nagpur' },
  '45': { state: 'Madhya Pradesh', city: 'Indore' },
  '46': { state: 'Madhya Pradesh', city: 'Bhopal' },
  '49': { state: 'Chhattisgarh', city: 'Raipur' },
  '50': { state: 'Telangana', city: 'Hyderabad' },
  '51': { state: 'Andhra Pradesh', city: 'Tirupati' },
  '52': { state: 'Andhra Pradesh', city: 'Vijayawada' },
  '53': { state: 'Andhra Pradesh', city: 'Visakhapatnam' },
  '56': { state: 'Karnataka', city: 'Bengaluru' },
  '57': { state: 'Karnataka', city: 'Mangaluru' },
  '58': { state: 'Karnataka', city: 'Hubli' },
  '60': { state: 'Tamil Nadu', city: 'Chennai' },
  '64': { state: 'Tamil Nadu', city: 'Coimbatore' },
  '67': { state: 'Kerala', city: 'Kozhikode' },
  '68': { state: 'Kerala', city: 'Kochi' },
  '69': { state: 'Kerala', city: 'Thiruvananthapuram' },
  '70': { state: 'West Bengal', city: 'Kolkata' },
  '75': { state: 'Odisha', city: 'Bhubaneswar' },
  '78': { state: 'Assam', city: 'Guwahati' },
  '80': { state: 'Bihar', city: 'Patna' },
  '83': { state: 'Jharkhand', city: 'Ranchi' },
};

const PAYMENT_OPTIONS = [
  {
    id: 'cashfree',
    title: 'UPI / Cards / NetBanking',
    subtitle: 'Instant payment via Google Pay, PhonePe, Paytm, all Cards & UPI.',
  },
  {
    id: 'cod',
    title: 'Cash on Delivery (COD)',
    subtitle: 'Pay at your doorstep via cash or courier UPI QR upon parcel arrival.',
  },
];

export default function CheckoutClient({ serverCustomer = null }) {
  const router = useRouter();
  const { cartItems, cartSubtotal, clearCart, user, updateUser, isMounted } = useStore();
  
  // Sync server customer into client user context
  useEffect(() => {
    if (serverCustomer && (!user || user.points !== serverCustomer.points)) {
      updateUser({
        name: serverCustomer.name || user?.name || "Client",
        phone: serverCustomer.phone || user?.phone || "",
        email: serverCustomer.email || user?.email || "",
        tier: serverCustomer.tier || user?.tier || "THROVE MEMBER",
        points: Number(serverCustomer.points) || 0,
        pointsFormatted: serverCustomer.pointsFormatted || `${Number(serverCustomer.points) || 0} Pts`,
      });
    }
  }, [serverCustomer, user, updateUser]);

  // Mobile Order Summary Dropdown State (Shopflo Mobile Standard)
  const [isSummaryExpanded, setIsSummaryExpanded] = useState(false);

  // Multi-Address State (Up to 5 addresses with individual Name, Email & Phone)
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [isManagingAddresses, setIsManagingAddresses] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  // Address Form State (used for adding new, editing existing, or guest initial address)
  const [addressFormData, setAddressFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address1: '',
    address2: '',
    city: '',
    state: 'Maharashtra',
    pincode: '',
    type: 'Home',
  });

  // Dynamic loyalty points lookup when 10-digit mobile number is entered
  useEffect(() => {
    const cleanPhone = (addressFormData.phone || "").replace(/[^0-9]/g, "").slice(-10);
    if (cleanPhone.length === 10 && (!user || (user.phone && user.phone.replace(/[^0-9]/g, "").slice(-10) !== cleanPhone))) {
      getCustomerLoyaltyAction(cleanPhone).then((res) => {
        if (res?.ok && typeof res.points === "number") {
          updateUser({
            phone: `+91 ${cleanPhone}`,
            name: res.name || user?.name || "",
            email: res.email || user?.email || "",
            points: res.points,
            pointsFormatted: res.pointsFormatted,
            tier: res.tier,
          });
        }
      });
    }
  }, [addressFormData.phone, user, updateUser]);
  
  // Payment & Coupon State
  const [paymentMethod, setPaymentMethod] = useState('cashfree');
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');
  const [redeemLoyalty, setRedeemLoyalty] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [errorMessage, setErrorMessage] = useState('');

  // Hydrate saved addresses from localStorage or user context
  useEffect(() => {
    if (!isMounted) return;

    let list = [];

    // 1. Try loading from throve_user_addresses (multi-address storage)
    try {
      const stored = localStorage.getItem('throve_user_addresses');
      if (stored && typeof stored === 'string' && (stored.startsWith('[') || stored.startsWith('{'))) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          list = parsed.slice(0, 5).map((addr, idx) => ({
            id: addr.id || `addr_${idx + 1}_${Date.now()}`,
            name: addr.name || `${addr.firstName || ''} ${addr.lastName || ''}`.trim() || 'Valued Customer',
            phone: (addr.phone || '').replace(/[^0-9]/g, '').slice(-10),
            email: addr.email || '',
            address1: addr.address1 || addr.address || '',
            address2: addr.address2 || '',
            city: addr.city || '',
            state: addr.state || 'Maharashtra',
            pincode: (addr.pincode || addr.pin || '').replace(/\D/g, '').slice(0, 6),
            type: addr.type || (idx === 0 ? 'Home' : 'Office'),
          }));
        }
      }
    } catch {}

    // 2. Fallback: Check single throve_shipping_address
    if (list.length === 0) {
      try {
        const saved = localStorage.getItem('throve_shipping_address');
        if (saved && typeof saved === 'string' && saved.startsWith('{')) {
          const parsed = JSON.parse(saved);
          const parsedPhone = (parsed.phone || '').replace(/[^0-9]/g, '').slice(-10);
          if (parsed.address1 && parsed.city && parsed.pincode && parsedPhone) {
            const parsedName = parsed.name || `${parsed.firstName || ''} ${parsed.lastName || ''}`.trim() || 'Valued Customer';
            list = [{
              id: `addr_init_${Date.now()}`,
              name: parsedName,
              phone: parsedPhone,
              email: parsed.email || '',
              address1: parsed.address1 || '',
              address2: parsed.address2 || '',
              city: parsed.city || '',
              state: parsed.state || 'Maharashtra',
              pincode: (parsed.pincode || '').replace(/\D/g, '').slice(0, 6),
              type: parsed.type || 'Home',
            }];
          }
        }
      } catch {}
    }

    // 3. Fallback: Pre-populate guest inputs from logged in user if available
    if (user && user.phone) {
      const cleanPhone = user.phone.replace(/[^0-9]/g, '').slice(-10);
      const cleanEmail = user.email && user.email !== 'throve.in@gmail.com' ? user.email : '';
      const cleanName = user.name && user.name !== 'Client' && user.name !== 'Valued Client' ? user.name : '';
      setAddressFormData((prev) => ({
        ...prev,
        name: cleanName || prev.name,
        phone: cleanPhone || prev.phone,
        email: cleanEmail || prev.email,
      }));
    }

    if (list.length > 0) {
      setSavedAddresses(list);
      setSelectedAddressId(list[0].id);
      setIsManagingAddresses(false);
      try {
        localStorage.setItem('throve_user_addresses', JSON.stringify(list));
      } catch {}
    }
  }, [isMounted, user]);

  // Active address being used for checkout
  const activeSelectedAddress = savedAddresses.find((a) => a.id === selectedAddressId) || savedAddresses[0] || null;

  // Smart Indian PIN code auto-population
  const handlePincodeChange = useCallback(async (rawPin) => {
    const cleanPin = rawPin.replace(/\D/g, '').slice(0, 6);
    setAddressFormData((prev) => ({ ...prev, pincode: cleanPin }));

    if (cleanPin.length === 6) {
      // 1. Instant heuristic fallback by prefix
      const prefix2 = cleanPin.substring(0, 2);
      if (PIN_PREFIX_STATE_MAP[prefix2]) {
        const mapped = PIN_PREFIX_STATE_MAP[prefix2];
        setAddressFormData((prev) => ({
          ...prev,
          city: prev.city || mapped.city,
          state: mapped.state || prev.state,
        }));
      }

      // 2. Exact PIN postal verification
      try {
        const res = await fetch(`https://api.postalpincode.in/pincode/${cleanPin}`);
        if (res.ok) {
          const data = await res.json();
          if (data && data[0]?.Status === 'Success' && data[0]?.PostOffice?.length > 0) {
            const po = data[0].PostOffice[0];
            setAddressFormData((prev) => ({
              ...prev,
              city: po.District || prev.city,
              state: po.State && INDIAN_STATES.includes(po.State) ? po.State : prev.state,
            }));
          }
        }
      } catch {
        // Fallback already assigned
      }
    }
  }, []);

  // Handle address selection from saved list
  const handleSelectAddress = (id) => {
    setSelectedAddressId(id);
    setIsManagingAddresses(false);
    setIsAddingNew(false);
    setEditingAddressId(null);

    const chosen = savedAddresses.find((a) => a.id === id);
    if (chosen) {
      try {
        const parts = (chosen.name || '').trim().split(/\s+/);
        localStorage.setItem('throve_shipping_address', JSON.stringify({
          firstName: parts[0] || '',
          lastName: parts.slice(1).join(' ') || '',
          name: chosen.name,
          phone: chosen.phone,
          email: chosen.email,
          address1: chosen.address1,
          address2: chosen.address2,
          city: chosen.city,
          state: chosen.state,
          pincode: chosen.pincode,
          type: chosen.type,
        }));
      } catch {}
    }
  };

  // Start adding a new address (capped at 5)
  const handleStartAddNewAddress = () => {
    if (savedAddresses.length >= 5) {
      setErrorMessage('You can add up to 5 delivery addresses.');
      return;
    }
    setEditingAddressId(null);
    setIsAddingNew(true);
    setAddressFormData({
      name: '',
      phone: '',
      email: '',
      address1: '',
      address2: '',
      city: '',
      state: 'Maharashtra',
      pincode: '',
      type: 'Home',
    });
  };

  // Start editing an existing address
  const handleStartEditAddress = (addr) => {
    setEditingAddressId(addr.id);
    setIsAddingNew(false);
    setAddressFormData({
      name: addr.name || '',
      phone: addr.phone || '',
      email: addr.email || '',
      address1: addr.address1 || '',
      address2: addr.address2 || '',
      city: addr.city || '',
      state: addr.state || 'Maharashtra',
      pincode: addr.pincode || '',
      type: addr.type || 'Home',
    });
  };

  // Delete an address (only if more than 1 address exists)
  const handleDeleteAddress = (id) => {
    if (savedAddresses.length <= 1) return;
    const nextList = savedAddresses.filter((a) => a.id !== id);
    setSavedAddresses(nextList);
    if (selectedAddressId === id) {
      setSelectedAddressId(nextList[0].id);
    }
    try {
      localStorage.setItem('throve_user_addresses', JSON.stringify(nextList));
    } catch {}
  };

  // Save address from form (adds new or updates existing)
  const handleSaveAddressForm = (e) => {
    e?.preventDefault?.();
    setErrorMessage('');

    const cleanPhone = (addressFormData.phone || '').replace(/[^0-9]/g, '').slice(-10);
    if (!cleanPhone || cleanPhone.length !== 10) {
      setErrorMessage('Please enter a valid 10-digit mobile number for order delivery updates.');
      return;
    }
    if (addressFormData.email.trim() && (!addressFormData.email.includes('@') || !addressFormData.email.includes('.'))) {
      setErrorMessage('Please enter a valid email address for order confirmation & tax invoice.');
      return;
    }
    if (!addressFormData.name.trim()) {
      setErrorMessage('Please enter recipient full name.');
      return;
    }
    if (!addressFormData.address1.trim()) {
      setErrorMessage('Please enter street address (Flat / House No., Building Name, Street).');
      return;
    }
    if (!addressFormData.city.trim()) {
      setErrorMessage('Please enter delivery city.');
      return;
    }
    if (!addressFormData.pincode.trim() || addressFormData.pincode.trim().length !== 6) {
      setErrorMessage('Please enter a valid 6-digit Indian PIN code.');
      return;
    }

    const newOrUpdated = {
      id: editingAddressId || `addr_${Date.now()}`,
      name: addressFormData.name.trim(),
      phone: cleanPhone,
      email: addressFormData.email.trim(),
      address1: addressFormData.address1.trim(),
      address2: addressFormData.address2.trim(),
      city: addressFormData.city.trim(),
      state: addressFormData.state || 'Maharashtra',
      pincode: addressFormData.pincode.trim(),
      type: addressFormData.type || 'Home',
    };

    let nextList = [];
    if (editingAddressId) {
      nextList = savedAddresses.map((a) => (a.id === editingAddressId ? newOrUpdated : a));
    } else {
      if (savedAddresses.length >= 5) {
        setErrorMessage('You can add up to 5 delivery addresses.');
        return;
      }
      nextList = [...savedAddresses, newOrUpdated];
    }

    setSavedAddresses(nextList);
    setSelectedAddressId(newOrUpdated.id);
    setIsManagingAddresses(false);
    setIsAddingNew(false);
    setEditingAddressId(null);

    try {
      localStorage.setItem('throve_user_addresses', JSON.stringify(nextList));
      const parts = newOrUpdated.name.split(/\s+/);
      localStorage.setItem('throve_shipping_address', JSON.stringify({
        firstName: parts[0] || '',
        lastName: parts.slice(1).join(' ') || '',
        name: newOrUpdated.name,
        phone: newOrUpdated.phone,
        email: newOrUpdated.email,
        address1: newOrUpdated.address1,
        address2: newOrUpdated.address2,
        city: newOrUpdated.city,
        state: newOrUpdated.state,
        pincode: newOrUpdated.pincode,
        type: newOrUpdated.type,
      }));
    } catch {}
  };

  // Handle Coupon Application via live database discounts
  const handleApplyCoupon = async (e) => {
    e?.preventDefault?.();
    setCouponError('');
    const code = couponInput.trim().toUpperCase();
    if (!code) return;

    try {
      const res = await validateCouponAction(code, cartSubtotal);
      if (res.valid) {
        setAppliedCoupon({
          code: res.code,
          discount: res.discountRupees || 0,
          label: res.label || `${res.code} Applied`,
          freeShipping: Boolean(res.freeShipping),
        });
        setCouponInput('');
      } else {
        setCouponError(res.error || 'Invalid promotional code.');
      }
    } catch {
      setCouponError('Could not validate promotional code. Please try again.');
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponError('');
  };

  // Redirect if cart is empty after hydration
  useEffect(() => {
    if (isMounted && (!cartItems || cartItems.length === 0)) {
      const timer = setTimeout(() => {
        router.replace('/');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [isMounted, cartItems, router]);

  // Loyalty Points calculation: 1 Pt = ₹1 instant discount (fetched directly from backend database & CRM ledger)
  const availablePoints = (typeof serverCustomer?.points === "number" ? serverCustomer.points : null) ?? (typeof user?.points === "number" ? user.points : 0);
  const maxPointsDiscount = availablePoints;
  const pointsToRedeem = Math.min(maxPointsDiscount, cartSubtotal);
  const pointsDiscount = redeemLoyalty ? pointsToRedeem : 0;
  const pointsRedeemed = pointsDiscount; // 1 Pt = ₹1

  // Calculate pricing breakdown
  const couponDiscount = appliedCoupon?.discount || 0;
  const discountAmount = couponDiscount + pointsDiscount;
  const finalTotal = Math.max(0, cartSubtotal - discountAmount);
  const itemCount = cartItems?.reduce((acc, item) => acc + (item.qty || 1), 0) || 0;

  // Checkout submission handler
  const handlePayNow = () => {
    setErrorMessage('');

    // Determine the active delivery address to use
    let activeAddr = activeSelectedAddress;

    // If no saved address exists yet, use the current form inputs
    if (!activeAddr) {
      const cleanPhone = (addressFormData.phone || '').replace(/[^0-9]/g, '').slice(-10);
      if (!cleanPhone || cleanPhone.length !== 10) {
        setErrorMessage('Please enter a valid 10-digit mobile number for order delivery updates.');
        return;
      }
      if (addressFormData.email.trim() && (!addressFormData.email.includes('@') || !addressFormData.email.includes('.'))) {
        setErrorMessage('Please enter a valid email address for order confirmation & tax invoice.');
        return;
      }
      if (!addressFormData.name.trim()) {
        setErrorMessage('Please enter recipient full name for shipping.');
        return;
      }
      if (!addressFormData.address1.trim()) {
        setErrorMessage('Please enter your street address (Flat / House No., Building Name, Street).');
        return;
      }
      if (!addressFormData.city.trim()) {
        setErrorMessage('Please enter delivery city.');
        return;
      }
      if (!addressFormData.pincode.trim() || addressFormData.pincode.trim().length !== 6) {
        setErrorMessage('Please enter a valid 6-digit Indian PIN code.');
        return;
      }

      activeAddr = {
        id: `addr_${Date.now()}`,
        name: addressFormData.name.trim(),
        phone: cleanPhone,
        email: addressFormData.email.trim(),
        address1: addressFormData.address1.trim(),
        address2: addressFormData.address2.trim(),
        city: addressFormData.city.trim(),
        state: addressFormData.state || 'Maharashtra',
        pincode: addressFormData.pincode.trim(),
        type: addressFormData.type || 'Home',
      };

      // Save as the initial address (1 of 5)
      setSavedAddresses([activeAddr]);
      setSelectedAddressId(activeAddr.id);
      try {
        localStorage.setItem('throve_user_addresses', JSON.stringify([activeAddr]));
      } catch {}
    }

    const cleanPhone = activeAddr.phone.replace(/[^0-9]/g, '').slice(-10);
    const emailToUse = activeAddr.email.trim() || `${cleanPhone}@customer.throve.in`;
    const nameParts = activeAddr.name.trim().split(/\s+/);
    const fName = nameParts[0] || 'Valued';
    const lName = nameParts.slice(1).join(' ') || 'Customer';
    const fullStreet = [activeAddr.address1.trim(), activeAddr.address2.trim()].filter(Boolean).join(', ');

    // Persist active address for future visits
    try {
      localStorage.setItem('throve_shipping_address', JSON.stringify({
        firstName: fName,
        lastName: lName,
        name: activeAddr.name,
        phone: cleanPhone,
        email: emailToUse,
        address1: activeAddr.address1,
        address2: activeAddr.address2,
        city: activeAddr.city,
        state: activeAddr.state,
        pincode: activeAddr.pincode,
        type: activeAddr.type,
      }));
    } catch {}

    startTransition(async () => {
      try {
        const orderItems = cartItems.map((item) => ({
          variantId: item.productId || item.handle || "var_01",
          title: item.title,
          quantity: item.qty || 1,
          pricePaise: Math.round((item.priceNum || 2900) * 100),
        }));

        // 1. ONLINE PAYMENT: Cashfree Dropin Checkout
        if (paymentMethod === 'cashfree') {
          const res = await initiateCashfreeCheckoutAction({
            items: orderItems,
            phone: cleanPhone,
            email: emailToUse,
            firstName: fName,
            lastName: lName,
            couponCode: appliedCoupon?.code || '',
            shippingAddress: {
              firstName: fName,
              lastName: lName,
              email: emailToUse,
              phone: cleanPhone,
              address1: activeAddr.address1.trim(),
              address2: activeAddr.address2.trim(),
              city: activeAddr.city.trim(),
              state: activeAddr.state,
              pincode: activeAddr.pincode.trim(),
            },
          });

          if (res.success && res.paymentSessionId) {
            const targetId = res.displayId || res.orderId;
            const snapshot = {
              id: targetId,
              publicId: res.orderId,
              date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }),
              email: emailToUse,
              total: `₹${finalTotal.toLocaleString('en-IN')}.00`,
              subtotal: `₹${cartSubtotal.toLocaleString('en-IN')}.00`,
              discount: discountAmount ? `₹${discountAmount.toLocaleString('en-IN')}.00` : null,
              shipping: 'Free',
              paymentMethod: 'Online Payment (Cashfree)',
              shippingAddress: {
                name: activeAddr.name,
                address: fullStreet,
                city: activeAddr.city.trim(),
                state: activeAddr.state,
                pin: activeAddr.pincode.trim(),
              },
              items: cartItems.map((item, idx) => ({
                id: item.id || idx + 1,
                image: item.image || '/products/asymmetric-mandarin-shirt/main.png',
                title: item.title,
                variant: [item.color, item.size].filter(Boolean).join(' / ') || 'Standard',
                price: `₹${(item.priceNum || 0).toLocaleString('en-IN')}.00`,
                qty: item.qty || 1,
              })),
            };

            try {
              sessionStorage.setItem('throve_last_order', JSON.stringify(snapshot));
            } catch {}

            await launchCashfreeCheckout({
              paymentSessionId: res.paymentSessionId,
              environment: res.environment || 'production',
            });
          } else {
            setErrorMessage(res.error || 'Failed to initialize payment gateway.');
          }
          return;
        }

        // 2. CASH ON DELIVERY (COD)
        const codRes = await processCheckoutAction({
          items: orderItems,
          email: emailToUse,
          phone: cleanPhone,
          firstName: fName,
          lastName: lName,
          address1: activeAddr.address1.trim(),
          address2: activeAddr.address2.trim(),
          city: activeAddr.city.trim(),
          state: activeAddr.state,
          pincode: activeAddr.pincode.trim(),
          paymentMethod: 'cod',
          couponCode: appliedCoupon?.code || '',
          pointsRedeemed,
          pointsDiscount,
        });

        if (codRes.success) {
          const targetId = codRes.displayId || codRes.orderId || `THR-${Date.now().toString().slice(-4)}`;
          const snapshot = {
            id: targetId,
            publicId: codRes.orderId,
            date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }),
            email: emailToUse,
            total: `₹${finalTotal.toLocaleString('en-IN')}.00`,
            subtotal: `₹${cartSubtotal.toLocaleString('en-IN')}.00`,
            discount: discountAmount ? `₹${discountAmount.toLocaleString('en-IN')}.00` : null,
            pointsDiscount: pointsDiscount ? `₹${pointsDiscount.toLocaleString('en-IN')}.00` : null,
            pointsRedeemed,
            shipping: 'Free',
            paymentMethod: 'Cash on Delivery (COD)',
            shippingAddress: {
              name: activeAddr.name,
              address: fullStreet,
              city: activeAddr.city.trim(),
              state: activeAddr.state,
              pin: activeAddr.pincode.trim(),
            },
            items: cartItems.map((item, idx) => ({
              id: item.id || idx + 1,
              image: item.image || '/products/asymmetric-mandarin-shirt/main.png',
              title: item.title,
              variant: [item.color, item.size].filter(Boolean).join(' / ') || 'Standard',
              price: `₹${(item.priceNum || 0).toLocaleString('en-IN')}.00`,
              qty: item.qty || 1,
            })),
          };

          try {
            sessionStorage.setItem('throve_last_order', JSON.stringify(snapshot));
          } catch {}

          clearCart();
          router.push(`/order/${encodeURIComponent(targetId)}`);
        } else {
          setErrorMessage(codRes.error || 'Failed to place order.');
        }
      } catch (err) {
        console.error('Checkout failed:', err);
        setErrorMessage(err.message || 'Checkout failed. Please check your network connection.');
      }
    });
  };

  // Reusable Order Summary Items & Breakdown Block
  const renderSummaryDetails = () => (
    <>
      <div className={styles.itemsList}>
        {cartItems.map((item) => (
          <div key={item.id} className={styles.itemRow}>
            {/* Container with overflow: visible prevents quantity badge from clipping */}
            <div className={styles.itemImageContainer}>
              <div className={styles.itemImageThumb}>
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.title || item.name}
                    fill
                    sizes="62px"
                    style={{ objectFit: 'cover' }}
                  />
                )}
              </div>
              <span className={styles.itemQuantityBadge}>{item.qty || 1}</span>
            </div>

            <div className={styles.itemDetails}>
              <h4 className={styles.itemTitle}>{item.title || item.name}</h4>
              <p className={styles.itemVariant}>
                {[item.color, item.size].filter(Boolean).join(' / ') || 'Standard'}
              </p>
            </div>

            <span className={styles.itemPrice}>
              ₹{(((item.priceNum || item.price || 0) * (item.qty || 1))).toLocaleString('en-IN')}.00
            </span>
          </div>
        ))}
      </div>

      {/* COUPON CARD */}
      {appliedCoupon ? (
        <div className={styles.couponAppliedTag}>
          <div>
            <strong>{appliedCoupon.code}</strong> applied ({appliedCoupon.label})
          </div>
          <button type="button" className={styles.removeCouponBtn} onClick={handleRemoveCoupon}>
            Remove
          </button>
        </div>
      ) : (
        <div>
          <div className={styles.couponCard}>
            <input
              type="text"
              placeholder="Discount code or gift card"
              className={styles.couponInput}
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value)}
            />
            <button
              type="button"
              className={styles.couponButton}
              onClick={handleApplyCoupon}
            >
              Apply
            </button>
          </div>
          {couponError && (
            <p style={{ color: '#dc2626', fontSize: '0.78rem', marginTop: '-12px', marginBottom: '16px' }}>
              {couponError}
            </p>
          )}
        </div>
      )}

      {/* LOYALTY POINTS REDEMPTION ONE-LINER TOGGLE */}
      {availablePoints > 0 && (
        <div
          className={`${styles.loyaltyToggleCard} ${redeemLoyalty ? styles.loyaltyToggleActive : ''}`}
          onClick={() => setRedeemLoyalty((prev) => !prev)}
          role="switch"
          aria-checked={redeemLoyalty}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              e.preventDefault();
              setRedeemLoyalty((prev) => !prev);
            }
          }}
        >
          <div className={styles.loyaltyToggleText}>
            <span className={styles.loyaltyToggleHeading}>
              Redeem Atelier Loyalty Points ({availablePoints.toLocaleString('en-IN')} Pts · ₹{pointsToRedeem.toLocaleString('en-IN')})
            </span>
          </div>

          <div className={`${styles.toggleSwitch} ${redeemLoyalty ? styles.toggleSwitchOn : ''}`}>
            <span className={styles.toggleSlider} />
          </div>
        </div>
      )}

      {/* COST BREAKDOWN */}
      <div className={styles.costBreakdown}>
        <div className={styles.costRow}>
          <span>Subtotal</span>
          <span className={styles.costValue}>₹{cartSubtotal.toLocaleString('en-IN')}.00</span>
        </div>

        {appliedCoupon && (
          <div className={styles.costRow}>
            <span style={{ color: '#166534' }}>Discount ({appliedCoupon.code})</span>
            <span className={styles.costValue} style={{ color: '#166534' }}>
              - ₹{couponDiscount.toLocaleString('en-IN')}.00
            </span>
          </div>
        )}

        {redeemLoyalty && pointsDiscount > 0 && (
          <div className={styles.costRow}>
            <span style={{ color: '#166534' }}>
              Atelier Points ({pointsRedeemed.toLocaleString('en-IN')} Pts)
            </span>
            <span className={styles.costValue} style={{ color: '#166534', fontWeight: 600 }}>
              - ₹{pointsDiscount.toLocaleString('en-IN')}.00
            </span>
          </div>
        )}

        <div className={styles.costRow}>
          <span>Shipping</span>
          <span className={styles.costValueFree}>Free</span>
        </div>

        <div className={styles.costRow}>
          <span>Estimated Taxes</span>
          <span className={styles.costValue} style={{ color: '#78716c', fontSize: '0.82rem' }}>
            Included in Price (GST)
          </span>
        </div>
      </div>

      {/* FINAL TOTAL */}
      <div className={styles.totalRow}>
        <span className={styles.totalLabel}>Total</span>
        <span className={styles.totalAmount}>
          <span style={{ fontSize: '0.9rem', fontWeight: 500, color: '#78716c', marginRight: '6px' }}>INR</span>
          ₹{finalTotal.toLocaleString('en-IN')}.00
        </span>
      </div>
    </>
  );

  if (!isMounted) {
    return <CheckoutLoading />;
  }

  if (!cartItems || cartItems.length === 0) {
    return (
      <main className={styles.checkoutLayout} style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', maxWidth: '440px', padding: '32px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px', color: '#111' }}>Your Bag is Empty</h2>
          <p style={{ fontSize: '14px', color: '#666', marginBottom: '24px' }}>Add items to your bag before proceeding to checkout.</p>
          <Link prefetch={false}
            href="/collections"
            style={{
              display: 'inline-block',
              padding: '12px 24px',
              background: '#111',
              color: '#fff',
              fontSize: '13px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              textDecoration: 'none',
              borderRadius: '4px',
            }}
          >
            Explore Collection
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.checkoutLayout}>
      {/* MOBILE SHOPFLO TOP SUMMARY BAR (Collapsible Dropdown) */}
      <div 
        className={styles.mobileSummaryBar} 
        onClick={() => setIsSummaryExpanded(!isSummaryExpanded)}
      >
        <div className={styles.mobileSummaryToggle}>
          <span className={styles.mobileCartIcon}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
          </span>
          <span>{isSummaryExpanded ? 'Hide order summary' : 'Show order summary'}</span>
          <svg 
            className={`${styles.mobileChevron} ${isSummaryExpanded ? styles.mobileChevronOpen : ''}`} 
            width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
        <div className={styles.mobileSummaryTotal}>
          ₹{finalTotal.toLocaleString('en-IN')}.00
        </div>
      </div>

      {/* MOBILE EXPANDED SUMMARY CONTENT */}
      {isSummaryExpanded && (
        <div className={styles.mobileSummaryContent}>
          {renderSummaryDetails()}
        </div>
      )}

      {/* LEFT COLUMN: SHOPFLO CHECKOUT FORM & SAVED ADDRESS */}
      <div className={styles.leftCol}>
        <div className={styles.header}>
          <Link prefetch={false} href="/" className={styles.logoLink}>
            <Image 
              src="/assets/images/inline-logo.svg" 
              alt="Throve" 
              width={140} 
              height={32} 
              priority
            />
          </Link>
          <div className={styles.securityBadge}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            <span>256-Bit SSL Encrypted</span>
          </div>
        </div>

        {errorMessage && (
          <div className={styles.alertBox}>
            {errorMessage}
          </div>
        )}

        <form className={styles.checkoutForm} onSubmit={(e) => { e.preventDefault(); handlePayNow(); }}>
          {/* SECTION 1: DELIVERY ADDRESS (WITH UP TO 5 SAVED ADDRESSES & PER-ADDRESS NAME, EMAIL & NUMBER) */}
          <div className={styles.sectionBlock}>
            <div className={styles.sectionHeading}>
              <div className={styles.headingLeft}>
                <span className={styles.stepPill}>1</span>
                <span>Delivery Address</span>
              </div>
            </div>

            {/* A: Saved Address Card (Active Selection) */}
            {savedAddresses.length > 0 && !isManagingAddresses && activeSelectedAddress && (
              <div className={styles.savedAddressCard}>
                <div className={styles.savedAddressHeader}>
                  <span className={styles.savedAddressBadge}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                    Delivering To ({activeSelectedAddress.type || 'Home'})
                  </span>
                  <button
                    type="button"
                    className={styles.changeAddressBtn}
                    onClick={() => {
                      setIsManagingAddresses(true);
                      setIsAddingNew(false);
                      setEditingAddressId(null);
                    }}
                  >
                    Change
                  </button>
                </div>
                <div className={styles.savedNamePhone}>
                  <span className={styles.savedName}>{activeSelectedAddress.name}</span>
                  <span className={styles.savedPhone}>+91 {activeSelectedAddress.phone}</span>
                </div>
                <div className={styles.savedAddressText}>
                  {[activeSelectedAddress.address1, activeSelectedAddress.address2].filter(Boolean).join(', ')}
                </div>
                <div className={styles.savedCityState}>
                  {activeSelectedAddress.city}, {activeSelectedAddress.state} — {activeSelectedAddress.pincode}
                </div>
                {activeSelectedAddress.email && (
                  <div className={styles.savedEmail}>
                    GST Tax Invoice & tracking updates: {activeSelectedAddress.email}
                  </div>
                )}
              </div>
            )}

            {/* B: Address Selection List (Capped at 5, with Edit, Delete, and Add Another) */}
            {savedAddresses.length > 0 && isManagingAddresses && !isAddingNew && !editingAddressId && (
              <div className={styles.addressListContainer}>
                <div className={styles.addressListHeader}>
                  <span className={styles.addressCountBadge}>
                    {savedAddresses.length} / 5 Addresses Saved
                  </span>
                  <button
                    type="button"
                    className={styles.textLinkBtn}
                    onClick={() => setIsManagingAddresses(false)}
                  >
                    Done
                  </button>
                </div>

                <div className={styles.addressChoicesList}>
                  {savedAddresses.map((addr) => {
                    const isSelected = addr.id === selectedAddressId;
                    return (
                      <div
                        key={addr.id}
                        className={`${styles.addressChoiceCard} ${isSelected ? styles.addressChoiceCardSelected : ''}`}
                        onClick={() => handleSelectAddress(addr.id)}
                      >
                        <div className={styles.addressChoiceTop}>
                          <div className={styles.addressChoiceRadio}>
                            <div className={`${styles.radioCircle} ${isSelected ? styles.radioCircleSelected : ''}`}>
                              {isSelected && <div className={styles.radioDot} />}
                            </div>
                            <span className={styles.addressTypeBadge}>{addr.type || 'Home'}</span>
                            <span className={styles.addressRecipientName}>{addr.name}</span>
                          </div>
                          <div className={styles.addressCardActions} onClick={(e) => e.stopPropagation()}>
                            <button
                              type="button"
                              className={styles.addressActionBtn}
                              onClick={() => handleStartEditAddress(addr)}
                            >
                              Edit
                            </button>
                            {savedAddresses.length > 1 && (
                              <button
                                type="button"
                                className={`${styles.addressActionBtn} ${styles.deleteActionBtn}`}
                                onClick={() => handleDeleteAddress(addr.id)}
                              >
                                Delete
                              </button>
                            )}
                          </div>
                        </div>

                        <div className={styles.addressChoiceBody}>
                          <p className={styles.addressContactLine}>
                            <span>+91 {addr.phone}</span>
                            {addr.email && <span> • {addr.email}</span>}
                          </p>
                          <p className={styles.addressStreetLine}>
                            {[addr.address1, addr.address2].filter(Boolean).join(', ')}
                          </p>
                          <p className={styles.addressCityPinLine}>
                            {addr.city}, {addr.state} — {addr.pincode}
                          </p>
                        </div>
                      </div>
                    );
                  })}

                  {savedAddresses.length < 5 ? (
                    <button
                      type="button"
                      className={styles.addNewAddressBtn}
                      onClick={handleStartAddNewAddress}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                      <span>Add Another Address ({savedAddresses.length}/5)</span>
                    </button>
                  ) : (
                    <div className={styles.addressMaxNotice}>
                      Maximum limit of 5 delivery addresses reached. Edit or remove an address to add a new one.
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* C: Add New / Edit Address Form OR Initial Guest Address Form */}
            {(isAddingNew || editingAddressId || savedAddresses.length === 0) && (
              <div className={savedAddresses.length > 0 ? styles.addressFormBox : ''}>
                {savedAddresses.length > 0 && (
                  <div className={styles.addressFormHeader}>
                    <h4 className={styles.addressFormTitle}>
                      {editingAddressId ? 'Edit Delivery Address' : 'Add New Delivery Address'}
                    </h4>
                    <button
                      type="button"
                      className={styles.textLinkBtn}
                      onClick={() => {
                        setIsAddingNew(false);
                        setEditingAddressId(null);
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                )}

                <div className={styles.formGrid}>
                  <CustomInput
                    label="Recipient Full Name *"
                    id="address-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Full Legal Name *"
                    value={addressFormData.name}
                    onChange={(e) => setAddressFormData({ ...addressFormData, name: e.target.value })}
                    required
                    fullWidth
                  />

                  <CustomInput
                    label="Mobile Number (for WhatsApp delivery alerts) *"
                    id="address-phone"
                    name="tel"
                    type="tel"
                    autoComplete="tel"
                    placeholder="98926 91094"
                    prefix="+91"
                    value={addressFormData.phone}
                    onChange={(e) => setAddressFormData({ ...addressFormData, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                    required
                  />

                  <CustomInput
                    label="Email Address (for GST tax invoice) *"
                    id="address-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="client@throve.in"
                    value={addressFormData.email}
                    onChange={(e) => setAddressFormData({ ...addressFormData, email: e.target.value })}
                    required
                  />

                  <CustomInput
                    label="Street Address *"
                    id="address-line1"
                    name="address1"
                    type="text"
                    autoComplete="address-line1"
                    placeholder="House / Flat No., Building Name, Street *"
                    value={addressFormData.address1}
                    onChange={(e) => setAddressFormData({ ...addressFormData, address1: e.target.value })}
                    required
                    fullWidth
                  />

                  <CustomInput
                    label="Apartment, Suite, Landmark (optional)"
                    id="address-line2"
                    name="address2"
                    type="text"
                    autoComplete="address-line2"
                    placeholder="Apartment, Suite, Unit, Landmark (optional)"
                    value={addressFormData.address2}
                    onChange={(e) => setAddressFormData({ ...addressFormData, address2: e.target.value })}
                    fullWidth
                  />

                  <CustomInput
                    label="PIN Code *"
                    id="address-pincode"
                    name="postal-code"
                    type="text"
                    autoComplete="postal-code"
                    placeholder="6-digit PIN code *"
                    value={addressFormData.pincode}
                    onChange={(e) => handlePincodeChange(e.target.value)}
                    maxLength={6}
                    required
                  />

                  <CustomInput
                    label="City *"
                    id="address-city"
                    name="address-level2"
                    type="text"
                    autoComplete="address-level2"
                    placeholder="City *"
                    value={addressFormData.city}
                    onChange={(e) => setAddressFormData({ ...addressFormData, city: e.target.value })}
                    required
                  />

                  <div className={styles.fullWidth}>
                    <CustomSelect
                      label="State *"
                      id="address-state"
                      name="address-level1"
                      autoComplete="address-level1"
                      value={addressFormData.state}
                      onChange={(val) => setAddressFormData({ ...addressFormData, state: val })}
                      options={INDIAN_STATES}
                      placeholder="Select State *"
                      required
                      searchable
                    />
                  </div>

                  <div className={styles.fullWidth}>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#44403c', marginBottom: '6px' }}>
                      Address Type
                    </label>
                    <div className={styles.addressTypeSelector}>
                      {[
                        {
                          type: 'Home',
                          icon: (
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                              <polyline points="9 22 9 12 15 12 15 22"/>
                            </svg>
                          ),
                        },
                        {
                          type: 'Office',
                          icon: (
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                              <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
                            </svg>
                          ),
                        },
                        {
                          type: 'Other',
                          icon: (
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                              <circle cx="12" cy="10" r="3"/>
                            </svg>
                          ),
                        },
                      ].map((item) => (
                        <button
                          key={item.type}
                          type="button"
                          className={`${styles.addressTypeOption} ${addressFormData.type === item.type ? styles.addressTypeOptionActive : ''}`}
                          onClick={() => setAddressFormData({ ...addressFormData, type: item.type })}
                        >
                          {item.icon}
                          <span>{item.type}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {savedAddresses.length > 0 && (
                    <div className={`${styles.fullWidth} ${styles.addressFormActions}`}>
                      <button
                        type="button"
                        className={styles.saveAddressSubmitBtn}
                        onClick={handleSaveAddressForm}
                      >
                        {editingAddressId ? 'Update & Deliver Here' : 'Save & Deliver Here'}
                      </button>
                      <button
                        type="button"
                        className={styles.cancelFormBtn}
                        onClick={() => {
                          setIsAddingNew(false);
                          setEditingAddressId(null);
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* SHIPPING METHOD BANNER */}
          <div className={styles.shippingBanner}>
            <div className={styles.shippingInfo}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="3" width="15" height="13"/>
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                <circle cx="5.5" cy="18.5" r="2.5"/>
                <circle cx="18.5" cy="18.5" r="2.5"/>
              </svg>
              <span>Express Delivery (2–4 Business Days via Blue Dart / Delhivery Air)</span>
            </div>
            <span className={styles.shippingPrice}>Free</span>
          </div>

          {/* SECTION 2: PAYMENT METHOD (CLEAN ACCORDION & REAL PAYMENT ICONS) */}
          <div className={styles.sectionBlock}>
            <div className={styles.sectionHeading}>
              <div className={styles.headingLeft}>
                <span className={styles.stepPill}>2</span>
                <span>Payment Method</span>
              </div>
            </div>

            <div className={styles.paymentList}>
              {PAYMENT_OPTIONS.map((opt) => {
                const isSelected = paymentMethod === opt.id;
                return (
                  <div
                    key={opt.id}
                    className={`${styles.paymentCard} ${isSelected ? styles.paymentCardSelected : ''}`}
                    onClick={() => setPaymentMethod(opt.id)}
                  >
                    <div className={`${styles.radioCircle} ${isSelected ? styles.radioCircleSelected : ''}`}>
                      {isSelected && <div className={styles.radioDot} />}
                    </div>

                    <div className={styles.paymentMeta}>
                      <div className={styles.paymentHeader}>
                        <span className={styles.paymentTitle}>{opt.title}</span>
                        {opt.id === 'cashfree' ? (
                          <div className={styles.paymentIconsRow}>
                            <UpiIcon />
                            <GPayIcon />
                            <PhonePeIcon />
                            <RuPayIcon />
                            <MastercardIcon />
                            <VisaIcon />
                          </div>
                        ) : (
                          <div className={styles.paymentIconsRow}>
                            <CodIcon />
                          </div>
                        )}
                      </div>
                      <p className={styles.paymentSubtitle}>{opt.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* PRIMARY SUBMIT BUTTON */}
          <div>
            <button
              type="submit"
              className={styles.payButton}
              disabled={isPending}
            >
              {isPending ? (
                <>
                  <span className={styles.spinner} />
                  <span>Securing Order Session...</span>
                </>
              ) : paymentMethod === 'cod' ? (
                `Confirm Order • Pay ₹${finalTotal.toLocaleString('en-IN')}.00 on Delivery`
              ) : (
                <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <span>Pay ₹{finalTotal.toLocaleString('en-IN')}.00</span>
                  <CashfreeIcon height={20} />
                </span>
              )}
            </button>

            <div className={styles.microTrust}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              <span>Safe & Secure Checkout • RBI Authorized Cashfree Gateway</span>
            </div>
          </div>
        </form>
      </div>

      {/* RIGHT COLUMN: DESKTOP STICKY ORDER SUMMARY */}
      <div className={styles.rightCol}>
        <div className={styles.sidebarSummary}>
          <h2 className={styles.summaryTitle}>
            Order Summary ({itemCount} {itemCount === 1 ? 'item' : 'items'})
          </h2>

          {renderSummaryDetails()}

          {/* TRUST ASSURANCE CARDS */}
          <div className={styles.trustContainer}>
            <div className={styles.trustItem}>
              <div className={styles.trustIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  <path d="m9 12 2 2 4-4"/>
                </svg>
              </div>
              <div>
                <div className={styles.trustTextTitle}>100% Genuine Craftsmanship</div>
                <div className={styles.trustTextDesc}>Handcrafted luxury tailored exclusively with sustainable organic fibers.</div>
              </div>
            </div>

            <div className={styles.trustItem}>
              <div className={styles.trustIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="1" y="3" width="15" height="13"/>
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                  <circle cx="5.5" cy="18.5" r="2.5"/>
                  <circle cx="18.5" cy="18.5" r="2.5"/>
                </svg>
              </div>
              <div>
                <div className={styles.trustTextTitle}>Express Air Delivery</div>
                <div className={styles.trustTextDesc}>Insured priority transit via Blue Dart and Delhivery Air across India.</div>
              </div>
            </div>

            <div className={styles.trustItem}>
              <div className={styles.trustIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <polyline points="23 4 23 10 17 10"/>
                  <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
                </svg>
              </div>
              <div>
                <div className={styles.trustTextTitle}>7-Day Doorstep Returns & Exchanges</div>
                <div className={styles.trustTextDesc}>Instant doorstep pickups with zero-hassle inspection.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

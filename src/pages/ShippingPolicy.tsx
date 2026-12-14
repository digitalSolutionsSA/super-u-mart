import PolicyPage, { PolicyContact, PolicyList, PolicySection } from "../components/PolicyPage";

export default function ShippingPolicy() {
  return (
    <PolicyPage
      title="Shipping and Delivery Policy"
      lastUpdated="14 December 2026"
      intro={
        <p>
          This policy explains how Super Ü Mart gets your order to you, what it costs, and what to do if
          something goes wrong along the way. At checkout you can choose courier delivery or free collection
          from our store.
        </p>
      }
    >
      <PolicySection title="1. Where we deliver">
        <p>
          We currently deliver to addresses within <strong>South Africa</strong> only. Some remote areas may
          take longer or carry a higher courier fee.
        </p>
      </PolicySection>

      <PolicySection title="2. Delivery options">
        <PolicyList
          items={[
            <>
              <strong>Courier delivery</strong> – orders are delivered to your door by our courier partner,
              The Courier Guy.
            </>,
            <>
              <strong>Store collection (free)</strong> – collect your order from 17a Telford Street,
              Duncanville, Vereeniging during trading hours.
            </>,
          ]}
        />
        <p>
          Some products are marked <strong>collection only</strong> because of their size, weight or nature.
          If your cart contains one of these items, the whole order must be collected from our store.
        </p>
      </PolicySection>

      <PolicySection title="3. Delivery fees">
        <p>
          The courier fee is calculated at checkout from the total weight and size of your order and your
          delivery address, using a live quote from The Courier Guy. The exact fee is shown before you pay
          and is included in your order total. Collection is free.
        </p>
      </PolicySection>

      <PolicySection title="4. Processing and delivery times">
        <PolicyList
          items={[
            "Orders are processed once payment has been confirmed.",
            "Orders are usually packed and handed to the courier within 1–2 business days.",
            "Courier delivery normally takes 2–5 business days after dispatch for main centres; outlying and rural areas may take longer.",
            "Orders placed on weekends or public holidays are processed on the next business day.",
            "Delivery times are estimates and are not guaranteed. We are not responsible for delays caused by the courier, weather, strikes or other events outside our control, but we will help you follow up.",
          ]}
        />
      </PolicySection>

      <PolicySection title="5. Collection orders">
        <PolicyList
          items={[
            "Please wait for confirmation that your order is ready before coming in.",
            "Bring your order number and the ID of the person who placed the order. If someone else is collecting, let us know their name in advance.",
            "Trading hours: Monday–Friday 07:30–17:30, Saturday 07:30–15:00, Sunday and public holidays 07:30–14:00.",
            "Orders not collected within 14 days may be cancelled and refunded, less any reasonable costs, after we have tried to contact you.",
          ]}
        />
      </PolicySection>

      <PolicySection title="6. Receiving your order">
        <PolicyList
          items={[
            "Make sure your delivery address and phone number are complete and correct. The courier may contact you to arrange delivery.",
            "If a delivery fails because the address is wrong or nobody is available, re-delivery may be charged.",
            "Please check your parcel when it arrives. Note any visible damage with the courier and tell us within 48 hours, with photos if possible.",
          ]}
        />
      </PolicySection>

      <PolicySection title="7. Lost or damaged parcels">
        <p>
          If your parcel is lost or arrives damaged, contact us and we will log a claim with the courier and
          arrange a replacement or refund once the claim is resolved. See our Returns &amp; Refunds Policy
          for more detail.
        </p>
      </PolicySection>

      <PolicySection title="8. Contact us">
        <p>For questions about your delivery, reach us at:</p>
        <PolicyContact />
      </PolicySection>
    </PolicyPage>
  );
}

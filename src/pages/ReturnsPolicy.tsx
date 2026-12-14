import PolicyPage, { PolicyContact, PolicyList, PolicySection } from "../components/PolicyPage";

export default function ReturnsPolicy() {
  return (
    <PolicyPage
      title="Returns & Refunds Policy"
      lastUpdated="14 December 2026"
      intro={
        <p>
          We want you to be happy with every order from Super Ü Mart. This policy explains when you can
          return a product, how to do it, and how refunds work. It does not limit any of your rights under
          the Consumer Protection Act 68 of 2008 (CPA) or the Electronic Communications and Transactions
          Act 25 of 2002 (ECTA).
        </p>
      }
    >
      <PolicySection title="1. Changed your mind (cooling-off period)">
        <p>
          For orders placed on our website you may cancel the order, or return the goods, within
          <strong> 7 days</strong> of receiving them, without giving a reason, as provided by section 44
          of ECTA.
        </p>
        <PolicyList
          items={[
            "Goods must be unused, complete and in their original packaging, with all accessories and labels.",
            "You are responsible for the direct cost of returning the goods to us (or you may drop them off at our store).",
            "Original delivery fees are refunded only if the whole order is returned.",
          ]}
        />
      </PolicySection>

      <PolicySection title="2. Defective, damaged or incorrect goods">
        <p>
          Under section 56 of the CPA, goods carry an implied warranty of quality for <strong>6 months</strong>.
          If a product is defective, unsafe, not fit for its normal purpose, or not what you ordered, you may
          return it within 6 months of delivery and choose a repair, a replacement or a refund.
        </p>
        <PolicyList
          items={[
            "Please inspect your order on delivery or collection and tell us about visible damage or missing items within 48 hours.",
            "We will cover the reasonable cost of returning defective or incorrect goods.",
            "Where a manufacturer's warranty applies, we may assess or refer the item to the supplier first.",
          ]}
        />
      </PolicySection>

      <PolicySection title="3. Items we cannot accept back">
        <p>Unless they are defective, we cannot accept returns of:</p>
        <PolicyList
          items={[
            "Goods that have been used, installed, altered or damaged after delivery.",
            "Consumables, chemicals, paints, sealants or adhesives that have been opened.",
            "Items cut, mixed or made to your specification (for example cut-to-size materials or special orders).",
            "Perishable goods and hygiene products where the seal has been broken.",
            "Damage caused by misuse, incorrect installation, negligence or normal wear and tear.",
          ]}
        />
      </PolicySection>

      <PolicySection title="4. How to return an item">
        <PolicyList
          items={[
            "Contact us first by email or WhatsApp with your order number, the item(s) and the reason for the return. Photos help for damaged or defective goods.",
            "We will confirm the return and tell you whether to drop it off in store or send it with a courier.",
            "Bring or send the goods together with proof of purchase (your order confirmation email).",
            "Returns sent without contacting us first may be delayed.",
          ]}
        />
      </PolicySection>

      <PolicySection title="5. Refunds">
        <PolicyList
          items={[
            "Once we have received and inspected the returned goods, we will let you know whether the refund is approved.",
            "Approved refunds are paid to the original payment method (card payments are refunded through our payment provider, Yoco). Please allow 5–10 business days for your bank to show the funds.",
            "Refunds for cancelled orders and cooling-off returns are processed within 30 days, as required by ECTA.",
            "We may deduct a reasonable amount for goods returned incomplete, used or not in their original condition, as permitted by the CPA.",
          ]}
        />
      </PolicySection>

      <PolicySection title="6. Cancelling an order before it ships">
        <p>
          If your order has not yet been dispatched or collected, contact us as soon as possible and we will
          cancel it and refund you in full, including any delivery fee.
        </p>
      </PolicySection>

      <PolicySection title="7. Reseller and wholesale orders">
        <p>
          Bulk, reseller and wholesale orders may be subject to separate terms agreed in writing. Please
          contact us before returning any wholesale order.
        </p>
      </PolicySection>

      <PolicySection title="8. Contact us">
        <p>For any returns or refund questions, reach us at:</p>
        <PolicyContact />
      </PolicySection>
    </PolicyPage>
  );
}

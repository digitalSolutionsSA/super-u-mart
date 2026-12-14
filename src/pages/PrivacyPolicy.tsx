import PolicyPage, { PolicyContact, PolicyList, PolicySection } from "../components/PolicyPage";

export default function PrivacyPolicy() {
  return (
    <PolicyPage
      title="Privacy Policy"
      lastUpdated="14 December 2026"
      intro={
        <p>
          Super Ü Mart respects your privacy. This policy explains what personal information we collect
          when you use our website or place an order, why we collect it, who we share it with, and the rights
          you have under the Protection of Personal Information Act 4 of 2013 (POPIA).
        </p>
      }
    >
      <PolicySection title="1. Information we collect">
        <PolicyList
          items={[
            <><strong>Order details</strong> – your name, email address, phone number, delivery address, the products you order and your chosen delivery method.</>,
            <><strong>Messages</strong> – information you send us through the contact form, WhatsApp or email.</>,
            <><strong>Reseller applications</strong> – business and contact details you give us when applying for a wholesale or reseller account.</>,
            <><strong>Usage information</strong> – pages viewed, products added to cart, device and browser type, and approximate location, collected through cookies and Google Analytics.</>,
          ]}
        />
        <p>
          We <strong>do not</strong> collect or store your card details. Card payments are handled directly by
          our payment provider, Yoco.
        </p>
      </PolicySection>

      <PolicySection title="2. Why we use your information">
        <PolicyList
          items={[
            "To process, deliver and support your orders, including returns and refunds.",
            "To send order confirmations and updates about your order.",
            "To respond to your questions and requests.",
            "To understand how the website is used so we can improve it.",
            "To prevent fraud and meet our legal, tax and accounting obligations.",
          ]}
        />
        <p>
          We will only send you marketing messages if you have agreed to receive them, and you can opt out at
          any time.
        </p>
      </PolicySection>

      <PolicySection title="3. Who we share it with">
        <p>We never sell your personal information. We share it only with service providers who help us run the shop, and only as far as needed:</p>
        <PolicyList
          items={[
            <><strong>Yoco</strong> – to process card payments securely.</>,
            <><strong>The Courier Guy</strong> – your name, phone number and address, to deliver your order.</>,
            <><strong>Website hosting, database and email providers</strong> (such as Netlify, Supabase and Resend) – to run the website, store orders and send order emails.</>,
            <><strong>Google Analytics / Google Tag Manager</strong> – to measure website traffic and shopping activity.</>,
            "Authorities, where the law requires us to.",
          ]}
        />
        <p>
          Some of these providers store information on servers outside South Africa. Where this happens we
          rely on providers that offer an adequate level of protection, as required by section 72 of POPIA.
        </p>
      </PolicySection>

      <PolicySection title="4. Cookies and local storage">
        <p>
          Our website uses cookies and your browser's local storage to keep your cart between visits and to
          run Google Analytics. You can block or delete cookies in your browser settings; the shop will still
          work, although your cart may not be remembered.
        </p>
      </PolicySection>

      <PolicySection title="5. How we protect and keep your information">
        <PolicyList
          items={[
            "Information is sent over encrypted (HTTPS) connections and stored with access limited to authorised staff.",
            "We keep order records for as long as needed to provide our service and to meet legal and tax requirements (generally 5 years), after which they are deleted or anonymised.",
          ]}
        />
      </PolicySection>

      <PolicySection title="6. Your rights">
        <p>Under POPIA you have the right to:</p>
        <PolicyList
          items={[
            "Ask what personal information we hold about you and get a copy of it.",
            "Ask us to correct or update information that is wrong or incomplete.",
            "Ask us to delete your information, where we are not required to keep it by law.",
            "Object to the use of your information, including for marketing.",
            <>
              Lodge a complaint with the Information Regulator (South Africa) at{" "}
              <a href="https://inforegulator.org.za" target="_blank" rel="noopener noreferrer" style={{ color: "#f97316", fontWeight: 600, textDecoration: "none" }}>
                inforegulator.org.za
              </a>
              .
            </>,
          ]}
        />
        <p>To make a request, contact us using the details below. We may ask you to confirm your identity first.</p>
      </PolicySection>

      <PolicySection title="7. Children">
        <p>
          Our website is not aimed at children under 18, and we do not knowingly collect their personal
          information.
        </p>
      </PolicySection>

      <PolicySection title="8. Changes to this policy">
        <p>
          We may update this policy from time to time. The latest version will always be on this page, with
          the date it was last updated.
        </p>
      </PolicySection>

      <PolicySection title="9. Contact us">
        <p>For privacy questions or requests, contact us at:</p>
        <PolicyContact />
      </PolicySection>
    </PolicyPage>
  );
}

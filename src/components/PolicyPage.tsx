import React, { ReactNode, useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";

export const POLICY_CONTACT = {
  email: "superumartwebsite@gmail.com",
  phone: "084 988 8800",
  phoneHref: "tel:+27849888800",
  whatsappHref: "https://wa.me/27849888800",
  address: "17a Telford Street, Duncanville, Vereeniging, 1939",
};

const sectionHeading: React.CSSProperties = {
  fontSize: 20,
  fontWeight: 700,
  color: "#111d5e",
  marginTop: 32,
  marginBottom: 10,
};

export function PolicySection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 style={sectionHeading}>{title}</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>{children}</div>
    </section>
  );
}

export function PolicyList({ items }: { items: ReactNode[] }) {
  return (
    <ul style={{ paddingLeft: 22, margin: 0, listStyle: "disc", display: "flex", flexDirection: "column", gap: 6 }}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export function PolicyContact() {
  const link: React.CSSProperties = { color: "#f97316", fontWeight: 600, textDecoration: "none" };
  return (
    <PolicyList
      items={[
        <>Email: <a href={`mailto:${POLICY_CONTACT.email}`} style={link}>{POLICY_CONTACT.email}</a></>,
        <>Phone / WhatsApp: <a href={POLICY_CONTACT.phoneHref} style={link}>{POLICY_CONTACT.phone}</a></>,
        <>In store: {POLICY_CONTACT.address}</>,
      ]}
    />
  );
}

export default function PolicyPage({
  title,
  lastUpdated,
  intro,
  children,
}: {
  title: string;
  lastUpdated: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  useEffect(() => {
    document.title = `${title} | Super Ü Mart`;
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <>
      <Header />

      <main style={{ maxWidth: 900, margin: "40px auto", padding: "0 20px", color: "#334155", lineHeight: 1.7, fontSize: 15 }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, color: "#111d5e", marginBottom: 6 }}>{title}</h1>
        <p style={{ fontSize: 13, opacity: 0.7, marginBottom: 20 }}>Last updated: {lastUpdated}</p>

        <div style={{ marginBottom: 8 }}>{intro}</div>

        {children}
      </main>

      <Footer />
    </>
  );
}

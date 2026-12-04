import Link from "next/link";
import Container from "../Container";
import { LEGAL } from "@/lib/legal";

const links = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/cookies", label: "Cookie Policy" },
  { href: "/refunds", label: "Cancellation & Refunds" },
  { href: "/data-requests", label: "Delete my data" },
];

const Footer = () => {
  return (
    <footer className="border-t border-primary/10 bg-secondary text-sm">
      <Container>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="underline">
              {l.label}
            </Link>
          ))}
        </nav>
        <p className="mt-3 text-primary/80">
          © {new Date().getFullYear()} {LEGAL.entityName} (reg. no.{" "}
          {LEGAL.registrationNumber}) · {LEGAL.address} · {LEGAL.contactEmail}
          {" · "}Tax ID: {LEGAL.taxId}
        </p>
      </Container>
    </footer>
  );
};

export default Footer;

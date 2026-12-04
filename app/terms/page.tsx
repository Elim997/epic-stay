import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { LEGAL } from "@/lib/legal";

export const metadata = { title: "Terms and Conditions – EpicStay" };

const TermsPage = () => {
  return (
    <LegalPage title="Terms and Conditions">
      <LegalSection title="1. About these terms">
        <p>
          These terms apply to your use of {LEGAL.brand}, a demonstration
          project run by an individual developer, not a registered business.
          Contact: {LEGAL.contact}. By creating an account or booking you agree
          to them. If you do not agree, do not use the site.
        </p>
      </LegalSection>

      <LegalSection title="2. What EpicStay does">
        <p>
          {LEGAL.brand} lets hotel owners list hotels and rooms and lets
          guests search and book them. It is a demo: listings are examples,
          no real stays are provided, and payments are made in Stripe’s test
          mode (use a test card, never a real one).
        </p>
      </LegalSection>

      <LegalSection title="3. Accounts">
        <ul>
          <li>You must be 18 or older and give accurate information.</li>
          <li>Keep your sign-in secure. You are responsible for activity on your account.</li>
          <li>
            You can delete your account at any time from{" "}
            <Link className="underline" href="/data-requests">
              Delete my account and data
            </Link>
            .
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Bookings and payment">
        <ul>
          <li>
            Prices are shown in US dollars per night for the dates you choose.
            The total shown before you pay is the amount charged.
            No taxes or extra fees are added in this demo.
          </li>
          <li>
            A room is reserved only after your payment succeeds and we show the
            booking as paid. Availability is checked again when you pay, so a
            room that someone else booked first may no longer be available.
          </li>
          <li>
            Payments are processed by Stripe. We do not store your card
            number.
          </li>
          <li>
            Cancellations and refunds follow our{" "}
            <Link className="underline" href="/refunds">
              Cancellation &amp; Refund Policy
            </Link>
            .
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="5. Rules for hotel owners">
        <ul>
          <li>
            Only list hotels you own or are authorised to list. Information,
            prices, amenities (including accessibility features) and photos
            must be accurate and not misleading.
          </li>
          <li>
            You must own or have permission to use every image you upload, and
            you must comply with the laws that apply to your business
            (licensing, safety, taxes, anti-discrimination, consumer law).
          </li>
          <li>
            You must honour confirmed bookings and handle guest data only to
            provide the stay.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="6. Acceptable use">
        <p>
          Do not break the law, post false or infringing content, attempt to
          access other users’ data, interfere with or scrape the service, or
          make fake bookings. We may remove content or suspend accounts that
          break these terms.
        </p>
      </LegalSection>

      <LegalSection title="7. Content and intellectual property">
        <p>
          You keep ownership of content you upload, and give us a non-exclusive
          licence to host and display it on {LEGAL.brand} for as long as it is
          listed. The {LEGAL.brand} name, logo and software belong to us or our
          licensors. If you believe content infringes your rights, email{" "}
          {LEGAL.contact} with details and we will review it.
        </p>
      </LegalSection>

      <LegalSection title="8. Liability">
        <p>
          We provide the service “as is”. We do not guarantee it will be
          uninterrupted or error-free. To the extent the law allows, we are not
          liable for the hotel’s acts or the condition of the accommodation, or
          for indirect or consequential losses. Nothing in these terms excludes
          liability that cannot be excluded by law (for example for death or
          personal injury caused by negligence, fraud, or your statutory
          consumer rights).
        </p>
      </LegalSection>

      <LegalSection title="9. Privacy">
        <p>
          How we handle personal data is described in our{" "}
          <Link className="underline" href="/privacy">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link className="underline" href="/cookies">
            Cookie Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="10. Changes, termination, governing law">
        <p>
          We may update these terms; the date above shows the latest version,
          and material changes will be announced on the site. You may stop
          using the service at any time. We may suspend or end access for
          breach of these terms. These terms are governed by{" "}
          the laws of the country where the developer lives. This does not
          remove mandatory consumer protections from the country where you
          live.
        </p>
      </LegalSection>
    </LegalPage>
  );
};

export default TermsPage;

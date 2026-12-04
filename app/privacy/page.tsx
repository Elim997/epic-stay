import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { LEGAL } from "@/lib/legal";

export const metadata = { title: "Privacy Policy – EpicStay" };

const PrivacyPage = () => {
  return (
    <LegalPage title="Privacy Policy">
      <LegalSection title="1. Who we are">
        <p>
          {LEGAL.brand} is operated by {LEGAL.entityName} (registration no.{" "}
          {LEGAL.registrationNumber}), {LEGAL.address} (“we”, “us”). We are the
          controller of the personal data described in this policy. Contact us
          about privacy at {LEGAL.privacyEmail}.
        </p>
      </LegalSection>

      <LegalSection title="2. What we collect and why">
        <ul>
          <li>
            <strong>Account data</strong> (name, email address, sign-in
            method, profile picture if you use a social login). Collected by
            our sign-in provider Clerk. Used to create and secure your account.
            Legal basis: contract.
          </li>
          <li>
            <strong>Booking data</strong> (your name, email address, hotel,
            room, check-in and check-out dates, breakfast option, total price,
            payment status and a payment reference). Used to make and manage
            your reservation and to share it with the hotel you booked. Legal
            basis: contract; and legal obligation for accounting records.
          </li>
          <li>
            <strong>Payment data</strong> (card or wallet details and billing
            address). You enter this directly into Stripe’s secure payment
            form. We never see or store your full card number. We only receive
            the payment status and a reference.
          </li>
          <li>
            <strong>Hotel listings</strong> (if you list a hotel: hotel and
            room details, descriptions, images, and your account ID). Shown
            publicly on the site. Legal basis: contract.
          </li>
          <li>
            <strong>Technical data</strong> (IP address, browser type, pages
            requested, timestamps) in server and security logs kept by our
            hosting and sign-in providers. Used to run and protect the
            service. Legal basis: legitimate interests.
          </li>
          <li>
            <strong>Search filters</strong> you choose on the home page
            (location, hotel name) are used only to show results and are not
            stored against your account.
          </li>
        </ul>
        <p>
          We do not use advertising, analytics or tracking pixels, and we do
          not send marketing emails. If that changes we will ask for your
          consent first and update this policy.
        </p>
      </LegalSection>

      <LegalSection title="3. Who we share data with">
        <p>
          Hotel owners can see the name, email address and stay details of
          guests who book their hotel, so they can host you. We also use
          service providers (“processors”) who handle data on our behalf:
        </p>
        <ul>
          <li>Clerk – account sign-in and user management</li>
          <li>Stripe – payment processing and fraud prevention</li>
          <li>Neon – database hosting</li>
          <li>Vercel – website hosting and server logs</li>
          <li>UploadThing – storage and delivery of uploaded hotel images</li>
        </ul>
        <p>
          We do not sell your personal data and we do not “share” it for
          cross-context behavioural advertising. We may disclose data where
          required by law.
        </p>
      </LegalSection>

      <LegalSection title="4. International transfers">
        <p>
          Some providers above are based in, or process data in, countries
          outside your own (including the United States). Where required we
          rely on approved safeguards such as adequacy decisions or standard
          contractual clauses. [LAWYER: confirm transfer mechanisms for each
          provider and your jurisdiction.]
        </p>
      </LegalSection>

      <LegalSection title="5. How long we keep data">
        <ul>
          <li>Account data: until you delete your account.</li>
          <li>
            Unpaid (abandoned) bookings: removed when you delete your account;
            [LAWYER/OWNER: set an automatic clean-up period, e.g. 30 days].
          </li>
          <li>
            Paid bookings: kept for [X] years for tax and accounting. If you
            delete your account these records are kept but stripped of your
            name and email address.
          </li>
          <li>Server logs: [X] days, as set by our hosting provider.</li>
        </ul>
      </LegalSection>

      <LegalSection title="6. Your rights">
        <p>
          Depending on where you live (for example the EU/UK GDPR, California,
          or Israel’s Protection of Privacy Law) you may have the right to
          access, correct, delete, restrict or object to our use of your data,
          to receive a copy of it, and to withdraw consent. You also have the
          right to complain to your data protection authority.
        </p>
        <ul>
          <li>
            <strong>Delete your data:</strong> sign in and use{" "}
            <Link className="underline" href="/data-requests">
              Delete my account and data
            </Link>
            .
          </li>
          <li>
            <strong>Access, correction or a copy of your data:</strong> email{" "}
            {LEGAL.privacyEmail}. We will respond within one month (45 days
            for California requests).
          </li>
          <li>
            <strong>Unsubscribe:</strong> we send no marketing email. Account
            and booking emails are required to run the service.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="7. Cookies">
        <p>
          We only use cookies and local storage that are necessary. See our{" "}
          <Link className="underline" href="/cookies">
            Cookie Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="8. Children">
        <p>
          {LEGAL.brand} is not intended for anyone under 18 and we do not
          knowingly collect data from children.
        </p>
      </LegalSection>

      <LegalSection title="9. Security">
        <p>
          We use encrypted connections and trusted providers, and restrict who
          can access personal data. No system is perfectly secure; if a breach
          affects you we will notify you and the authorities as the law
          requires.
        </p>
      </LegalSection>

      <LegalSection title="10. Changes and contact">
        <p>
          We will post changes here and update the date above. Questions:{" "}
          {LEGAL.privacyEmail}.
        </p>
      </LegalSection>
    </LegalPage>
  );
};

export default PrivacyPage;

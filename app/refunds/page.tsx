import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { LEGAL } from "@/lib/legal";

export const metadata = { title: "Cancellation & Refund Policy – EpicStay" };

const RefundsPage = () => {
  return (
    <LegalPage title="Cancellation & Refund Policy">
      <LegalSection title="1. Summary">
        <p>
          [OWNER DECISION – defaults below are suggestions.] You can cancel a
          paid booking free of charge up to [7] days before check-in for a
          full refund. After that the booking is [non-refundable / refundable
          at [X]%]. The total price is shown before you pay and is the amount
          charged.
        </p>
      </LegalSection>

      <LegalSection title="2. How to cancel">
        <p>
          Email {LEGAL.contactEmail} from the address on your booking with the
          hotel name and dates. Cancellation is not yet available inside the
          site. We will confirm by email.
        </p>
      </LegalSection>

      <LegalSection title="3. When you get a full refund">
        <ul>
          <li>You cancel within the free-cancellation window above.</li>
          <li>
            The hotel cancels, cannot honour the booking (for example
            overbooking), or the room is materially different from its
            listing.
          </li>
          <li>You were charged but no booking was confirmed.</li>
        </ul>
      </LegalSection>

      <LegalSection title="4. How refunds are paid">
        <p>
          Refunds go back to the original payment method through Stripe,
          usually within [5–10] business days of approval; your bank may take
          longer to show it. We refund the amount charged in the original
          currency. Bank or currency-conversion fees charged by your own bank
          are outside our control.
        </p>
      </LegalSection>

      <LegalSection title="5. Unpaid bookings">
        <p>
          A booking only reserves the room once payment succeeds. If you start
          a booking and do not pay, you are not charged and the room is not
          held.
        </p>
      </LegalSection>

      <LegalSection title="6. Your legal rights">
        <p>
          Nothing in this policy limits rights you have under consumer law
          where you live. [LAWYER: in the EU/UK, accommodation booked for
          specific dates is generally exempt from the 14-day right of
          withdrawal, but this must be stated clearly before purchase. Confirm
          the wording, plus any local rules for your market.]
        </p>
      </LegalSection>

      <LegalSection title="7. Disputes">
        <p>
          Please contact us first so we can fix the problem. Opening a card
          dispute with your bank is your right, but contacting us is usually
          faster. See also our{" "}
          <Link className="underline" href="/terms">
            Terms and Conditions
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
};

export default RefundsPage;

import { LegalPage, LegalSection } from "@/components/legal/LegalPage";
import DeleteAccountButton from "@/components/legal/DeleteAccountButton";
import { LEGAL } from "@/lib/legal";

export const metadata = { title: "Your data – EpicStay" };

const DataRequestsPage = () => {
  return (
    <LegalPage title="Your data: delete or request a copy">
      <LegalSection title="Delete my account and data">
        <p>What happens when you delete your account:</p>
        <ul>
          <li>Your sign-in account is permanently deleted.</li>
          <li>
            Unpaid bookings are deleted and any open payment is cancelled.
          </li>
          <li>
            Paid bookings are kept for tax and accounting records, but your
            name and email address are removed from them.
          </li>
        </ul>
        <p>
          We cannot delete your account while you have hotels listed or paid
          stays that have not ended yet. Delete your hotels from My Hotels
          first, and cancel or finish upcoming stays.
        </p>
        <DeleteAccountButton />
      </LegalSection>
      <LegalSection title="Get a copy of your data, or fix it">
        <p>
          Email {LEGAL.privacyEmail} from the address on your account. We will
          confirm your identity and reply within one month.
        </p>
      </LegalSection>
      <LegalSection title="Marketing emails">
        <p>
          We do not send marketing email, so there is nothing to unsubscribe
          from. If we add it, it will be opt-in with an unsubscribe link in
          every message.
        </p>
      </LegalSection>
    </LegalPage>
  );
};

export default DataRequestsPage;

import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/legal/LegalPage";

export const metadata = { title: "Cookie Policy – EpicStay" };

const rows = [
  {
    name: "__session, __client_uat, __refresh_*",
    who: "Clerk (sign-in)",
    purpose: "Keeps you signed in and secures your session.",
    duration: "Session to about 1 year",
    type: "Strictly necessary",
  },
  {
    name: "__stripe_mid, __stripe_sid",
    who: "Stripe (payments)",
    purpose:
      "Fraud prevention. Only loaded on the checkout page when you pay.",
    duration: "30 minutes to 1 year",
    type: "Strictly necessary",
  },
  {
    name: "theme (local storage)",
    who: "EpicStay",
    purpose: "Remembers your light/dark choice.",
    duration: "Until you clear it",
    type: "Preference you asked for",
  },
  {
    name: "BookRoom (local storage)",
    who: "EpicStay",
    purpose:
      "Remembers the room and dates you picked while you complete payment.",
    duration: "Until your booking finishes or you clear it",
    type: "Strictly necessary",
  },
];

const CookiesPage = () => {
  return (
    <LegalPage title="Cookie Policy">
      <LegalSection title="What we use">
        <p>
          Cookies and similar storage are small pieces of data saved in your
          browser. We use only the ones listed below. We do{" "}
          <strong>not</strong> use advertising, analytics or social-media
          tracking cookies or pixels, so there is nothing optional to switch
          on or off.
        </p>
      </LegalSection>
      <LegalSection title="The list">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <caption className="sr-only">Cookies and local storage used</caption>
            <thead>
              <tr className="border-b">
                <th scope="col" className="py-2 pr-3">Name</th>
                <th scope="col" className="py-2 pr-3">Set by</th>
                <th scope="col" className="py-2 pr-3">Purpose</th>
                <th scope="col" className="py-2 pr-3">Lifetime</th>
                <th scope="col" className="py-2">Type</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.name} className="border-b align-top">
                  <td className="py-2 pr-3 font-mono text-xs">{r.name}</td>
                  <td className="py-2 pr-3">{r.who}</td>
                  <td className="py-2 pr-3">{r.purpose}</td>
                  <td className="py-2 pr-3">{r.duration}</td>
                  <td className="py-2">{r.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm">
          [LAWYER/OWNER: cookie names and lifetimes are set by third parties
          and can change. Re-check them in your browser’s developer tools on
          the live site before launch.]
        </p>
      </LegalSection>
      <LegalSection title="Your choices">
        <p>
          You can delete cookies and local storage in your browser settings.
          Blocking the necessary ones will stop sign-in and checkout from
          working. If we ever add analytics or marketing cookies we will ask
          for your consent first. More about your data in our{" "}
          <Link className="underline" href="/privacy">
            Privacy Policy
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
};

export default CookiesPage;

import { SignUp } from "@clerk/nextjs";
import Link from "next/link";

export default function Page() {
  return (
    <div className="flex flex-col items-center gap-4">
      <SignUp />
      <p className="text-sm text-center max-w-xs">
        By creating an account you agree to our{" "}
        <Link href="/terms" className="underline">
          Terms and Conditions
        </Link>{" "}
        and acknowledge our{" "}
        <Link href="/privacy" className="underline">
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  );
}

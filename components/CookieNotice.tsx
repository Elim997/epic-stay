"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "cookie-notice-dismissed";

// Informational notice, not a consent banner: the site sets only strictly necessary
// cookies / local storage (see /cookies), so there is no optional choice to offer.
// If analytics or marketing tags are ever added, replace this with a real consent
// banner that blocks those tags until the visitor opts in.
const CookieNotice = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      setVisible(localStorage.getItem(STORAGE_KEY) !== "1");
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Cookie notice"
      className="fixed bottom-0 inset-x-0 z-50 border-t bg-background p-4 shadow-lg"
    >
      <div className="max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-center gap-3 text-sm">
        <p className="flex-1">
          We only use cookies and local storage that are needed for sign-in,
          secure payments and remembering your choices. We don’t use advertising
          or analytics cookies.{" "}
          <Link href="/cookies" className="underline">
            Cookie Policy
          </Link>
        </p>
        <Button size="sm" onClick={dismiss} type="button">
          Got it
        </Button>
      </div>
    </div>
  );
};

export default CookieNotice;

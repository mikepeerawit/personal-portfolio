"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Eye, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contactAddress } from "@/lib/site-identity";

// The contact address, assembled in the browser and only after hydration, so
// the whole string is in neither the static HTML nor the RSC payload a scraper
// reads. Nothing here receives the address as a prop — a prop is serialised
// into the payload — and nothing joins it during render. See ADR-0011.
const buttonClass =
  "rounded-md px-3 transition-all border-foreground/20 text-foreground/80 hover:text-foreground hover:border-foreground/50";

const ContactEmail = () => {
  const [address, setAddress] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => setAddress(contactAddress()), []);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    if (!address) return;
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
    } catch {
      // Clipboard refused (an insecure origin, a denied permission): show the
      // address instead, so it can be copied by hand.
      setRevealed(true);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className={buttonClass}
          onClick={copy}
          disabled={!address}
        >
          {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          {copied ? "Copied" : "Copy email"}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className={buttonClass}
          onClick={() => {
            if (address) window.location.href = `mailto:${address}`;
          }}
          disabled={!address}
        >
          <Mail aria-hidden="true" />
          Open email app
        </Button>
        {!revealed && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="rounded-md px-3 text-foreground/60 hover:text-foreground"
            onClick={() => setRevealed(true)}
            disabled={!address}
          >
            <Eye aria-hidden="true" />
            Show address
          </Button>
        )}
      </div>
      <p aria-live="polite" className="text-sm text-muted-foreground min-h-5">
        {revealed && address && (
          <span className="select-all text-foreground/90">{address}</span>
        )}
      </p>
      <noscript>
        <p className="text-sm text-muted-foreground">
          The email address needs JavaScript to show. You can also reach me
          through the profiles below.
        </p>
      </noscript>
    </div>
  );
};

export default ContactEmail;

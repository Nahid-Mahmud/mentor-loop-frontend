"use client";

import { useEffect, useState } from "react";
import { CheckIcon, ChevronDownIcon, CopyIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

// The backend creates these users with "pnpm db:seed".
const demoPassword = process.env.NEXT_PUBLIC_DEMO_PASSWORD;
const demoAccounts = [
  { role: "Student", email: "student@example.com" },
  { role: "Instructor", email: "instructor@example.com" },
  { role: "Admin", email: "admin@example.com" },
];

type DemoAccountsProps = {
  disabled?: boolean;
  /** Receives the email and password of the chosen account. */
  onUse: (values: { email: string; password: string }) => void;
};

/** Shows the demo logins so visitors can copy them or fill in the form. */
export function DemoAccounts({ disabled, onUse }: DemoAccountsProps) {
  const [open, setOpen] = useState(true);

  if (!demoPassword) return null;

  return (
    <section aria-labelledby="login-demo-label" className="rounded-lg border bg-muted/40 p-4 text-sm">
      <div className="flex items-center gap-2">
        <div className="min-w-0 flex-1">
          <h2 id="login-demo-label" className="font-medium">
            Demo accounts
          </h2>
          <p className="mt-1 text-muted-foreground">
            Pick a role to fill in the form, or copy the details.
          </p>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Demo account details"
          aria-expanded={open}
          aria-controls="login-demo-details"
          onClick={() => setOpen(!open)}
          className="aria-expanded:bg-transparent aria-expanded:hover:bg-muted pointer-coarse:size-11"
        >
          <ChevronDownIcon className={open ? "rotate-180 transition-transform" : "transition-transform"} />
        </Button>
      </div>
      <div id="login-demo-details" hidden={!open} className="mt-3">
        <ul className="divide-y border-y">
          {demoAccounts.map(({ role, email }) => (
            <li key={email} className="flex items-center gap-2 py-2">
              <Credential label={role} value={email} copyLabel={`Copy ${role.toLowerCase()} email`} />
              <Button
                type="button"
                variant="outline"
                disabled={disabled}
                aria-label={`Use ${role.toLowerCase()} account`}
                onClick={() => onUse({ email, password: demoPassword })}
                className="pointer-coarse:h-11"
              >
                Use
              </Button>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2 pt-2">
          <Credential label="Password for all accounts" value={demoPassword} copyLabel="Copy demo password" />
        </div>
      </div>
    </section>
  );
}

type CredentialProps = { label: string; value: string; copyLabel: string };

/** A label and value with a copy button. */
function Credential({ label, value, copyLabel }: CredentialProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      toast.add({ title: "Could not copy. Select the text and copy it instead.", type: "error" });
    }
  }

  return (
    <>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="font-mono break-all select-all">{value}</p>
      </div>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={copyLabel}
        onClick={copy}
        className="pointer-coarse:size-11"
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
      </Button>
      <span role="status" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
    </>
  );
}

"use client";

import type { RefObject } from "react";
import ReCAPTCHA from "react-google-recaptcha";

import { captchaSiteKey } from "@/config/captcha";

type CaptchaProps = {
  ref: RefObject<ReCAPTCHA | null>;
  /** Gets the token, or null when it expires or the widget fails. */
  onChange: (token: string | null) => void;
};

/** The "I'm not a robot" checkbox. Renders nothing when the captcha is off. */
export function Captcha({ ref, onChange }: CaptchaProps) {
  if (!captchaSiteKey) return null;

  return (
    // Google's widget is 78px tall. The fixed height stops the page jumping while it loads.
    <div className="min-h-19.5">
      <ReCAPTCHA
        ref={ref}
        sitekey={captchaSiteKey}
        theme="light"
        onChange={onChange}
        onExpired={() => onChange(null)}
        onErrored={() => onChange(null)}
      />
    </div>
  );
}

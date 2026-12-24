import { ReCAPTCHA } from "react-google-recaptcha";
import { useCallback, useRef, useState } from "react";
import { captchaEnabled } from "@/config/captcha";

export function useCaptcha() {
  const ref = useRef<ReCAPTCHA>(null);
  const [token, setToken] = useState<string | null>(null);
  const reset = useCallback(() => {
    ref.current?.reset();
    setToken(null);
  }, []);

  return {
    ref,
    token,
    setToken,
    reset,

    isReady: !captchaEnabled || !!token,
  };
}

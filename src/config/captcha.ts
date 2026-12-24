export const captchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

export const captchaEnabled = Boolean(captchaSiteKey);

export const captchaMissingMessage = "Complete the captcha.";

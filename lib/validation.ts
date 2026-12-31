export function toWhatsApp(raw: string): string | null {
  const cleaned = raw.replace(
    /[\s().\-\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g,
    "",
  );
  if (!/^\+?\d+$/.test(cleaned)) return null;

  let d = cleaned.replace("+", "");
  if (d.startsWith("00")) d = d.slice(2);
  else if (d.startsWith("0")) d = "234" + d.slice(1);
  else if (/^[789][01]\d{8}$/.test(d)) d = "234" + d;
  d = d.replace(/^2340/, "234");

  return /^234[789][01]\d{8}$/.test(d) ? "+" + d : null;
}

const EMAIL_PATTERN =
  /^[a-z0-9_%+-]+(\.[a-z0-9_%+-]+)*@([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/;

const DOMAIN_TYPOS: Record<string, string> = {
  "gmail.con": "gmail.com",
  "gmail.co": "gmail.com",
  "gmial.com": "gmail.com",
  "gamil.com": "gmail.com",
  "yahoo.con": "yahoo.com",
  "yaho.com": "yahoo.com",
  "hotmail.con": "hotmail.com",
};

export function checkEmail(email: string): string | null {
  if (!EMAIL_PATTERN.test(email)) return "Enter a valid email address.";
  const [user, domain] = email.split("@");
  const fix = DOMAIN_TYPOS[domain];
  return fix ? `Did you mean ${user}@${fix}?` : null;
}

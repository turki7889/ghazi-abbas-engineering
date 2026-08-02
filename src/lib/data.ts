export const OFFICE_NAME = "مكتب غازي عباس للإستشارات الهندسية";
export const OFFICE_NAME_SHORT = "غازي عباس";
export const OFFICE_ALTERNATE = "شركة غازي محمد عباس للاستشارات الهندسية";
export const OFFICE_LOCATION = "جازان، المملكة العربية السعودية";

export const WHATSAPP_NUMBER = "966555720166";
export const WHATSAPP_PHONE_DISPLAY = "+966 555 720 166";
export const PHONE_DISPLAY = "0555 720 166";
export const PHONE_NUMBER_INTL = "+966555720166";

export const DEFAULT_WHATSAPP_MESSAGE =
  "السلام عليكم، أرغب بالاستفسار عن خدماتكم الهندسية.";

export function whatsappLink(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function serviceWhatsappLink(serviceName: string): string {
  return whatsappLink(
    `السلام عليكم، أرغب بالاستفسار عن خدمة "${serviceName}" لديكم.`
  );
}

export const NAV_LINKS = [
  { href: "#home", label: "الرئيسية" },
  { href: "#about", label: "من نحن" },
  { href: "#services", label: "خدماتنا" },
  { href: "#why-us", label: "لماذا نحن" },
  { href: "#contact", label: "تواصل معنا" },
];

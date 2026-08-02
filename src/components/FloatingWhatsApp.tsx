import { RiWhatsappFill } from "react-icons/ri";
import { whatsappLink } from "@/lib/data";

export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل عبر واتساب"
      className="fixed bottom-6 left-6 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white font-bold px-4 py-3 shadow-card hover:scale-105 transition-transform"
    >
      <RiWhatsappFill className="text-3xl" />
      <span className="hidden sm:inline text-sm">تواصل معنا</span>
    </a>
  );
}

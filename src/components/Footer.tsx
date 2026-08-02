import {
  RiWhatsappFill,
  RiCellphoneLine,
  RiMapPin2Line,
  RiArrowUpLine,
} from "react-icons/ri";
import {
  OFFICE_NAME,
  OFFICE_NAME_SHORT,
  NAV_LINKS,
  whatsappLink,
  WHATSAPP_PHONE_DISPLAY,
  PHONE_DISPLAY,
  OFFICE_LOCATION,
} from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-darker text-white">
      <div className="container-custom py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <div className="flex flex-col leading-tight mb-4">
            <span className="text-2xl font-extrabold">{OFFICE_NAME_SHORT}</span>
            <span className="text-xs text-brass tracking-wide mt-1">
              للإستشارات الهندسية
            </span>
          </div>
          <p className="text-white/60 text-sm leading-relaxed">
            {OFFICE_NAME} — شركة هندسية سعودية معتمدة تقدم حلول تصميم واستشارات
            هندسية شاملة في جازان.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-brass font-bold mb-4">روابط سريعة</h4>
          <ul className="space-y-2.5">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-white/70 hover:text-brass transition-colors text-sm"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-brass font-bold mb-4">خدماتنا</h4>
          <ul className="space-y-2.5 text-sm text-white/70">
            <li>تصميم معماري</li>
            <li>تصميم مدني وإنشائي</li>
            <li>إشراف هندسي وتنفيذ</li>
            <li>تراخيص البناء</li>
            <li>استشارات هندسية عامة</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-brass font-bold mb-4">تواصل معنا</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-center gap-3">
              <RiCellphoneLine className="text-brass shrink-0" />
              <a href="tel:+966555720166" className="hover:text-brass">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <RiWhatsappFill className="text-brass shrink-0" />
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brass"
              >
                {WHATSAPP_PHONE_DISPLAY}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <RiMapPin2Line className="text-brass shrink-0" />
              <span>{OFFICE_LOCATION}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-custom py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/50">
          <p>
            © {year} {OFFICE_NAME}. جميع الحقوق محفوظة.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1 text-brass hover:text-brass-dark"
          >
            العودة للأعلى
            <RiArrowUpLine />
          </a>
        </div>
      </div>
    </footer>
  );
}

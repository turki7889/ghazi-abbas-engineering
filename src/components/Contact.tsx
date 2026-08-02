import {
  RiWhatsappFill,
  RiCellphoneLine,
  RiMapPin2Line,
} from "react-icons/ri";
import SectionTitle from "@/components/SectionTitle";
import {
  whatsappLink,
  WHATSAPP_PHONE_DISPLAY,
  PHONE_DISPLAY,
  PHONE_NUMBER_INTL,
  OFFICE_LOCATION,
} from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-navy bg-blueprint">
      <div className="container-custom">
        <SectionTitle
          light
          eyebrow="تواصل معنا"
          title="سجّل استفسارك أو اطلب خدمتنا"
          description="فريقنا جاهز للرد على استفساراتك وتقديم الاستشارة المناسبة — راسلنا الآن."
        />

        <div className="grid lg:grid-cols-5 gap-8 items-stretch">
          {/* Big WhatsApp CTA */}
          <div className="lg:col-span-3 rounded-3xl bg-gradient-to-br from-navy-darker to-navy-dark border border-white/10 p-8 sm:p-12 flex flex-col justify-center items-center text-center shadow-soft">
            <span className="h-20 w-20 rounded-full bg-[#25D366] text-white flex items-center justify-center mb-6 shadow-card">
              <RiWhatsappFill className="text-5xl" />
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white mb-3">
              راسلنا مباشرة عبر واتساب
            </h3>
            <p className="text-steel-light mb-8 max-w-md leading-relaxed">
              للرد السريع على استفساراتك، أو طلب عرض سعر، أو حجز استشارة —
              اضغط الزر وسيكون فريقنا جاهزاً لك فوراً.
            </p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-[#25D366] hover:brightness-110 text-white font-extrabold px-10 py-5 text-xl transition-all shadow-card"
            >
              <RiWhatsappFill className="text-3xl" />
              تواصل عبر واتساب
            </a>
            <span className="mt-5 text-brass font-bold text-lg">
              {WHATSAPP_PHONE_DISPLAY}
            </span>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {[
              {
                icon: RiWhatsappFill,
                label: "واتساب",
                value: WHATSAPP_PHONE_DISPLAY,
                href: whatsappLink(),
              },
              {
                icon: RiCellphoneLine,
                label: "جوال",
                value: PHONE_DISPLAY,
                href: `tel:${PHONE_NUMBER_INTL}`,
              },
              {
                icon: RiMapPin2Line,
                label: "الموقع",
                value: OFFICE_LOCATION,
              },
            ].map((c) => (
              <div
                key={c.label}
                className="rounded-2xl bg-white/5 border border-white/10 p-6 flex items-center gap-5 hover:border-brass/40 transition-colors"
              >
                <span className="h-14 w-14 shrink-0 rounded-2xl bg-brass/15 text-brass flex items-center justify-center">
                  <c.icon className="text-3xl" />
                </span>
                <div>
                  <div className="text-white/60 text-sm">{c.label}</div>
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="text-white font-bold hover:text-brass transition-colors"
                    >
                      {c.value}
                    </a>
                  ) : (
                    <div className="text-white font-bold">{c.value}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

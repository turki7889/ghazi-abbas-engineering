import { RiWhatsappFill } from "react-icons/ri";
import { RiArrowDownSLine } from "react-icons/ri";
import { whatsappLink, OFFICE_LOCATION } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-navy-dark bg-blueprint overflow-hidden"
    >
      {/* Decorative architectural accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-brass/10 blur-3xl" />
        <div className="absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-steel/20 blur-3xl" />
        {/* Thin drawing lines */}
        <div className="absolute right-8 top-24 h-px w-40 bg-brass/40" />
        <div className="absolute left-8 bottom-32 h-px w-52 bg-brass/30" />
        <div className="absolute right-16 bottom-24 rotate-90 h-px w-32 bg-steel/40" />
      </div>

      <div className="container-custom relative z-10 pt-28 pb-20 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-brass/40 bg-brass/10 px-4 py-1.5 text-brass text-sm font-semibold mb-8">
          <span className="h-2 w-2 rounded-full bg-brass animate-pulse" />
          {OFFICE_LOCATION}
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight text-white mb-6">
          نحوِّل <span className="text-gradient-brass">رؤيتك</span> إلى
          <br className="hidden sm:block" />
          واقعٍ معماري مُتقن
        </h1>

        <p className="max-w-2xl mx-auto text-steel-light text-lg leading-relaxed mb-10">
          مكتب غازي عباس للإستشارات الهندسية — شركة سعودية معتمدة تقدّم حلول
          تصميم واستشارات هندسية شاملة ومتطورة وفق أحدث معايير الجودة
          والاستدامة.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brass hover:bg-brass-dark text-navy-dark font-bold px-8 py-4 text-lg transition-colors shadow-card w-full sm:w-auto justify-center"
          >
            <RiWhatsappFill className="text-2xl" />
            تواصل عبر واتساب
          </a>
          <a
            href="#services"
            className="inline-flex items-center gap-2 rounded-full border-2 border-white/25 hover:border-brass hover:text-brass text-white font-bold px-8 py-4 text-lg transition-colors w-full sm:w-auto justify-center"
          >
            استكشف خدماتنا
            <RiArrowDownSLine className="text-2xl" />
          </a>
        </div>

        {/* Stats strip */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {[
            { num: "+10", label: "سنوات خبرة" },
            { num: "+120", label: "مشروع منجز" },
            { num: "7", label: "تخصصات هندسية" },
            { num: "100%", label: "الالتزام بالجودة" },
          ].map((s) => (
            <div
              key={s.label}
              className="border-t border-white/15 pt-4 text-center"
            >
              <div className="text-2xl font-extrabold text-brass">
                {s.num}
              </div>
              <div className="text-sm text-white/70 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

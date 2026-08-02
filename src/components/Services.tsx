import {
  RiHome4Line,
  RiBuildingLine,
  RiTeamLine,
  RiFileList3Line,
  RiLineChartLine,
  RiPlantLine,
  RiLightbulbFlashLine,
  RiWhatsappFill,
  RiArrowLeftLine,
} from "react-icons/ri";
import SectionTitle from "@/components/SectionTitle";
import { serviceWhatsappLink } from "@/lib/data";

const SERVICES = [
  {
    icon: RiHome4Line,
    title: "تصميم معماري",
    desc: "مخططات وتصاميم حديثة تدمج الجمالية بالوظيفة وفق أحدث الاتجاهات المعمارية.",
  },
  {
    icon: RiBuildingLine,
    title: "تصميم مدني وإنشائي",
    desc: "هياكل وحسابات إنشائية دقيقة تضمن السلامة والمتانة لمشاريعك.",
  },
  {
    icon: RiTeamLine,
    title: "إشراف هندسي وتنفيذ",
    desc: "متابعة المشاريع ميدانياً لضمان التنفيذ وفق المواصفات والجداول الزمنية.",
  },
  {
    icon: RiFileList3Line,
    title: "تراخيص البناء",
    desc: "إصدار رخص واستخراج تأشيرات البناء بإجراءات سلسة ومعتمدة.",
  },
  {
    icon: RiLineChartLine,
    title: "دراسات الجدوى الهندسية",
    desc: "تقييم وتخطيط احترافي لمشاريعك لضمان العائد والجدوى الاقتصادية.",
  },
  {
    icon: RiPlantLine,
    title: "تنسيق المواقع والتصميم الخارجي",
    desc: "تصميم واجهات وحدائق تمنح مشروعك حضوراً مميزاً وتكاملًا مع المحيط.",
  },
  {
    icon: RiLightbulbFlashLine,
    title: "استشارات هندسية عامة",
    desc: "حلول واستشارات متكاملة تغطي احتياجاتك الهندسية من الفكرة إلى التنفيذ.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-navy-dark bg-blueprint">
      <div className="container-custom">
        <SectionTitle
          light
          eyebrow="خدماتنا"
          title="خدمات هندسية شاملة ومتكاملة"
          description="سبع تخصصات هندسية تغطي كامل دورة حياة مشروعك — من الفكرة إلى التسليم."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="group relative rounded-3xl bg-navy/70 border border-white/10 backdrop-blur-sm p-7 hover:border-brass/50 hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
            >
              <span className="h-14 w-14 rounded-2xl bg-brass/15 text-brass flex items-center justify-center mb-5 group-hover:bg-brass group-hover:text-navy-dark transition-colors">
                <s.icon className="text-3xl" />
              </span>
              <h3 className="text-xl font-extrabold text-white mb-3">
                {s.title}
              </h3>
              <p className="text-steel-light leading-relaxed text-sm mb-6 flex-1">
                {s.desc}
              </p>
              <a
                href={serviceWhatsappLink(s.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-brass font-bold text-sm hover:text-brass-dark transition-colors"
              >
                <RiWhatsappFill className="text-lg" />
                استفسر
                <RiArrowLeftLine className="group-hover:-translate-x-1 transition-transform" />
              </a>
            </div>
          ))}

          {/* CTA card fills the 7th grid slot */}
          <div className="rounded-3xl bg-gradient-to-br from-brass to-brass-dark p-7 text-navy-dark flex flex-col justify-center shadow-card">
            <h3 className="text-2xl font-extrabold mb-3">
              تحتاج خدمة مخصصة؟
            </h3>
            <p className="leading-relaxed mb-6 text-navy-dark/80">
              تحدّث معنا مباشرة وسنقدّم لك استشارة مناسبة لاحتياج مشروعك.
            </p>
            <a
              href={serviceWhatsappLink("استشارة هندسية مخصصة")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-navy text-white font-bold px-5 py-3 hover:bg-navy-dark transition-colors"
            >
              <RiWhatsappFill className="text-xl" />
              تواصل الآن
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

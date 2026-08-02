import {
  RiAwardLine,
  RiShieldCheckLine,
  RiLeafLine,
  RiTeamLine,
} from "react-icons/ri";
import SectionTitle from "@/components/SectionTitle";

const FEATURES = [
  {
    icon: RiAwardLine,
    title: "الجودة",
    desc: "نلتزم بأعلى معايير الجودة في كل مرحلة من مراحل العمل لنضمن نتائج تدوم.",
  },
  {
    icon: RiShieldCheckLine,
    title: "الاعتماد",
    desc: "شركة سعودية معتمدة بتراخيص رسمية، توفر لك الثقة والأمان في التعامل.",
  },
  {
    icon: RiLeafLine,
    title: "الاستدامة",
    desc: "نطبّق أحدث معايير التصميم والاستدامة لبناء مستقبل أكثر كفاءة ووعياً.",
  },
  {
    icon: RiTeamLine,
    title: "الفريق المؤهل",
    desc: "فريق هندسي بخبرات طويلة في مختلف التخصصات، جاهز لتحقيق رؤيتك.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-cream bg-blueprint-navy">
      <div className="container-custom">
        <SectionTitle
          eyebrow="لماذا نحن"
          title="لماذا تختار مكتب غازي عباس؟"
          description="أربع ركائز تجعل منّا الشريك الهندسي المثالي لمشروعك."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="group text-center rounded-3xl bg-white border border-navy/5 p-8 shadow-soft hover:border-brass/40 hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="inline-flex h-16 w-16 rounded-2xl bg-navy text-white items-center justify-center mb-5 group-hover:bg-brass group-hover:text-navy-dark transition-colors">
                <f.icon className="text-3xl" />
              </div>
              <h3 className="text-xl font-extrabold text-navy mb-3">
                {f.title}
              </h3>
              <p className="text-steel leading-relaxed text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

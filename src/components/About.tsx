import { RiEyeLine, RiMessage2Line, RiBuilding2Line } from "react-icons/ri";
import SectionTitle from "@/components/SectionTitle";

const ABOUT_TEXT =
  "شركة هندسية سعودية معتمدة، متخصصة في تقديم حلول تصميم واستشارات هندسية شاملة ومتطورة. نمتلك فريقًا مؤهلاً بخبرات طويلة في مختلف التخصصات الهندسية، ونلتزم بأحدث معايير التصميم والاستدامة، لنكون الشريك المثالي للعملاء الباحثين عن الجودة والدقة والموثوقية.";

export default function About() {
  return (
    <section id="about" className="py-24 bg-ivory bg-blueprint-navy">
      <div className="container-custom">
        <SectionTitle
          eyebrow="من نحن"
          title="شريكك الهندسي الموثوق"
          description="نبني علاقات دائمة مبنية على الدقة والاحترافية."
        />

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          <div className="lg:col-span-3">
            <div className="relative rounded-3xl bg-white p-8 sm:p-10 shadow-soft border border-navy/5">
              <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-3xl bg-navy/5" />
              <RiBuilding2Line className="text-brass text-5xl mb-6" />
              <p className="text-lg leading-loose text-navy-dark/85">
                {ABOUT_TEXT}
              </p>
              <div className="mt-8 h-px bg-navy/10" />
              <p className="mt-6 text-steel font-semibold">
                مكتب غازي عباس للإستشارات الهندسية ·{" "}
                <span className="text-brass-dark">
                  شركة غازي محمد عباس للاستشارات الهندسية
                </span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-2 grid gap-6">
            <div className="rounded-3xl bg-navy text-white p-8 shadow-soft">
              <div className="flex items-center gap-4 mb-4">
                <span className="h-12 w-12 rounded-2xl bg-brass/20 text-brass flex items-center justify-center">
                  <RiEyeLine className="text-2xl" />
                </span>
                <h3 className="text-xl font-extrabold">رؤيتنا</h3>
              </div>
              <p className="text-white/80 leading-relaxed">
                أن نكون من الرواد في مجال الاستشارات الهندسية في المملكة
                العربية السعودية
              </p>
            </div>

            <div className="rounded-3xl bg-cream border border-navy/5 p-8 shadow-soft">
              <div className="flex items-center gap-4 mb-4">
                <span className="h-12 w-12 rounded-2xl bg-brass/15 text-brass-dark flex items-center justify-center">
                  <RiMessage2Line className="text-2xl" />
                </span>
                <h3 className="text-xl font-extrabold text-navy">رسالتنا</h3>
              </div>
              <p className="text-steel leading-relaxed">
                نصنع الفارق عبر تقديم خدمات هندسية متقدمة وحلول مبتكرة
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

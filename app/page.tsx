import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "DOKA Matbaa Reklam Promosyon | Bursa",
  description:
    "Bursa'nın güvenilir matbaa, reklam ve promosyon firması. Kartvizit, broşür, davetiye, ıslak mendil ve daha fazlası.",
};

const services = [
  {
    icon: "🖨️",
    title: "Matbaa",
    desc: "Kartvizit, broşür, katalog, zarf ve tüm basılı materyaller.",
    href: "/magaza",
  },
  {
    icon: "📢",
    title: "Reklam",
    desc: "Vinil afiş, pankart baskısı ve dış mekan reklam çözümleri.",
    href: "/magaza",
  },
  {
    icon: "🎁",
    title: "Promosyon",
    desc: "Kurumsal kimliğinizi yansıtan özel promosyon ürünleri.",
    href: "/magaza",
  },
  {
    icon: "⚠️",
    title: "Uyarı Levhaları",
    desc: "İSG standartlarına uygun uyarı ve yönlendirme levhaları.",
    href: "/magaza",
  },
  {
    icon: "🧻",
    title: "Islak Mendil",
    desc: "Logolu, kurumsal ıslak mendil üretimi ve tasarımı.",
    href: "/magaza",
  },
  {
    icon: "🌿",
    title: "Oto Kokusu",
    desc: "Firmanızı her araçta tanıtan özel tasarım oto kokuları.",
    href: "/magaza",
  },
  {
    icon: "📱",
    title: "Dijital Katalog",
    desc: "İnteraktif e-katalog ve dijital tanıtım materyalleri.",
    href: "/magaza",
  },
  {
    icon: "💌",
    title: "Davetiye",
    desc: "Düğün, nişan, sünnet ve özel gün davetiyeleri.",
    href: "/davetiye",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-gray-light border-b border-brand-gray-mid">
        <div className="container-custom section-padding flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-red mb-3">
              Bursa · Osmangazi
            </p>
            <h1 className="font-heading text-4xl font-bold text-brand-dark leading-tight md:text-5xl">
              Firmanız için ne<br />
              gerekiyorsa. <span className="text-brand-red">Burada!</span>
            </h1>
            <p className="mt-4 text-base text-brand-gray leading-relaxed">
              Matbaa, reklam ve promosyon alanlarında Bursa'nın güvenilir
              çözüm ortağı. Tasarımdan baskıya, promosyondan davetiyelere.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/magaza" className="btn-primary">
                Hizmetleri İncele
              </Link>
              <Link href="/iletisim" className="btn-outline">
                İletişime Geç
              </Link>
            </div>
          </div>
          <div className="flex flex-col gap-2 text-sm text-brand-gray">
            <a href="tel:02243340477" className="flex items-center gap-2 hover:text-brand-red transition-colors">
              <span className="text-brand-red">📞</span> 0224 334 04 77
            </a>
            <a href="tel:905353215878" className="flex items-center gap-2 hover:text-brand-red transition-colors">
              <span className="text-brand-red">📱</span> 0535 321 58 78
            </a>
          </div>
        </div>
      </section>

      {/* Hizmetler */}
      <section className="section-padding">
        <div className="container-custom">
          <h2 className="font-heading text-3xl font-bold text-brand-dark mb-2">
            Hizmetlerimiz
          </h2>
          <p className="text-brand-gray mb-10">
            İhtiyacınız olan her şey tek bir çatı altında.
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {services.map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className="group border border-brand-gray-mid p-5 transition-all hover:border-brand-red hover:shadow-sm"
              >
                <span className="text-3xl">{s.icon}</span>
                <h3 className="mt-3 font-heading text-lg font-semibold text-brand-dark group-hover:text-brand-red transition-colors">
                  {s.title}
                </h3>
                <p className="mt-1 text-xs text-brand-gray leading-relaxed">
                  {s.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Davetiye CTA */}
      <section className="bg-brand-red text-white section-padding">
        <div className="container-custom flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-heading text-3xl font-bold mb-2">
              Bursa'nın Davetiyecisi
            </h2>
            <p className="text-white/80 max-w-lg">
              Düğün, nişan, kına ve sünnet davetiyeleri için özel tasarımlar ve
              kaliteli baskı. Özel gününüzü unutulmaz kılalım.
            </p>
          </div>
          <Link
            href="/davetiye"
            className="inline-flex items-center gap-2 bg-white text-brand-red px-6 py-3 font-semibold transition-opacity hover:opacity-90 whitespace-nowrap"
          >
            Davetiyeleri İncele →
          </Link>
        </div>
      </section>

      {/* Sipariş vermek kolay */}
      <section className="section-padding bg-brand-gray-light">
        <div className="container-custom text-center">
          <h2 className="font-heading text-3xl font-bold text-brand-dark mb-2">
            Sipariş vermek kolay
          </h2>
          <p className="text-brand-gray mb-10">
            Formu doldurun, sizi arayalım.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/siparis/matbaa" className="btn-outline">
              Matbaa Siparişi
            </Link>
            <Link href="/siparis/davetiye" className="btn-outline">
              Davetiye Siparişi
            </Link>
            <Link href="/siparis/kase" className="btn-outline">
              Kaşe / Mühür Siparişi
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

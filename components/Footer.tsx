import Link from "next/link";

const footerLinks = [
  {
    title: "Hizmetler",
    links: [
      { label: "Matbaa", href: "/magaza" },
      { label: "Reklam", href: "/magaza" },
      { label: "Promosyon", href: "/magaza" },
      { label: "Davetiye", href: "/davetiye" },
      { label: "Uyarı Levhaları", href: "/magaza" },
    ],
  },
  {
    title: "Sipariş",
    links: [
      { label: "Matbaa Sipariş Formu", href: "/siparis/matbaa" },
      { label: "Davetiye Sipariş Formu", href: "/siparis/davetiye" },
      { label: "Kaşe – Mühür Siparişi", href: "/siparis/kase" },
    ],
  },
  {
    title: "Kurumsal",
    links: [
      { label: "Bizi Tanıyın", href: "/bizi-taniyin" },
      { label: "Referanslarımız", href: "/referanslarimiz" },
      { label: "İletişim", href: "/iletisim" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Marka */}
          <div>
            <h2 className="font-heading text-3xl font-bold text-brand-red mb-3">
              DOKA
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Matbaa · Reklam · Promosyon
            </p>
            <address className="not-italic text-sm text-gray-400 leading-relaxed">
              Emek Zekai Gümüşdiş Mahallesi<br />
              7. Oğuz Sk. No: 14/A<br />
              Osmangazi / Bursa
            </address>
            <div className="mt-4 space-y-1">
              <a
                href="tel:02243340477"
                className="block text-sm text-gray-300 hover:text-brand-red transition-colors"
              >
                0224 334 04 77
              </a>
              <a
                href="tel:905353215878"
                className="block text-sm text-gray-300 hover:text-brand-red transition-colors"
              >
                0535 321 58 78
              </a>
            </div>
          </div>

          {/* Link grupları */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4">
                {group.title}
              </h3>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} dokareklam.com — Tüm hakları saklıdır.
          </p>
          <a
            href="https://maps.app.goo.gl/GnQ6cmjkvsXb7ZxY7"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-gray-600 hover:text-brand-red transition-colors"
          >
            Konuma git →
          </a>
        </div>
      </div>
    </footer>
  );
}

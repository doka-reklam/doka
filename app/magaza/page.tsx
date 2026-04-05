import type { Metadata } from "next";

export const metadata: Metadata = { title: "Mağaza" };

export default function MagazaPage() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <h1 className="font-heading text-4xl font-bold text-brand-dark mb-4">Mağaza</h1>
        <p className="text-brand-gray">Ürünler yakında burada listelenecek.</p>
      </div>
    </section>
  );
}

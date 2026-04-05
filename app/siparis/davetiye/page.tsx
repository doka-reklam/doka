import type { Metadata } from "next";

export const metadata: Metadata = { title: "Davetiye Sipariş Formu" };

export default function DavetiyeSiparisPage() {
  return (
    <section className="section-padding">
      <div className="container-custom max-w-2xl">
        <h1 className="font-heading text-4xl font-bold text-brand-dark mb-4">Davetiye Sipariş Formu</h1>
        <p className="text-brand-gray">Form yakında burada olacak.</p>
      </div>
    </section>
  );
}

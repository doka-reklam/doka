import type { Metadata } from "next";

export const metadata: Metadata = { title: "Referanslarımız" };

export default function ReferanslarPage() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <h1 className="font-heading text-4xl font-bold text-brand-dark mb-4">Referanslarımız</h1>
        <p className="text-brand-gray">Referanslarımız yakında burada yayınlanacak.</p>
      </div>
    </section>
  );
}

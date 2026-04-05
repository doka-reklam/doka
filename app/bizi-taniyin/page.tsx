// app/bizi-taniyin/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Bizi Tanıyın" };

export default function BiziTaniyin() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <h1 className="font-heading text-4xl font-bold text-brand-dark mb-4">Bizi Tanıyın</h1>
        <p className="text-brand-gray">Bu sayfa yakında tamamlanacak.</p>
      </div>
    </section>
  );
}

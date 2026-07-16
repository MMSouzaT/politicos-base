import { FaqItem } from "@/data/faq";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { FaqAccordion } from "./FaqAccordion";
import { JsonLd } from "./JsonLd";

export function FaqSection({
  eyebrow = "Perguntas frequentes",
  title,
  description,
  items,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  items: FaqItem[];
}) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.pergunta,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.resposta,
      },
    })),
  };

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} align="center" />
        <div className="mx-auto mt-10 max-w-3xl">
          <FaqAccordion items={items} />
        </div>
      </Container>
      <JsonLd data={faqJsonLd} />
    </section>
  );
}

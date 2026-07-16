type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

// Renderiza structured data (schema.org) com segurança, sem permitir
// injeção de HTML — os dados vêm sempre de arquivos internos do projeto.
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

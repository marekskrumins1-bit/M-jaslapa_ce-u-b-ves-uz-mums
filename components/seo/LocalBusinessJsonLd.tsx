import { buildLocalBusinessJsonLd } from "@/lib/seo/json-ld";

export function LocalBusinessJsonLd() {
  const data = buildLocalBusinessJsonLd();

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

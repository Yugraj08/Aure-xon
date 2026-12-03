interface JsonLdProps {
  data: Record<string, unknown>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      // Serializing structured data cleanly for search engine crawlers
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

/** Render Schema.org JSON-LD safely in a server component. */
export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

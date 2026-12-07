/**
 * Renders JSON-LD structured data as a native <script> tag (per Next.js JSON-LD guide).
 * `<` is escaped to prevent breaking out of the script element.
 */
export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/**
 * Lazy-loaded Google Maps embed of the USA headquarters. Uses the standard
 * no-API-key maps embed with loading="lazy" so it never blocks initial render.
 */
export default function MapEmbed({
  className = "",
  title = "Jupiter Research Services — Edison, NJ",
}: {
  className?: string;
  title?: string;
}) {
  const query = encodeURIComponent("3 Kellogg Ct, Unit 10, Edison, NJ 08831");
  return (
    <div
      className={`overflow-hidden rounded-[24px] border border-line ${className}`}
    >
      <iframe
        title={title}
        src={`https://www.google.com/maps?q=${query}&output=embed`}
        width="100%"
        height="100%"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-full min-h-[300px] w-full border-0"
      />
    </div>
  );
}

export default function StatCard({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="flex flex-col gap-2 rounded-3xl border border-line bg-white/70 p-6 text-center backdrop-blur-sm transition-all duration-500 ease-smooth hover:border-champagne/50 hover:shadow-card">
      <span className="font-serif text-4xl font-medium text-forest sm:text-5xl">
        {value}
      </span>
      <span className="text-[13px] leading-snug text-muted">{label}</span>
    </div>
  );
}

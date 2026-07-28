import AnimatedSection from "./AnimatedSection";
import StatCard from "./StatCard";
import { stats } from "@/data/siteData";

export default function StatsBand() {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat, i) => (
        <AnimatedSection key={stat.label} delay={i * 0.08}>
          <StatCard value={stat.value} label={stat.label} />
        </AnimatedSection>
      ))}
    </div>
  );
}

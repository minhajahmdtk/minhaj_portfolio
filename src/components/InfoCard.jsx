import { cardReveal } from "../animations.js";

export default function InfoCard({ children, className = "" }) {
  return (
    <div className={`${cardReveal} ${className}`}>
      <article className="group h-full rounded-[15px] border border-white/15 bg-[#11151a]/80 p-5 text-white/90 shadow-sm backdrop-blur-sm transition duration-300 hover:bg-black/90 hover:text-white hover:shadow-card-hover motion-safe:hover:-translate-y-2.5 motion-safe:hover:scale-[1.03] sm:p-6">
        {children}
      </article>
    </div>
  );
}

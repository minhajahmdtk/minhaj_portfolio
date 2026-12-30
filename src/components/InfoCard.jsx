import { cardReveal } from "../animations.js";

export default function InfoCard({ children, className = "" }) {
  return (
    <div className={`${cardReveal} ${className}`}>
      <article className="group h-full rounded-[15px] border border-black/18 bg-white/12 p-5 text-black shadow-sm transition duration-300 hover:bg-black hover:text-[#e1dede] hover:shadow-card-hover motion-safe:hover:-translate-y-2.5 motion-safe:hover:scale-[1.03] sm:p-6">
        {children}
      </article>
    </div>
  );
}

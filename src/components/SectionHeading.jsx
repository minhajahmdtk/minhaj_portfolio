import { imageReveal } from "../animations.js";

export default function SectionHeading({ children, animation = imageReveal }) {
  return (
    <div className="mb-[50px] text-center">
      <h2 className={`mb-2 text-heading font-bold tracking-[0.5px] ${animation}`}>{children}</h2>
    </div>
  );
}

import { useEffect, useState } from "react";
import { BackgroundBeams } from "./ui/background-beams.jsx";

export default function SiteBackground() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const regions = document.querySelectorAll("[data-background-content], #footer");
    const visibleRegions = new Set();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.0001) visibleRegions.add(entry.target);
        else visibleRegions.delete(entry.target);
      }
      setVisible(visibleRegions.size > 0);
    }, { threshold: [0, 0.0001] });
    regions.forEach(region => observer.observe(region));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 bg-black antialiased" aria-hidden="true" data-site-background="background-beams">
      {visible && <BackgroundBeams />}
    </div>
  );
}

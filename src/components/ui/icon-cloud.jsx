import { useEffect, useMemo, useRef, useState } from "react";

const goldenAngle = Math.PI * (3 - Math.sqrt(5));

export function IconCloud({ items }) {
  const cloudRef = useRef(null);
  const itemRefs = useRef([]);
  const rotation = useRef({ x: 0.2, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const points = useMemo(() => items.map((_, index) => {
    const y = 1 - (2 * (index + 0.5)) / items.length;
    const radius = Math.sqrt(1 - y * y);
    const angle = goldenAngle * index;
    return { x: Math.cos(angle) * radius, y, z: Math.sin(angle) * radius };
  }), [items]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReducedMotion(preference.matches);
    preference.addEventListener("change", onChange);
    return () => preference.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const cloud = cloudRef.current;
    const elements = itemRefs.current.slice(0, items.length);
    let size = cloud.getBoundingClientRect().width;
    let frameId = 0;
    let lastTime = 0;
    let visible = false;
    const speed = { x: 0.12, y: 0.24 };
    const targetSpeed = { ...speed };

    function draw() {
      const radius = Math.max(0, Math.min(size * 0.35, (size - 112) / 2));
      const sinX = Math.sin(rotation.current.x);
      const cosX = Math.cos(rotation.current.x);
      const sinY = Math.sin(rotation.current.y);
      const cosY = Math.cos(rotation.current.y);

      points.forEach((point, index) => {
        const element = elements[index];
        if (!element) return;

        const x = point.x * cosY + point.z * sinY;
        const rotatedZ = point.z * cosY - point.x * sinY;
        const y = point.y * cosX - rotatedZ * sinX;
        const z = point.y * sinX + rotatedZ * cosX;
        const depth = (z + 1) / 2;
        const perspective = 1 + z * 0.12;
        const scale = 0.78 + depth * 0.4;

        element.style.transform = `translate3d(${x * radius * perspective}px, ${y * radius * perspective}px, 0) translate(-50%, -50%) scale(${scale})`;
        element.style.opacity = String(0.38 + depth * 0.62);
        element.style.zIndex = String(Math.round(depth * 100));
      });
    }

    function shouldAnimate() {
      return visible && !document.hidden;
    }

    function animate(time) {
      frameId = 0;
      if (!shouldAnimate()) return;

      const delta = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 0;
      lastTime = time;
      const easing = 1 - Math.exp(-delta * 5);
      speed.x += (targetSpeed.x - speed.x) * easing;
      speed.y += (targetSpeed.y - speed.y) * easing;
      rotation.current.x += speed.x * delta;
      rotation.current.y += speed.y * delta;
      draw();
      frameId = window.requestAnimationFrame(animate);
    }

    function syncAnimation() {
      if (!shouldAnimate()) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
        lastTime = 0;
      } else if (!frameId) {
        lastTime = 0;
        frameId = window.requestAnimationFrame(animate);
      }
    }

    function onPointerMove(event) {
      if (event.pointerType !== "mouse") return;
      const bounds = cloud.getBoundingClientRect();
      targetSpeed.x = 0.12 - ((event.clientY - bounds.top) / bounds.height - 0.5) * 1.2;
      targetSpeed.y = 0.24 + ((event.clientX - bounds.left) / bounds.width - 0.5) * 1.6;
    }

    function onPointerLeave() {
      targetSpeed.x = 0.12;
      targetSpeed.y = 0.24;
    }

    const resizeObserver = new ResizeObserver(([entry]) => {
      size = entry.contentRect.width;
      draw();
    });
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncAnimation();
    }, { rootMargin: "80px" });

    draw();
    resizeObserver.observe(cloud);
    intersectionObserver.observe(cloud);
    cloud.addEventListener("pointermove", onPointerMove);
    cloud.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", syncAnimation);

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      cloud.removeEventListener("pointermove", onPointerMove);
      cloud.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", syncAnimation);
      elements.forEach((element) => {
        if (!element) return;
        element.style.removeProperty("transform");
        element.style.removeProperty("opacity");
        element.style.removeProperty("z-index");
      });
    };
  }, [items, points, reducedMotion]);

  return (
    <div className="mx-auto w-full max-w-[560px]">
      <div ref={cloudRef} className="relative w-full">
        <ul
          aria-label="Technologies"
          className={reducedMotion
            ? "grid grid-cols-3 gap-x-3 gap-y-8 py-6 sm:grid-cols-4"
            : "relative aspect-square w-full"}
        >
          {items.map(({ id, name, image }, index) => (
            <li
              key={id}
              ref={(element) => { itemRefs.current[index] = element; }}
              className={`flex flex-col items-center gap-2 text-center ${reducedMotion ? "min-w-0" : "absolute top-1/2 left-1/2 w-24 will-change-transform"}`}
            >
              <img src={image} alt="" width="48" height="48" loading="lazy" decoding="async" draggable={false} className="size-9 shrink-0 object-contain sm:size-12" />
              <span className="text-[11px] leading-tight font-semibold sm:text-xs">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

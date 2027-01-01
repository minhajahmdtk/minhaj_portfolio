import { useEffect, useRef, useState } from "react";

const imageSource = "/assets/home-background.jpg";
const duration = 3000;

export default function HeroPhotoBackground() {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const canvasRef = useRef(null);
  const [assembled, setAssembled] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const image = imageRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let particles = [];
    let width = 0;
    let height = 0;
    let frameId = 0;
    let lastTime = 0;
    let elapsed = 0;
    let loaded = false;
    let finished = false;
    let inView = false;
    let animationAvailable = Boolean(context);
    let disposed = false;

    function finish() {
      if (disposed || finished) return;
      finished = true;
      window.cancelAnimationFrame(frameId);
      frameId = 0;
      setAssembled(true);
    }

    function resize() {
      if (!loaded || finished || !context) return;
      const nextWidth = Math.round(container.clientWidth);
      const nextHeight = Math.round(container.clientHeight);
      if (!nextWidth || !nextHeight || (width === nextWidth && height === nextHeight)) return;
      width = nextWidth;
      height = nextHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const budget = width < 768 ? 2800 : 6500;
      const spacing = Math.max(8, Math.sqrt((width * height) / budget));
      const columns = Math.max(1, Math.floor(width / spacing));
      const rows = Math.max(1, Math.floor(height / spacing));
      const sample = document.createElement("canvas");
      sample.width = columns;
      sample.height = rows;
      const sampler = sample.getContext("2d", { willReadFrequently: true });
      if (!sampler) {
        animationAvailable = false;
        finish();
        return;
      }

      // Sample the same centered cover crop as the final photograph.
      const cover = Math.max(width / image.naturalWidth, height / image.naturalHeight) * 1.04;
      const imageWidth = image.naturalWidth * cover;
      const imageHeight = image.naturalHeight * cover;
      sampler.drawImage(
        image,
        ((width - imageWidth) / 2 / width) * columns,
        ((height - imageHeight) / 2 / height) * rows,
        (imageWidth / width) * columns,
        (imageHeight / height) * rows,
      );
      let pixels;
      try {
        pixels = sampler.getImageData(0, 0, columns, rows).data;
      } catch {
        animationAvailable = false;
        finish();
        return;
      }

      const cellWidth = width / columns;
      const cellHeight = height / rows;
      particles = [];
      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
          const index = (row * columns + column) * 4;
          const angle = Math.random() * Math.PI * 2;
          const distance = Math.max(width, height) * (0.2 + Math.random() * 0.65);
          particles.push({
            x: (column + 0.5) * cellWidth,
            y: (row + 0.5) * cellHeight,
            startX: width / 2 + Math.cos(angle) * distance,
            startY: height / 2 + Math.sin(angle) * distance,
            delay: Math.random() * 0.3,
            bend: (Math.random() - 0.5) * 150,
            radius: Math.max(cellWidth, cellHeight) * 0.72,
            color: `rgb(${pixels[index]} ${pixels[index + 1]} ${pixels[index + 2]})`,
          });
        }
      }
    }

    function animate(time) {
      frameId = 0;
      if (disposed || finished || !inView || document.hidden) return;
      if (lastTime) elapsed += Math.min(time - lastTime, 64);
      lastTime = time;
      const progress = Math.min(elapsed / duration, 1);
      context.clearRect(0, 0, width, height);

      for (const particle of particles) {
        const local = Math.max(0, Math.min(1, (progress - particle.delay) / (1 - particle.delay)));
        const ease = 1 - Math.pow(1 - local, 3);
        const arc = Math.sin(local * Math.PI) * (1 - local) * particle.bend;
        const x = particle.startX + (particle.x - particle.startX) * ease + arc;
        const y = particle.startY + (particle.y - particle.startY) * ease - arc;
        const radius = 1.2 + (particle.radius - 1.2) * ease;
        context.globalAlpha = 0.35 + ease * 0.65;
        context.fillStyle = particle.color;
        context.beginPath();
        context.arc(x, y, radius, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;

      if (progress >= 1) {
        finish();
      } else {
        frameId = window.requestAnimationFrame(animate);
      }
    }

    function syncAnimation() {
      if (disposed || finished || !loaded) return;
      if (!inView || document.hidden) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
        lastTime = 0;
      } else if (!frameId) {
        lastTime = 0;
        frameId = window.requestAnimationFrame(animate);
      }
    }

    function start() {
      if (disposed || loaded) return;
      loaded = true;
      if (preference.matches || !animationAvailable) {
        finish();
        return;
      }
      resize();
      syncAnimation();
    }

    function rewind() {
      if (!loaded || !animationAvailable || preference.matches) return;
      finished = false;
      elapsed = 0;
      lastTime = 0;
      setAssembled(false);
      resize();
      context.clearRect(0, 0, width, height);
    }

    function onPreferenceChange() {
      if (preference.matches) finish();
    }

    const resizeObserver = new ResizeObserver(resize);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      const wasInView = inView;
      inView = entry.isIntersecting && entry.intersectionRatio >= 0.15;
      if (wasInView && !inView) rewind();
      syncAnimation();
    }, { threshold: [0, 0.15] });
    resizeObserver.observe(container);
    intersectionObserver.observe(container);
    image.addEventListener("load", start);
    image.addEventListener("error", finish);
    preference.addEventListener("change", onPreferenceChange);
    document.addEventListener("visibilitychange", syncAnimation);
    if (image.complete && image.naturalWidth) start();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      image.removeEventListener("load", start);
      image.removeEventListener("error", finish);
      preference.removeEventListener("change", onPreferenceChange);
      document.removeEventListener("visibilitychange", syncAnimation);
    };
  }, []);

  return (
    <div ref={containerRef} className="hero-photo-background" aria-hidden="true" data-state={assembled ? "complete" : "assembling"}>
      <img ref={imageRef} src={imageSource} alt="" decoding="async" fetchpriority="high" className="hero-photo-image" />
      <canvas ref={canvasRef} className="hero-photo-particles" />
      <div className="hero-photo-veil" />
    </div>
  );
}

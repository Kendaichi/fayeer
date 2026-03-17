import { useEffect, useRef } from "react";

const FireParticles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const particles: Array<{
      x: number; y: number; size: number; speedY: number; speedX: number;
      opacity: number; hue: number; life: number; maxLife: number;
    }> = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const spawn = () => {
      if (particles.length < 90) {
        const maxLife = 120 + Math.random() * 120;
        particles.push({
          x: Math.random() * canvas.width,
          y: canvas.height + 10,
          size: 2.5 + Math.random() * 4,
          speedY: -(0.5 + Math.random() * 1.5),
          speedX: (Math.random() - 0.5) * 0.5,
          opacity: 0.85 + Math.random() * 0.15,
          hue: 15 + Math.random() * 30,
          life: 0,
          maxLife,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      spawn();
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.life * 0.02) * 0.3;
        const progress = p.life / p.maxLife;
        const currentOpacity = p.opacity * (1 - progress);
        const currentSize = p.size * (1 - progress * 0.5);
        
        ctx.beginPath();
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, currentSize * 2);
        gradient.addColorStop(0, `hsla(${p.hue}, 100%, 60%, ${currentOpacity})`);
        gradient.addColorStop(1, `hsla(${p.hue}, 100%, 40%, 0)`);
        ctx.fillStyle = gradient;
        ctx.arc(p.x, p.y, currentSize * 2, 0, Math.PI * 2);
        ctx.fill();

        if (p.life >= p.maxLife) particles.splice(i, 1);
      }
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};

export default FireParticles;

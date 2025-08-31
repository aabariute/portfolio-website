import { useEffect, useRef } from 'react';
import { useDarkMode } from '../context/useDarkMode';

export default function Canvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const circlesRef = useRef<Circle[]>([]);
  const { isDarkMode } = useDarkMode();

  const colors = isDarkMode
    ? ['#faf68a', '#ffffff', '#faa066']
    : ['#f8aa00', '#008fa5', '#89e12a'];

  type Color = (typeof colors)[number];

  class Circle {
    x: number;
    y: number;
    radius: number;
    phase: number;
    color: Color;

    constructor(x: number, y: number, radius: number) {
      this.x = x;
      this.y = y;
      this.radius = radius;
      this.phase = Math.random() * Math.PI * 2;
      this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    draw(ctx: CanvasRenderingContext2D, t: number): void {
      const period = 5000;
      const opacity =
        0.5 * (1 + Math.sin((2 * Math.PI * t) / period + this.phase));

      ctx.globalAlpha = opacity;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  function init() {
    circlesRef.current = Array.from({ length: 500 }, () => {
      const r = Math.random() * 1.25;
      const x = Math.random() * (window.innerWidth - r * 2) + r;
      const y = Math.random() * (window.innerHeight - r * 2) + r;
      return new Circle(x, y, r);
    });
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    const setSizeAndInit = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    setSizeAndInit();
    window.addEventListener('resize', setSizeAndInit);

    function loop(t: number): void {
      requestAnimationFrame(loop);
      context!.clearRect(0, 0, canvas!.width, canvas!.height);
      circlesRef.current.forEach((circle) => circle.draw(context!, t));
    }
    requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('resize', setSizeAndInit);
    };
  }, [isDarkMode]);

  return (
    <canvas className="pointer-events-none fixed z-0" ref={canvasRef}></canvas>
  );
}

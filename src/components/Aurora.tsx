import { useEffect, useRef } from "react";

export function Aurora() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let w: number, h: number;
        let time = 0;

        const resize = () => {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        };

        const drawAurora = (t: number) => {
            ctx.clearRect(0, 0, w, h);
            
            // Create a deep dark background
            ctx.fillStyle = "rgba(9, 9, 11, 1)";
            ctx.fillRect(0, 0, w, h);

            // Layer multiple Aurora waves
            for (let i = 0; i < 3; i++) {
                const gradient = ctx.createLinearGradient(0, 0, w, h);
                const alpha = 0.15 - i * 0.03;
                
                if (i === 0) {
                    gradient.addColorStop(0, `rgba(139, 92, 246, ${alpha})`); // Violet
                    gradient.addColorStop(1, "rgba(79, 70, 229, 0)");
                } else if (i === 1) {
                    gradient.addColorStop(0, "rgba(79, 70, 229, 0)");
                    gradient.addColorStop(0.5, `rgba(99, 102, 241, ${alpha})`); // Indigo
                    gradient.addColorStop(1, "rgba(79, 70, 229, 0)");
                } else {
                    gradient.addColorStop(0, "rgba(79, 70, 229, 0)");
                    gradient.addColorStop(1, `rgba(167, 139, 250, ${alpha})`); // Purple
                }

                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.moveTo(0, h);

                for (let x = 0; x <= w; x += 10) {
                    const y = Math.sin(x * 0.002 + t * (0.5 + i * 0.2) + i) * (h * 0.2) + (h * 0.5);
                    const noise = Math.sin(x * 0.01 + t * 0.8) * 20;
                    ctx.lineTo(x, y + noise + (i * 50));
                }

                ctx.lineTo(w, h);
                ctx.fill();
            }
        };

        const animate = () => {
            time += 0.01;
            drawAurora(time);
            requestAnimationFrame(animate);
        };

        window.addEventListener("resize", resize);
        resize();
        animate();

        return () => window.removeEventListener("resize", resize);
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 -z-20 pointer-events-none"
        />
    );
}

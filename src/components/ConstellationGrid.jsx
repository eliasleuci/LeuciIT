import React, { useEffect, useRef } from 'react';

/*
 * Blueprint backdrop: a navy gradient under a triangle lattice. The lattice
 * nodes are springs: they shy away from the cursor and settle back, and the
 * lines and a few shaded triangles follow them, so the grid bends around it.
 */

const SIDE = 120; // triangle side, px
const ROW = SIDE * Math.sin(Math.PI / 3);
const LINE = '120, 162, 222';
const NODE = '164, 203, 255';
const ACCENT = '164, 203, 255';

const ConstellationGrid = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d', { alpha: false });
        if (!ctx) return;

        let animationFrameId;
        let width = 0;
        let height = 0;
        let background = '#04152e';

        // Mouse velocity & inertial tracking
        const mouse = {
            x: -1000,
            y: -1000,
            prevX: -1000,
            prevY: -1000,
            vx: 0,
            vy: 0,
            radius: 220,
        };

        let nodes = [];
        let edges = [];
        let shaded = [];

        const initLattice = () => {
            nodes = [];
            const cols = Math.ceil(width / SIDE) + 3;
            const rows = Math.ceil(height / ROW) + 2;

            for (let j = 0; j < rows; j++) {
                for (let i = 0; i < cols; i++) {
                    const x = (i - 1) * SIDE + (j % 2 ? SIDE / 2 : 0);
                    const y = j * ROW;
                    nodes.push({
                        x,
                        y,
                        vx: 0,
                        vy: 0,
                        baseX: x,
                        baseY: y,
                        radius: Math.random() * 0.6 + 1,
                        label: `${(i * 7).toString(16).toUpperCase()}:${(j * 11).toString(16).toUpperCase()}`,
                        pulse: Math.random() * Math.PI * 2,
                    });
                }
            }

            // Lattice neighbours never change, so the edges and triangles are
            // found once from the rest positions.
            const near = (a, b) => Math.hypot(a.baseX - b.baseX, a.baseY - b.baseY) < SIDE * 1.05;
            const adjacent = nodes.map(() => new Set());
            edges = [];
            for (let a = 0; a < nodes.length; a++) {
                for (let b = a + 1; b < nodes.length; b++) {
                    if (near(nodes[a], nodes[b])) {
                        edges.push([a, b]);
                        adjacent[a].add(b);
                        adjacent[b].add(a);
                    }
                }
            }

            // A quarter of the triangles get a faint shade, like a blueprint's hatching.
            shaded = [];
            for (const [a, b] of edges) {
                for (const c of adjacent[a]) {
                    if (c > b && adjacent[b].has(c) && Math.random() < 0.25) {
                        shaded.push({ tri: [a, b, c], alpha: 0.018 + Math.random() * 0.04 });
                    }
                }
            }
        };

        const handleResize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.scale(dpr, dpr);

            // Light comes in from the left, as in a lit blueprint table.
            const gradient = ctx.createLinearGradient(0, 0, width, height * 0.18);
            gradient.addColorStop(0, '#11386b');
            gradient.addColorStop(0.45, '#0b2a52');
            gradient.addColorStop(1, '#04152e');
            background = gradient;

            initLattice();
        };

        const handleMouseMove = (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        };

        const handleMouseLeave = () => {
            mouse.x = -1000;
            mouse.y = -1000;
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseleave', handleMouseLeave);

        let lastTime = performance.now();

        const render = (now) => {
            // Normalize dt across high-refresh displays
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;

            // Mouse velocity calculation
            mouse.vx = (mouse.x - mouse.prevX) / (dt * 1000 || 1);
            mouse.vy = (mouse.y - mouse.prevY) / (dt * 1000 || 1);
            mouse.prevX = mouse.x;
            mouse.prevY = mouse.y;

            const speed = Math.sqrt(mouse.vx * mouse.vx + mouse.vy * mouse.vy);

            ctx.fillStyle = background;
            ctx.fillRect(0, 0, width, height);

            // Node Physics Engine (Hooke's Law Spring-Mass-Damping system)
            const SPRING_K = 18; // Spring stiffness
            const DAMPING = 0.82; // Velocity resistance

            for (let i = 0; i < nodes.length; i++) {
                const n = nodes[i];
                n.pulse += dt * 3;

                // Mouse distance vectors
                const dx = mouse.x - n.x;
                const dy = mouse.y - n.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                // Dynamic shockwave repulsion based on cursor speed
                if (dist < mouse.radius && dist > 0) {
                    const power = (1 - dist / mouse.radius);
                    const force = power * (1500 + speed * 150);
                    const angle = Math.atan2(dy, dx);

                    // Impulse force pushing node away from cursor
                    n.vx -= Math.cos(angle) * force * dt;
                    n.vy -= Math.sin(angle) * force * dt;
                }

                // Calculate restoring force back to home anchor point (baseX, baseY)
                n.vx += (n.baseX - n.x) * SPRING_K * dt;
                n.vy += (n.baseY - n.y) * SPRING_K * dt;

                // Apply Damping
                n.vx *= DAMPING;
                n.vy *= DAMPING;

                // Integrate position
                n.x += n.vx * dt * 60;
                n.y += n.vy * dt * 60;
            }

            // Shaded triangles
            for (const { tri, alpha } of shaded) {
                const [a, b, c] = tri;
                ctx.fillStyle = `rgba(${LINE}, ${alpha})`;
                ctx.beginPath();
                ctx.moveTo(nodes[a].x, nodes[a].y);
                ctx.lineTo(nodes[b].x, nodes[b].y);
                ctx.lineTo(nodes[c].x, nodes[c].y);
                ctx.closePath();
                ctx.fill();
            }

            // Lattice lines, brighter where the cursor bends them
            ctx.lineWidth = 0.8;
            for (const [a, b] of edges) {
                const n = nodes[a];
                const n2 = nodes[b];
                const mx = (n.x + n2.x) / 2 - mouse.x;
                const my = (n.y + n2.y) / 2 - mouse.y;
                const near = Math.max(0, 1 - Math.sqrt(mx * mx + my * my) / mouse.radius);
                ctx.strokeStyle = near > 0
                    ? `rgba(${ACCENT}, ${0.13 + near * 0.3})`
                    : `rgba(${LINE}, 0.13)`;
                ctx.beginPath();
                ctx.moveTo(n.x, n.y);
                ctx.lineTo(n2.x, n2.y);
                ctx.stroke();
            }

            // Render Node Points & Interactive Highlights
            for (let i = 0; i < nodes.length; i++) {
                const n = nodes[i];
                const dx = mouse.x - n.x;
                const dy = mouse.y - n.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                const isNear = dist < mouse.radius;

                // Node base opacity pulse
                const baseAlpha = isNear ? 0.95 : 0.22 + Math.sin(n.pulse) * 0.08;

                ctx.fillStyle = isNear
                    ? `rgba(${ACCENT}, ${baseAlpha})`
                    : `rgba(${NODE}, ${baseAlpha})`;

                const currentRadius = isNear
                    ? n.radius * 2.2
                    : n.radius + Math.sin(n.pulse) * 0.3;

                ctx.beginPath();
                ctx.arc(n.x, n.y, Math.max(0.5, currentRadius), 0, Math.PI * 2);
                ctx.fill();

                // High-tech Spatial Radar Rings on active proximity
                if (dist < 90) {
                    const pulseRing = ((n.pulse * 20) % 30) + 4;
                    const ringAlpha = (1 - pulseRing / 34) * 0.4;

                    ctx.strokeStyle = `rgba(${ACCENT}, ${ringAlpha})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.arc(n.x, n.y, pulseRing, 0, Math.PI * 2);
                    ctx.stroke();
                    ctx.lineWidth = 0.8;

                    // Hex Coordinate Readout
                    ctx.font = '8px ui-monospace, SFMono-Regular, Consolas, monospace';
                    ctx.fillStyle = `rgba(${ACCENT}, 0.85)`;
                    ctx.fillText(n.label, n.x + 10, n.y - 10);
                }
            }

            animationFrameId = requestAnimationFrame(render);
        };

        animationFrameId = requestAnimationFrame(render);

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, []);

    return <canvas ref={canvasRef} className="constellation-grid-canvas" aria-hidden="true" />;
};

export default ConstellationGrid;

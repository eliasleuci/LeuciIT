import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Building2, ShoppingCart, LayoutDashboard, Receipt, CalendarCheck, MessageCircle, Package } from 'lucide-react';

// Every figure is one the site already states elsewhere (hero cards, Diferenciales, FAQ, Contacto).
const STATS = [
    ['99.9%', 'de disponibilidad de infraestructura'],
    ['100%', 'código propio, y es tuyo'],
    ['3 a 6 semanas', 'para tener tu primer MVP'],
    ['< 24 h', 'hábiles de tiempo de respuesta'],
];

// Modules a custom system plugs into, from the services and cases on the page.
const MODULES = [
    [ShoppingCart, 'E-commerce'],
    [LayoutDashboard, 'Dashboards'],
    [Receipt, 'Facturación'],
    [CalendarCheck, 'Turnos'],
    [MessageCircle, 'WhatsApp'],
    [Package, 'Stock'],
];

// Diagram geometry, in viewBox units (640 × 470).
const CARD = { x: 8, y: 205, w: 300, h: 60 };
const TRUNK_Y = CARD.y + CARD.h / 2;
const BUS_X = 420;
const HEX_X = 492;
const HEX_R = 30;
const rowY = (i) => 40 + i * 78;
const hexPoints = (cx, cy, r) => {
    const h = r * 0.866;
    return [[cx - r, cy], [cx - r / 2, cy - h], [cx + r / 2, cy - h], [cx + r, cy], [cx + r / 2, cy + h], [cx - r / 2, cy + h]]
        .map((p) => p.join(','))
        .join(' ');
};
const CYCLE = 4.2; // seconds for one packet to reach a module; packets leave one after another

function HeroDiagram() {
    return (
        <div className="hero-visual">
            <svg
                className="hero-diagram"
                viewBox="0 0 640 470"
                role="img"
                aria-label="Un sistema a medida que conecta e-commerce, dashboards, facturación, turnos, WhatsApp y stock"
            >
                {/* Wiring: card → bus → each module */}
                <path className="hd-bus" d={`M${BUS_X} ${rowY(0)} V${rowY(MODULES.length - 1)}`} />
                {MODULES.map(([, label], i) => (
                    <g key={label} className="hd-branch">
                        <path d={`M${BUS_X} ${rowY(i)} H${HEX_X - HEX_R - 4}`} />
                        <path d={`M${HEX_X - HEX_R - 12} ${rowY(i) - 5} L${HEX_X - HEX_R - 4} ${rowY(i)} L${HEX_X - HEX_R - 12} ${rowY(i) + 5}`} />
                    </g>
                ))}
                <path className="hd-trunk" d={`M${CARD.x + CARD.w} ${TRUNK_Y} H${BUS_X}`} />

                {/* Data packets travelling to each module in turn */}
                {MODULES.map(([, label], i) => (
                    <path
                        key={label}
                        className="hd-packet"
                        pathLength="100"
                        style={{ animationDelay: `${(-i * CYCLE) / MODULES.length}s` }}
                        d={`M${CARD.x + CARD.w} ${TRUNK_Y} H${BUS_X} V${rowY(i)} H${HEX_X - HEX_R - 4}`}
                    />
                ))}

                {/* Source card */}
                <g className="hd-card">
                    <rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} />
                    <rect className="hd-card-icon" x={CARD.x + 10} y={CARD.y + 10} width="40" height="40" />
                    <Building2 x={CARD.x + 18} y={CARD.y + 18} width="24" height="24" color="#04152e" strokeWidth={1.75} />
                    <text className="hd-card-title" x={CARD.x + 62} y={CARD.y + 27}>Tu operación, centralizada</text>
                    <text className="hd-card-sub" x={CARD.x + 62} y={CARD.y + 46}>Sistema a medida · Leuci IT</text>
                </g>

                {/* Modules */}
                {MODULES.map((module, i) => {
                    const [Icon, label] = module;
                    return (
                        <g
                            key={label}
                            className="hd-node"
                            style={{ animationDelay: `${(-i * CYCLE) / MODULES.length}s` }}
                        >
                            <polygon className="hd-hex-ring" points={hexPoints(HEX_X, rowY(i), HEX_R + 6)} />
                            <polygon className="hd-hex" points={hexPoints(HEX_X, rowY(i), HEX_R)} />
                            <Icon x={HEX_X - 12} y={rowY(i) - 12} width="24" height="24" color="#e8f1ff" strokeWidth={1.6} />
                            <text className="hd-label" x={HEX_X + HEX_R + 14} y={rowY(i) + 4}>{label}</text>
                        </g>
                    );
                })}
            </svg>
        </div>
    );
}

const Hero = () => {
    const [stat, setStat] = useState(0);
    const frameRef = useRef(null);
    const statRef = useRef(null);

    useEffect(() => {
        const id = setInterval(() => setStat((s) => (s + 1) % STATS.length), 4000);
        return () => clearInterval(id);
    }, []);

    // The corner frame eases to the width of whichever figure is showing.
    useLayoutEffect(() => {
        const fit = () => {
            if (frameRef.current && statRef.current) {
                frameRef.current.style.width = `${statRef.current.offsetWidth}px`;
            }
        };
        fit();
        document.fonts?.ready.then(fit);
    }, [stat]);

    return (
        <section id="inicio" className="hero">
            <div className="hero-content">
                <div className="hero-copy">
                    <div className="kicker">Ingeniería & Diseño · Córdoba, ARG</div>

                    <h1>
                        Ingeniería <span>Insuperable.</span>
                    </h1>

                    <p className="hero-description">
                        Diseñamos ecosistemas digitales y plataformas a medida para empresas que exigen excelencia absoluta. Cero plantillas. Cero fricción.
                    </p>

                    <div className="hero-actions">
                        <a href="#contacto" className="cta primary">Iniciar proyecto</a>
                        <a href="#casos-reales" className="cta">Ver proyectos</a>
                    </div>

                    <div className="hero-proof">
                        <div className="hero-proof-label">Ingeniería en la que podés confiar</div>
                        <div className="stat-frame" ref={frameRef}>
                            <div key={stat} ref={statRef} className="stat">
                                <strong>{STATS[stat][0]}</strong>
                                <span>{STATS[stat][1]}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <HeroDiagram />
            </div>
        </section>
    );
};

export default Hero;

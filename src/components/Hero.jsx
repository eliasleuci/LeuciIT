import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Zap, Code2, ArrowUpRight } from 'lucide-react';

const Hero = () => {
    return (
        <section id="inicio" className="hero-editorial-section macro-whitespace">
            <div className="container">
                <div className="hero-editorial-grid">
                    
                    {/* Left: Massive Typography (Editorial Split) */}
                    <motion.div
                        className="hero-editorial-text"
                        initial={{ opacity: 0, y: 100, filter: 'blur(12px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{ duration: 1.2, ease: [0.32, 0.72, 0, 1] }}
                    >
                        <div className="eyebrow-tag">
                            <span className="badge-dot" style={{ marginRight: 8 }}></span>
                            Ingeniería & Diseño · Córdoba, ARG
                        </div>

                        <h1 className="massive-title">
                            Ingeniería <br />
                            <span className="text-accent-shimmer">Insuperable.</span>
                        </h1>

                        <p className="editorial-desc">
                            Diseñamos ecosistemas digitales y plataformas a medida para empresas que exigen excelencia absoluta. Cero plantillas. Cero fricción.
                        </p>

                        <div className="hero-actions-staggered">
                            <a href="#contacto" className="btn-island-wrapper btn-massive">
                                Iniciar Proyecto
                                <span className="btn-island-icon-box">
                                    <ArrowRight size={20} strokeWidth={1.5} />
                                </span>
                            </a>
                        </div>
                    </motion.div>

                    {/* Right: Z-Axis Cascade Interactive Cards */}
                    <motion.div
                        className="hero-editorial-visuals"
                        initial={{ opacity: 0, x: 40, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                        transition={{ duration: 1.4, ease: [0.32, 0.72, 0, 1], delay: 0.3 }}
                    >
                        <div className="z-axis-cascade">
                            {/* Card 1 */}
                            <div className="ethereal-shell cascade-card card-back">
                                <div className="ethereal-core" style={{ background: 'rgba(20, 20, 25, 0.8)' }}>
                                    <ArrowUpRight className="card-corner-icon text-accent" size={24} style={{ position: 'absolute', top: 24, right: 24 }} />
                                    <h3 className="card-micro-title" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-dim)' }}>Arquitectura</h3>
                                    <div className="metric-massive text-accent" style={{ fontSize: '2.5rem', fontWeight: 800, margin: '16px 0' }}>React + Node</div>
                                    <p className="card-micro-desc" style={{ color: 'var(--text-muted)' }}>Escalabilidad de nivel empresarial integrada desde el día uno.</p>
                                </div>
                            </div>

                            {/* Card 2 */}
                            <div className="ethereal-shell cascade-card card-front">
                                <div className="ethereal-core">
                                    <div className="status-pill status-absolute" style={{ position: 'absolute', top: 24, right: 24 }}>
                                        <span className="pulse-dot"></span> SISTEMA ACTIVO
                                    </div>
                                    <h3 className="card-micro-title" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-dim)' }}>Performance</h3>
                                    <div className="metric-massive" style={{ fontSize: '4rem', fontWeight: 800, margin: '8px 0', letterSpacing: '-0.05em' }}>99.9%</div>
                                    <p className="card-micro-desc" style={{ color: 'var(--text-muted)' }}>Disponibilidad de infraestructura garantizada.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Hero;

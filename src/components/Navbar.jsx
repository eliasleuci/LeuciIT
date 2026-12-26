import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Sparkles } from 'lucide-react';
import LogoIcon from './LogoIcon';

const LINKS = [
    ['#servicios', 'Servicios'],
    ['#casos-reales', 'Capturas Reales'],
    ['#proceso', 'Proceso'],
    ['#diferenciales', 'Diferenciales'],
    ['#testimonios', 'Testimonios'],
    ['#faq', 'FAQ'],
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const close = () => setIsOpen(false);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    return (
        <>
            <div className="announcement">
                <Sparkles size={16} aria-hidden="true" />
                <span>Nuevo en el portfolio: Gringo Perfumería, tienda online con visor 360°.</span>
                <a
                    href="#casos-reales"
                    onClick={() => window.dispatchEvent(new CustomEvent('showcase:tab', { detail: 'perfumeria' }))}
                >
                    Ver proyecto <ArrowRight size={16} aria-hidden="true" />
                </a>
            </div>

            <nav className="site-nav" aria-label="Principal">
                <div className="site-nav-inner">
                    <a href="#" className="logo" onClick={close}>
                        <LogoIcon size={26} />
                        <span>Leuci IT</span>
                    </a>

                    <ul className="nav-links">
                        {LINKS.map(([href, label]) => (
                            <li key={href}><a href={href}>{label}</a></li>
                        ))}
                    </ul>

                    <div className="nav-right">
                        <a href="#contacto" className="cta primary small">Agendar reunión</a>
                        <button
                            className="mobile-menu-btn"
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
                            aria-expanded={isOpen}
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div className={`mobile-menu ${isOpen ? 'active' : ''}`}>
                <div className="mobile-menu-header">
                    <a href="#" className="logo" onClick={close}>
                        <LogoIcon size={26} />
                        <span>Leuci IT</span>
                    </a>
                    <button className="mobile-menu-close-btn" onClick={close} aria-label="Cerrar menú">
                        <span>Cerrar</span>
                        <X size={18} />
                    </button>
                </div>

                <div className="mobile-menu-body">
                    <ul className="mobile-nav-links">
                        {LINKS.map(([href, label]) => (
                            <li key={href}><a href={href} onClick={close}>{label}</a></li>
                        ))}
                        <li>
                            <a href="#contacto" className="cta primary" onClick={close}>
                                Reservar diagnóstico
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    );
};

export default Navbar;

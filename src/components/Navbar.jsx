import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import LogoIcon from './LogoIcon';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    return (
        <>
            <nav className="ethereal-nav">
                <div className="navbar-content">
                    <a href="#" className="logo" onClick={() => setIsOpen(false)}>
                        <LogoIcon size={24} />
                        <span style={{ fontWeight: 800 }}>Leuci IT</span>
                        <span className="logo-badge" style={{ display: 'none' }}>STUDIO</span>
                    </a>

                    <div className="desktop-menu">
                        <ul className="nav-links">
                            <li><a href="#servicios">Servicios</a></li>
                            <li><a href="#casos-reales">Capturas Reales</a></li>
                            <li><a href="#proceso">Proceso</a></li>
                            <li><a href="#diferenciales">Diferenciales</a></li>
                            <li><a href="#testimonios">Testimonios</a></li>
                            <li><a href="#faq">FAQ</a></li>
                        </ul>

                        <a href="#contacto" className="btn-island-wrapper" style={{ padding: '10px 24px', fontSize: '0.85rem' }}>
                            Agendar reunión
                            <span className="btn-island-icon-box" style={{ width: 24, height: 24, marginLeft: 12, marginRight: -12 }}>
                                <ArrowUpRight size={14} strokeWidth={1.5} />
                            </span>
                        </a>
                    </div>

                    <button 
                        className="mobile-menu-btn" 
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                    >
                        {isOpen ? <X size={26} /> : <Menu size={26} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div className={`mobile-menu ${isOpen ? 'active' : ''}`}>
                <div className="mobile-menu-header">
                    <a href="#" className="logo" onClick={() => setIsOpen(false)}>
                        <LogoIcon size={28} />
                        <span>Leuci IT</span>
                        <span className="logo-badge">STUDIO</span>
                    </a>
                    <button 
                        className="mobile-menu-close-btn" 
                        onClick={() => setIsOpen(false)}
                        aria-label="Cerrar menú"
                    >
                        <span>Cerrar</span>
                        <X size={20} />
                    </button>
                </div>

                <div className="mobile-menu-body">
                    <ul className="mobile-nav-links">
                        <li><a href="#servicios" onClick={() => setIsOpen(false)}>Servicios</a></li>
                        <li><a href="#casos-reales" onClick={() => setIsOpen(false)}>Capturas Reales</a></li>
                        <li><a href="#proceso" onClick={() => setIsOpen(false)}>Proceso</a></li>
                        <li><a href="#diferenciales" onClick={() => setIsOpen(false)}>Diferenciales</a></li>
                        <li><a href="#testimonios" onClick={() => setIsOpen(false)}>Testimonios</a></li>
                        <li><a href="#faq" onClick={() => setIsOpen(false)}>FAQ</a></li>
                        <li>
                            <a href="#contacto" className="btn btn-primary" onClick={() => setIsOpen(false)}>
                                Reservar diagnóstico →
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    );
};

export default Navbar;




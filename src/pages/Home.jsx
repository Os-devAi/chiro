import React from 'react';
import { useEffect } from "react";
import logo from "../../src/assets/logo.png";
import "./Home.css";

const Home = () => {
    useEffect(() => {
        // Simple mobile menu toggle
        const mobileMenu = document.querySelector(".mobile-menu");
        const navMenu = document.querySelector(".nav-menu");

        if (mobileMenu) {
            mobileMenu.addEventListener("click", () => {
                if (navMenu) {
                    navMenu.style.display =
                        navMenu.style.display === "flex" ? "none" : "flex";
                }
            });
        }

        // Smooth scrolling
        const anchors = document.querySelectorAll('a[href^="#"]');
        anchors.forEach((anchor) => {
            anchor.addEventListener("click", function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute("href"));
                if (target) {
                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                    });
                }
            });
        });
    }, []);

    return (
        <>
            <div>
                {/* Header */}
                <header className="header">
                    <nav className="nav-container">
                        <div className="logo">
                            <i className="fas fa-spine"></i>
                            <img src="https://ik.imagekit.io/nhu6ngxhk/NexusBusiness/LOGO%20CAROLINA%20Y%20ADONAY.png?updatedAt=1760043788315" alt="Chiro Logo" style={{ width: '200px', height: '80px', marginRight: '10px' }} />
                        </div>

                        <ul className="nav-menu">
                            <li>
                                <a href="#home">Inicio</a>
                            </li>
                            <li>
                                <a href="#services">
                                    Servicios
                                </a>
                            </li>
                            <li>
                                <a href="#contact">Contacto</a>
                            </li>
                        </ul>

                        <a href="/cita" className="btn-appointment">
                            Agenda tu cita hoy
                        </a>
                    </nav>
                </header>

                {/* Hero */}
                <section className="hero" id="home">
                    <div className="hero-container">
                        <div className="hero-content">
                            <h1>Ajusta tu vida, no solo tu espalda.</h1>
                            <p>
                                Tratamientos personalizados para aliviar el dolor, mejorar tu postura y vivir con más energía.
                            </p>
                            <a href="/cita" className="btn-appointment">
                                Agenda tu cita hoy <i className="fas fa-arrow-right"></i>
                            </a>
                        </div>
                    </div>
                </section>

                {/* Services */}
                <section
                    className="section"
                    id="services"
                    style={{ background: "#f8f9fa" }}
                >
                    <div className="container">
                        <h2 className="section-title">Nuestros Servicios</h2>
                        <div className="services-grid">
                            <div className="service-card">
                                <i className="fas fa-user-md"></i>
                                <h3>¿Por qué elegirnos?</h3>
                                <ul>
                                    <li>
                                        Atención personalizada para cada paciente.
                                    </li>
                                    <li>
                                        Técnicas modernas y seguras.
                                    </li>
                                </ul>
                            </div>
                            <div className="service-card">
                                <i className="fas fa-dumbbell"></i>
                                <h3>Terapia Física</h3>
                                <ul>
                                    <li>Recupera tu movilidad con programas personalizados de terapia física.</li>
                                    <li>Tratamientos efectivos para fortalecer tu cuerpo y prevenir futuras lesiones.</li>
                                    <li>Ejercicios y técnicas diseñadas para ayudarte a volver a tu mejor versión.</li>
                                </ul>
                            </div>
                            <div className="service-card">
                                <i className="fas fa-heartbeat"></i>
                                <h3>Manejo del Dolor</h3>
                                <ul>
                                    <li>Tratamientos naturales y efectivos para aliviar el dolor.</li>
                                    <li>Estrategias seguras para controlar y reducir el dolor sin depender de fármacos.</li>
                                    <li>Cuidados personalizados que atacan la raíz del problema, no solo los síntomas.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Galería Bento */}
                <section className="gallery-section" id="gallery">
                    <div className="container">
                        <h2 className="section-title">Galería Quiropráctica</h2>
                        <p className="section-subtitle">Imágenes con fines ilustrativos</p>
                        <div className="bento-grid">
                            <div className="bento-item tall">
                                <img src="https://plus.unsplash.com/premium_photo-1663012948067-0478e4f9d9c6?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Terapia de espalda" />
                            </div>
                            <div className="bento-item wide">
                                <img src="https://images.unsplash.com/photo-1650044252595-cacd425982ff?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Masaje cervical" />
                            </div>
                            <div className="bento-item">
                                <img src="https://premierinjuryclinicsofdfw.com/wp-content/uploads/2025/03/14819954.jpg" alt="Ajuste de columna" />
                            </div>
                            <div className="bento-item wide">
                                <img src="https://img77.uenicdn.com/image/upload/v1521131401/service_images/adobestock_92936271.jpg" alt="Relajación muscular" />
                            </div>
                            <div className="bento-item tall">
                                <img src="https://www.quiropracticvalencia.es/wp-content/uploads/2022/07/Captura-de-pantalla-2021-03-02-a-las-18.46.46.png" alt="Sesión quiropráctica" />
                            </div>
                            <div className="bento-item">
                                <img src="https://thefixroom.com/wp-content/uploads/2023/03/massagen_header-1-1.jpg" alt="Masaje terapéutico" />
                            </div>
                        </div>
                    </div>
                </section>


                {/* Footer */}
                <footer className="footer">
                    <div className="footer-container">
                        <div className="footer-logo">
                            <img
                                src="https://ik.imagekit.io/nhu6ngxhk/NexusBusiness/LOGO%20CAROLINA%20Y%20ADONAY.png?updatedAt=1760043788315"
                                alt="Chiro Logo"
                                style={{ width: "150px", height: "60px", marginBottom: "10px" }}
                            />
                            <p>Tu salud y bienestar en buenas manos.</p>
                        </div>

                        <div className="footer-links">
                            <h4>Enlaces Rápidos</h4>
                            <ul>
                                <li><a href="#home">Inicio</a></li>
                                <li><a href="#services">Servicios</a></li>
                                <li><a href="#contact">Contacto</a></li>
                                <li><a href="/cita">Agendar Cita</a></li>
                            </ul>
                        </div>

                        <div className="footer-contact">
                            <h4>Contáctanos</h4>
                            <p>Ciudad de Guatemala</p>
                            <p>+502 4483-7284</p>
                            {/* <p><i className="fas fa-envelope"></i> info@chiro.com</p> */}
                        </div>
                    </div>

                    <div className="footer-bottom">

                    </div>
                </footer>
            </div>
        </>
    )
}

export default Home
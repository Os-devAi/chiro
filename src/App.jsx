import { useEffect } from "react";
import "./App.css";
import logo from "../src/assets/logo.png";

function App() {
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
              <img src={logo} alt="Chiro Logo" style={{ width: '200px', height: '80px', marginRight: '10px' }} />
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

            <a href="#appointment" className="btn-appointment">
              Agenda tu cita hoy
            </a>

            <div className="mobile-menu">
              <span></span>
              <span></span>
              <span></span>
            </div>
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
              <a href="#appointment" className="btn-appointment">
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

        {/* Footer */}
        <footer className="footer">
          <div className="footer-container">
            <div className="footer-logo">
              <img
                src={logo}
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
                <li><a href="#appointment">Agendar Cita</a></li>
              </ul>
            </div>

            <div className="footer-contact">
              <h4>Contáctanos</h4>
              <p><i className="fas fa-map-marker-alt"></i> Ciudad de Guatemala</p>
              <p><i className="fas fa-phone"></i> +502 4483-7284</p>
              {/* <p><i className="fas fa-envelope"></i> info@chiro.com</p> */}
            </div>
          </div>

          <div className="footer-bottom">

          </div>
        </footer>
      </div>
    </>
  );
}

export default App;

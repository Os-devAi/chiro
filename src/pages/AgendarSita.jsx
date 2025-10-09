import React, { useState } from "react";
import "./AgendarSita.css";

const AgendarSita = () => {
    const [nombre, setNombre] = useState("");
    const [fecha, setFecha] = useState("");
    const [hora, setHora] = useState("");
    const [nota, setNota] = useState("");

    const handleEnviar = () => {
        if (!nombre || !fecha || !hora) {
            alert("Por favor completa todos los campos obligatorios");
            return;
        }

        const mensaje = `Hola, quiero agendar una cita para el servicio de masajes/quiropráctico.%0A
👤 Nombre: ${nombre}%0A📅 Fecha: ${fecha}%0A🕒 Hora: ${hora}%0A📝 Nota: ${nota || "Ninguna"}`;

        const numeroWhatsApp = "50244837284";
        const url = `https://wa.me/${numeroWhatsApp}?text=${mensaje}`;
        window.open(url, "_blank");
    };

    return (
        <div className="agendar-container">
            <h2>Agendar Cita</h2>
            <p>Selecciona tu fecha y hora preferida para tu sesión de masaje o quiropráctico.</p>

            <div className="formulario">
                <label>Nombre completo *</label>
                <input
                    type="text"
                    placeholder="Ingresa tu nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                />

                <label>Fecha *</label>
                <input
                    type="date"
                    value={fecha}
                    onChange={(e) => setFecha(e.target.value)}
                />

                <label>Hora *</label>
                <input
                    type="time"
                    value={hora}
                    onChange={(e) => setHora(e.target.value)}
                />

                <label>Nota (opcional)</label>
                <textarea
                    placeholder="Ej: dolor de espalda, masaje relajante..."
                    value={nota}
                    onChange={(e) => setNota(e.target.value)}
                ></textarea>

                <button onClick={handleEnviar}>Agendar por WhatsApp</button>
            </div>
        </div>
    );
};

export default AgendarSita;

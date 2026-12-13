import { useState } from "react";
import "./navbar.css";
import logo from "../../assets/images/logo.png";
import { useNavigate, useLocation } from "react-router-dom";

const SECCIONES = [
  ["hacemos", "Qué hacemos"],
  ["carrera", "Autismo en Movimiento"],
  ["apoyar", "Apoyar"],
  ["nosotros", "Nosotros"],
  ["contacto", "Contacto"],
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Lleva a una sección de la portada, también desde la galería
  const irA = (e, seccion) => {
    e.preventDefault();
    setOpen(false);
    const bajar = () => document.getElementById(seccion)?.scrollIntoView({ behavior: "smooth" });
    if (pathname !== "/") {
      navigate("/");
      setTimeout(bajar, 120);
    } else {
      bajar();
    }
  };

  return (
    <nav className="navbar">
      <div className="wrap">
        <a className="brand" href="/" onClick={(e) => irA(e, "inicio")}>
          <img src={logo} alt="Logo del Club de Leones Junín - Autismo" />
          <span>Club de Leones<br /><small>Junín · Autismo</small></span>
        </a>

        <button
          className="menu-btn"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>

        <div className={open ? "links open" : "links"}>
          {SECCIONES.map(([id, texto]) => (
            <a key={id} href={`#${id}`} onClick={(e) => irA(e, id)}>{texto}</a>
          ))}
          <a className="socios" href="https://socios.leonesjuninautismo.org" onClick={() => setOpen(false)}>Ingreso socios</a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

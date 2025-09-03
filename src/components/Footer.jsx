import { FaFacebookF, FaEnvelope } from "react-icons/fa";
import VisitCounter from "./VisitCounter";
export default function Footer() {
  return (
    <footer className="text-yellow-400 py-10"
    style={{background: "linear-gradient(135deg, #001a98, #08297d, #093397, #0f58ef)" }}>
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
        
        {/* Información del evento */}
        <div className="m-2">
          <h3 className="text-white font-bold mb-2">Ingeniería en Sistemas, Centro Universitario de Retalhuleu</h3>
          <p className="text-yellow-400">© 2025 Todos los derechos reservados.</p>
        </div>

        {/* Contacto */}
        <div className="m-2">
          <h3 className="text-white font-bold mb-2 flex items-center justify-center md:justify-start gap-2">
            <FaEnvelope /> Contacto
          </h3>
          <p className="text-yellow-400">convencionretalhuleu2025@gmail.com</p>
        </div>

{/* Síguenos */}
<div className="m-2">
  <div className="grid grid-cols-2 gap-8 items-start">
    {/* Columna 1: Título + Facebook */}
    <div className="flex flex-col items-start">
      <h3 className="text-white font-bold mb-2 flex items-center gap-2">
        Síguenos
      </h3>
      <a
        href="https://www.facebook.com/UMGINGREU"
        target="_blank"
        rel="noopener noreferrer"
        className="text-yellow-400 hover:text-blue-500 transition inline-block"
      >
        <FaFacebookF size={24} />
      </a>
    </div>

    {/* Columna 2: Contador */}
    <div className="flex flex-col items-start">
      <VisitCounter />
    </div>
  </div>
</div>
        
      </div>
    </footer>
  );
}

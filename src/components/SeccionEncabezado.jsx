import CountdownTimer from "./ContadorTiempo";
import ParticlesComponent from "./particles";
import { FaWhatsapp } from "react-icons/fa";
import ValidaRegistroModal from "./ValidarRegistroModal";
import { useState, useEffect } from "react";

export default function HeroSection() {
   const phoneNumber = "50251924670"; 
  const message = "Hola, me gustaría obtener mi entrada para la convención.";

  const [modalOpen, setModalOpen] = useState(false);
  return (
    <section className="relative min-h-[100svh] w-full flex items-center justify-center text-white overflow-hidden"
      style={{background: "linear-gradient(135deg, #001a98, #08297d, #093397, #0f58ef)" }}>
      {/* Partículas solo dentro de esta sección */}
      <ParticlesComponent id="particles-hero" count={200}/> 
      {/* Contenido principal */}
      <div className="text-center z-10 relative animate-fadeIn px-4">
        <h1 className="text-5xl md:text-8xl font-bold mb-4 m-4 p-4">
           <span className="text-white">XIII Convención de </span>
          <span className="text-yellow-400">Ciencia y Tecnología</span>
        </h1>
        <img 
          src="/logoUMG.png" 
          alt="Descripción de la imagen" 
          className="mx-auto mb-6 w-32 md:w-48 m-7"
        />
        
        <div className="mt-3 inline-block font-semibold">
          Facultad de Ingeniería en Sistemas<br />Centro Universitario de Retalhuleu
        </div>
        <div>
          
        </div>
        <div className="mt-4 rounded-2xl bg-blue-100 px-3 py-2 text-sm font-semibold text-blue-800 inline-block mx-auto">4 de octubre de 2025 8:00 AM - Salón las Guacamayas - Xejuyup</div>
        <CountdownTimer />
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 mt-6">
          <a
            href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-red-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-red-600 transition shadow-lg transform hover:scale-105"
          >
            <FaWhatsapp className="w-5 h-5" />
            Consigue tu entrada aquí
          </a>

          <button
            onClick={() => setModalOpen(true)}
            className="bg-yellow-400 text-black font-bold px-6 py-3 rounded-full hover:bg-yellow-500 transition shadow-lg transform hover:scale-105 m-4"
          >
            Valida tu registro
          </button>
        </div>

      {/* Modal separado */}
        {modalOpen && <ValidaRegistroModal setModalOpen={setModalOpen} />}


        
      </div>
    </section>
  );
}

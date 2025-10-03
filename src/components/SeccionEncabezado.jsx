import CountdownTimer from "./ContadorTiempo";
import ParticlesComponent from "./particles";


import { useState, useEffect } from "react";

export default function HeroSection() {
 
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
        
        <CountdownTimer  minutes={10} />
        


        
      </div>
    </section>
  );
}

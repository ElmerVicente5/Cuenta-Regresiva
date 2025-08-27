import { useState } from 'react'
import './App.css'
import ParticlesComponent from './components/particles';

import HeroSection from "./components/SeccionEncabezado";
import SeccionTemas from "./components/TemaSection";
import Footer from "./components/Footer";
import About from "./components/About";
import Expositores from "./components/Expositores";
import Testimonios from "./components/Testimonios";
import Agenda from "./components/Agenda";
import ConvencionesPasadas from './components/ConvencionesPasadas';
import CarruselFotos from './components/CarruselFotos';
function App() {


  return (
    <>

       <HeroSection/>
       <About/>
       <ConvencionesPasadas/>
        <CarruselFotos/>
       <SeccionTemas/>
      <Expositores/>
       <Testimonios/>
      

       <Footer/>

    </>
  )
}

export default App

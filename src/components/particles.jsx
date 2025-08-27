import React, { useEffect, useState, useRef } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { particlesOptions } from "../config/particlesOptions";

const ParticlesComponent = ({ id, count = 150 }) => {
  const [init, setInit] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
      setInit(true);
    });
  }, []);

  if (!init) return null;

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full">
      <Particles
        id={id}
        className="w-full h-full"
        options={particlesOptions(count, false)} // fullScreen: false

      />
    </div>
  );
};

export default ParticlesComponent;

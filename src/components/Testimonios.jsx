export default function Testimonios() {
  const testimonios = [
    { quote: "En general, fue un evento muy enriquecedor. Lo que más me gustó es que se tomó en cuenta a todos los semestres, lo cual dio más confianza para participar.", author: "Anthony Gómez", img: "/testimonios/elmer.png" },
    { quote: "Sin duda, estas actividades me motivan a seguir preparándome y me recuerdan que la ingeniería es más que teoría: es innovación, trabajo en equipo y visión de futuro.", author: "Daniela Vallejos", img: "/testimonios/sofia.jpg" },
    { quote: "El evento estuvo a la altura, tuvo un toque diferente gracias al tema desarrollado, que resultó ser muy interesante y entretenido.", author: "Bryan Díaz", img: "/testimonios/laura.jpg" }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-yellow-400">
          Testimonios
        </h2>

        <div className="flex flex-wrap justify-center gap-8">
          {testimonios.map((t, index) => (
            <div
              key={index}
              className="group relative rounded-xl overflow-hidden transform hover:scale-105 transition duration-500 shadow-2xl max-w-sm w-full"
              style={{
                background: "linear-gradient(135deg, #093397, #0f58ef)",
                boxShadow: "0 10px 25px rgba(0,0,0,0.3)"
              }}
            >
              {/* Imagen del autor 
              <div className="w-full h-40 overflow-hidden">
                <img
                  src={t.img}
                  alt={t.author}
                  className="w-full h-full object-contain transition duration-500 group-hover:opacity-90"
                />
              </div>
              */}

              {/* Contenido */}
              <div className="p-6 text-white flex flex-col justify-between">
                <p className="italic text-lg mb-4">"{t.quote}"</p>
                <p className="font-bold text-yellow-500 text-right mt-4">- {t.author}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

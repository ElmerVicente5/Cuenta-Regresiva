export default function SeccionTemas() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl text-yellow-400 font-bold text-center mb-8">
          Temáticas de la Convención
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              title: "Cómo la IA está redefiniendo el trabajo del Ingeniero en Sistemas",
              desc: "Descubre cómo la inteligencia artificial está transformando la ingeniería, automatizando procesos y creando nuevas oportunidades laborales.",
              icon: "🤖",
              speaker: "Ing. Randi Guarcas"
            },
            {
              title: "Protegiendo la Innovación: Estrategias de Ciberseguridad en la era Digital",
              desc: "Explora las mejores prácticas y estrategias para proteger la innovación en un mundo digital en constante evolución.",
              icon: "🛡️",
              speaker: "Ing. Osmin Oliva"
            },
            {
              title: "Crea, imprime, innova: el universo de la impresión 3D",
              desc: "Explora las posibilidades de la impresión 3D, desde prototipos rápidos hasta producción industrial, y cómo está revolucionando la innovación.",
              icon: "🖨️",
              speaker: "Ing. Elio Cifuentes"
            }
          ].map((theme, index) => (
            <div
              key={index}
              className="p-6 bg-gray-100 rounded-lg shadow-lg hover:bg-blue-100 transition transform hover:scale-105"
            >
              <span className="text-4xl">{theme.icon}</span>
              <h3 className="text-2xl text-blue-900 font-semibold mt-4 mb-2">
                {theme.title}
              </h3>
              <p className="mb-2">{theme.desc}</p>
              <p className="font-semibold text-yellow-500">Expositor: {theme.speaker}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

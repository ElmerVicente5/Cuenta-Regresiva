export default function SeccionTemas() {
  return(
 <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-8">Temáticas de la Convención</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Futuro Digital", desc: "Exploramos cómo la tecnología transforma la sociedad, desde la inteligencia artificial hasta la conectividad global.", icon: "🧠" },
              { title: "Del Dato a la Decisión", desc: "Aprende cómo la ingeniería de datos impulsa decisiones estratégicas con Machine Learning y Big Data.", icon: "📊" },
              { title: "Code for Good", desc: "Proyectos reales que utilizan código para resolver problemas sociales. ¡La tecnología cambia vidas!", icon: "💻" }
            ].map((theme, index) => (
              <div key={index} className="p-6 bg-gray-100 rounded-lg shadow-lg hover:bg-blue-100 transition transform hover:scale-105">
                <span className="text-4xl">{theme.icon}</span>
                <h3 className="text-2xl font-semibold mt-4 mb-2">{theme.title}</h3>
                <p>{theme.desc}</p>
              </div>
            ))}
          </div>
        </div>
    </section>
  );
}

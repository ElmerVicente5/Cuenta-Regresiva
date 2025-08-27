
export default function About() {
  return (



        <section className="py-16 bg-gray-100">
                <div className="container mx-auto px-4">
                <h2 className="text-4xl font-bold text-center mb-8 animate-scrollReveal text-blue-700">Acerca del Evento</h2>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="p-6 bg-white rounded-lg shadow-lg animate-scrollReveal">
                    <h3 className="text-2xl font-semibold mb-4 text-blue-700">¿Qué es?</h3>
                    <p className="text-gray-800">¡La XIII Convención de Ciencia y Tecnología es el evento que revolucionará tu manera de aprender y experimentar la tecnología! Charlas y experiencias interactivas te esperan para que descubras, explores y te inspires como nunca antes.</p>
                    </div>
                    <div className="p-6 bg-white rounded-lg shadow-lg animate-scrollReveal">
                    <h3 className="text-2xl font-semibold mb-4 text-blue-700">¿Para quién?</h3>
                    <p className="text-gray-800"> Este evento es para todos los estudiantes de la carrera de Ingeniería en Sistemas de la Universidad Mariano Gálvez de Guatemala, sede Retalhuleu. ¡No importa tu ciclo, todos están invitados a aprender, compartir y crecer juntos!</p>
                    </div>
                </div>
                </div>
            </section>

  );
}
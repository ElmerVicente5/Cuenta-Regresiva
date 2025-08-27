 export default function Expositores() {
  return (
 <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-8">Ponentes</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { perfil:'/expo/expo1.jpg',name: "Randi Guarcas", role: "Co-Founder, Ingenicrop.ai", bio: "Experta en IA con 15 años de experiencia." },
              { perfil:'/expo/expo1.jpg',name: "Osmin Otoniel Oliva Córdova", role: "Systems Engineer at Fortinet", bio: "Líder en proyectos de Big Data." },
            ].map((speaker, index) => (
              <div key={index} className="group relative bg-gray-100 rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition">
                <img src={speaker.perfil} alt={speaker.name} className="w-full h-75 object-cover" />
                <div className="p-5">
                  <h3 className="text-xl font-semibold">{speaker.name}</h3>
                  <p className="text-gray-600">{speaker.role}</p>
                  <p className="text-gray-500 mt-2 group-hover:opacity-100 opacity-0 transition">{speaker.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
  );
}
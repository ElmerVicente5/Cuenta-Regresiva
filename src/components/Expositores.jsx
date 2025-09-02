export default function Expositores() {
  const speakers = [
    {
      perfil: '/expo/expo1.jpg',
      name: "Randi Guarcas",
      role: "Co-Founder, Ingenicrop.ai",
      bio: "",
      certificaciones: [
        { nombre: "API", icono: "/icons/kong.png" },
        { nombre: "AWS", icono: "/icons/aws.png" },
        { nombre: "FLLM", icono: "/icons/Deeplearning.png" },
        { nombre: "CATIE", icono: "/icons/CATIE.png" }
      ]
    },
    {
      perfil: '/expo/expo2.jpg',
      name: "Osmin Otoniel Oliva Córdova",
      role: "Systems Engineer at Fortinet",
      bio: "",
      certificaciones: [
        { nombre: "Fortinet", icono: "/icons/fortinet.png" },
        { nombre: "CCSA", icono: "/icons/fortinetCSS.png" },
        { nombre: "Azure", icono: "/icons/azureFundamentals.png" },
        { nombre: "OSCP", icono: "/icons/OfensiveSecurityOSCP.png" }
      ]
    },
     {
      perfil: '/expo/elio.png',
      name: "Elio Roberto Cifuentes Hernández",
      role: "Ingeniero en Sistemas, Informática y Ciencias de la Computación",
      bio: "",
      certificaciones: [
        { nombre: "Fusion 360", icono: "/icons/Fusion360.png" },
        { nombre: "Cura", icono: "/icons/Cura.webp" },
        { nombre: "OrcaSlicer", icono: "/icons/OrcaSlicer.webp"}
      ]
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-blue-900">
          Ponentes
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {speakers.map((speaker, index) => (
            <div
              key={index}
              className="group relative rounded-xl overflow-hidden transform hover:scale-105 transition duration-500 shadow-lg hover:shadow-2xl w-80"
              style={{
                background: "linear-gradient(135deg, #001a98, #08297d, #093397, #0f58ef)",
                boxShadow: "25px 25px 25px rgba(42, 21, 119, 0.3)"
              }}
            >
              <img
                src={speaker.perfil}
                alt={speaker.name}
                className="w-full h-72 object-cover group-hover:opacity-80 transition duration-500"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-white">{speaker.name}</h3>
                <p className="text-yellow-400 font-medium">{speaker.role}</p>
                <p className="text-white mt-2 opacity-0 group-hover:opacity-100 transition duration-500">
                  {speaker.bio}
                </p>

                {/* Certificaciones */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {speaker.certificaciones.map((cert, i) => (
                    <div
                      key={i}
                      className="flex items-center  bg-opacity-20 hover:bg-opacity-40 text-white px-2 py-1 rounded-full text-xs font-semibold transition transform hover:scale-105 shadow"
                      title={cert.nombre}
                    >
                      <img src={cert.icono} alt={cert.nombre} className="w-4 h-4" />
                      <span>{cert.nombre}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

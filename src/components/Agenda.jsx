export default function Agenda() {
    return (
<section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-8">Agenda del Evento</h2>
          <div className="relative">
            <div className="absolute left-1/2 w-1 bg-blue-500 h-full transform -translate-x-1/2 z-0"></div>
            {[
              { time: "9:00 AM", event: "Apertura", icon: "🎤" },
              { time: "10:00 AM", event: "Charla: IA en la Sociedad", icon: "🧠" },
              { time: "12:00 PM", event: "Networking", icon: "🤝" },
              { time: "2:00 PM", event: "Taller: Big Data", icon: "📊" }
            ].map((item, index) => (
              <div key={index} className="mb-8 flex justify-between items-center w-full relative z-10">
                <div className="w-5/12"></div>
                <div className="w-2/12 text-center">
                  <span className="bg-blue-500 text-white rounded-full px-4 py-2">{item.time}</span>
                </div>
                <div className="w-5/12 bg-white p-4 rounded-lg shadow-lg">
                  <span className="text-2xl">{item.icon}</span>
                  <p className="font-semibold">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
}
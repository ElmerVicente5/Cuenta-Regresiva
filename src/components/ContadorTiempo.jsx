import Countdown from "react-countdown";

// Personaliza el renderizador
const renderer = ({ total, hours, minutes, seconds, completed }) => {
  if (completed) {
    return (
      <span className="text-3xl font-bold text-yellow-400">
        ¡Ya empezó el evento!
      </span>
    );
  } else {
    // Fecha de hoy a medianoche
    const todayMidnight = new Date();
    todayMidnight.setHours(0, 0, 0, 0);

    // Calcular días completos desde la medianoche hasta el evento
    const diffMs = eventDate.getTime() - todayMidnight.getTime();
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    return (
      <div className="flex flex-col items-center space-y-2">
        <div className="flex space-x-4 text-yellow-400 text-xl font-mono m-4">
          <div>
            <span className="block text-4xl font-bold">{days}</span>
            <span>Días</span>
          </div>
          <div>
            <span className="block text-4xl font-bold">{hours}</span>
            <span>Horas</span>
          </div>
          <div>
            <span className="block text-4xl font-bold">{minutes}</span>
            <span>Minutos</span>
          </div>
          <div>
            <span className="block text-4xl font-bold">{seconds}</span>
            <span>Segundos</span>
          </div>
        </div>
      </div>
    );
  }
};

// 👉 Definimos la fecha fuera para usarla también en el renderer
const eventDate = new Date("2025-10-04T14:00:00Z");

export default function CountdownTimer() {
  return (
    <div className="z-10 mb-6">
      <Countdown date={eventDate} renderer={renderer} />
    </div>
  );
}

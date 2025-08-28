import Countdown from 'react-countdown';

// Personaliza el renderizador
const renderer = ({ days, hours, minutes, seconds, completed }) => {
  if (completed) {
    return <span className="text-3xl font-bold text-yellow-400">¡Ya empezó el evento!</span>;
  } else {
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

export default function CountdownTimer() {
  // Fecha del evento: 4 de octubre de 2025 a las 00:00
  const eventDate = new Date('2025-10-04T00:00:00');

  return (
    <div className="z-10 mb-6">
      <Countdown date={eventDate} renderer={renderer} />
    </div>
  );
}

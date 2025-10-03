import Countdown from "react-countdown";

export default function CountdownTimer({ minutes = 10 }) {
  // Calcula la fecha de fin en base a los minutos que se pasen
  const eventDate = new Date();
  eventDate.setMinutes(eventDate.getMinutes() + minutes);

  // Render personalizado
  const renderer = ({ minutes, seconds, completed }) => {
    if (completed) {
      return (
        <span className="text-3xl font-bold text-yellow-400">
          ¡Ya empezó el evento!
        </span>
      );
    } else {
      return (
        <div className="flex flex-col items-center space-y-2">
          <div className="flex space-x-4 text-yellow-400 text-3xl font-mono m-4">
            <div>
              <span className="block text-9xl font-bold">{minutes}</span>
              <span>Minutos</span>
            </div>
            <div>
              <span className="block text-9xl font-bold">:</span>
            </div>
            <div>
              <span className="block text-9xl font-bold">{seconds}</span>
              <span>Segundos</span>
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="z-10 mb-6">
      <Countdown date={eventDate} renderer={renderer} />
    </div>
  );
}

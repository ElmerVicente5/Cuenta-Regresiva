import { useState } from "react";
import { db } from "../firebaseConfig"; 
import { collection, query, where, getDocs } from "firebase/firestore";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";

// Input con formato ####-##-######
function CarnetInput({ value, onChange, disabled }) {
  const handleChange = (e) => {
    let val = e.target.value;
    val = val.replace(/\D/g, "");

    let formatted = "";
    if (val.length > 0) formatted += val.substring(0, 4);
    if (val.length > 4) formatted += "-" + val.substring(4, 6);
    if (val.length > 6) formatted += "-" + val.substring(6, 12);

    onChange({ target: { name: "carnet", value: formatted } });
  };

  return (
    <input
      type="text"
      name="carnet"
      value={value}
      onChange={handleChange}
      disabled={disabled}
      maxLength={14}
      placeholder="0000-00-000000"
      className="w-full p-3 rounded-lg bg-blue-50 border-2 border-blue-400 text-blue-900 placeholder-blue-500 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition mb-4 font-semibold text-center"
      autoComplete="off"
    />
  );
}

export default function ValidaRegistroModal({ setModalOpen }) {
  const [carnet, setCarnet] = useState("");
  const [resultado, setResultado] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const participantesRef = collection(db, "participantes");

  const { width, height } = useWindowSize();

  const handleCheck = async () => {
    if (!carnet) return;

    const q = query(participantesRef, where("carnet", "==", carnet));
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
     const participante = querySnapshot.docs[0].data();
      setResultado(
        `🎉 ¡Felicidades ${participante.nombre}! Tu carnet está registrado ✅\n Tienes asignado el No. Ticket: ${participante.numeroTicket} \n \nya formas parte de la XIII Convención de Ciencia y Tecnología 🎊`
      );
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 4000);
    } else {
      setResultado("😮 No encontramos tu registro. ¡Pero no te preocupes! Aún puedes ser parte de la XIII Convención de Ciencia y Tecnología. " +
    "Haz clic en 'Consigue tu entrada aquí' y asegura tu participación. ¡Te esperamos! 🚀");
      setShowConfetti(false);
    }
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center z-50">
      {/* Fondo semi-transparente con degradado más suave */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, rgba(0,26,152,0.5), rgba(8,41,125,0.5), rgba(15,88,239,0.5))",
        }}
      />

      {/* Confetti */}
      {showConfetti && <Confetti width={width} height={height} recycle={false} numberOfPieces={250} gravity={0.3} />}

      {/* Contenido del modal */}
      <div className="bg-white bg-opacity-95 backdrop-blur-md p-6 rounded-2xl shadow-2xl w-96 relative animate-fade-in z-10">
        <button
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl"
          onClick={() => {
            setModalOpen(false);
            setResultado(null);
            setCarnet("");
            setShowConfetti(false);
          }}
        >
          ✖
        </button>

        <h2 className="text-2xl font-bold mb-4 text-yellow-400 text-center animate-bounce m-4">
          Valida tu registro ingresando tu carnet
        </h2>

        <CarnetInput value={carnet} onChange={(e) => setCarnet(e.target.value)} />

        <button
          onClick={handleCheck}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-full w-full mb-4 transition-transform transform hover:scale-105 shadow-lg"
        >
          Validar
        </button>

        {resultado && (
          <div
            className={`text-center font-bold text-lg py-2 px-3 rounded-lg ${
              resultado.includes("😮") ? "bg-yellow-100 text-yellow-600" : "bg-green-100 text-green-700"
            } animate-pulse`}
          >
            {resultado}
          </div>
        )}
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import Cookies from "js-cookie"; // 👈 importar librería
import { db } from "../firebaseConfig"; 
import { doc, getDoc, setDoc, updateDoc, increment } from "firebase/firestore";

export default function VisitCounter() {
  const [visits, setVisits] = useState(0);

  useEffect(() => {
    const counterDoc = doc(db, "counters", "visitasPagina");

    const updateCounter = async () => {
      try {
        //  Revisar si ya existe la cookie
        const visited = Cookies.get("visitedToday");

        const docSnap = await getDoc(counterDoc);

        if (!visited) {
          // Si no existe la cookie → contar visita
          if (docSnap.exists()) {
            await updateDoc(counterDoc, { count: increment(1) });
            setVisits(docSnap.data().count + 1);
          } else {
            await setDoc(counterDoc, { count: 1 });
            setVisits(1);
          }

          // Crear cookie con expiración de 1 día
          Cookies.set("visitedToday", "true", { expires: 1 });
        } else {
          // Si ya existe  solo mostrar visitas actuales
          if (docSnap.exists()) {
            setVisits(docSnap.data().count);
          }
        }
      } catch (error) {
        console.error("Error al actualizar el contador de visitas:", error);
      }
    };

    updateCounter();
  }, []);

  return (
    <div className=" flex flex-col items-start">
        <span className="text-sm font-semibold text-white tracking-wide">
        Visitas
      </span>
      <span className="text-3xl font-extrabold text-yellow-400">{visits}</span>
      
    </div>
  );
}

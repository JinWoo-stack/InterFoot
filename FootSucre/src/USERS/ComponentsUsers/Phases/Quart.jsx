import axios from "axios";
import { useEffect, useState } from "react";
import Bracket from "./Bracket";
import QualifiedTeam from "../Autres/QualifiedTeam";
import { motion } from "framer-motion";

export default function Quart() {
  const [huitiemeTeam, setHuitiemeTeam] = useState({
    gagnantTeam: [],
    perdantTeam: [],
  });
  const [equipeQuart, setEquipeQuart] = useState([]);

  useEffect(() => {
    try {
      axios.get("http://localhost:5000/huitiemeTeam").then((res) =>
        setHuitiemeTeam({
          gagnantTeam: res.data.huitiemeTeam,
          perdantTeam: res.data.perdantTeam,
        })
      );
    } catch (error) {
      console.log(error);
    }
  }, []);

  useEffect(() => {
    try {
      axios.get("http://localhost:5000/getQuartTeam").then((res) =>
        setEquipeQuart(res.data)
      );
    } catch (error) {
      console.log(error);
    }
  }, []);

  return (
    <div className="relative mt-[-50px] min-h-screen bg-gradient-to-r from-[#010c06] via-[#031a0f] to-[#062513] text-white overflow-hidden">
      {/* Effet décoratif animé */}
      <motion.div
        className="absolute top-0 left-0 w-72 h-72 bg-green-500/20 rounded-full blur-3xl"
        animate={{ x: [0, 50, 0], y: [0, 40, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 12, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl"
        animate={{ x: [0, -60, 0], y: [0, -40, 0], scale: [1, 1.3, 1] }}
        transition={{ duration: 14, repeat: Infinity }}
      />

      {/* Titre principal */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-5xl font-extrabold text-center pt-28 mb-10 drop-shadow-lg text-green-400"
      >
         Quarts de Finale
      </motion.h1>

      {/* Section équipes qualifiées */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="max-w-6xl mx-auto px-6"
      >
        <QualifiedTeam huitiemeTeam={huitiemeTeam} equipe={equipeQuart} />
      </motion.div>

      {/* Bracket des matchs */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="max-w-6xl mx-auto mt-14 px-6"
      >
        <Bracket
          matchs={[
            { equipe1: "Gagnant 1", equipe2: "Gagnant 2", date: "25 Sept 2025" },
            { equipe1: "Gagnant 3", equipe2: "Gagnant 4", date: "26 Sept 2025" },
          ]}
        />
      </motion.div>

      {/* Footer décoratif */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-400"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      >
        <p className="text-sm">⚡ Les demi-finales arrivent bientôt...</p>
      </motion.div>
    </div>
  );
}

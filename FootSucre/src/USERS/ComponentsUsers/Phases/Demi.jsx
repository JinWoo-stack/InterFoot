import axios from "axios";
import { useEffect, useState } from "react";
import Bracket from "./Bracket";
import QualifiedTeam from "../Autres/QualifiedTeam";
import { motion } from "framer-motion";

export default function Demi() {
  const [huitiemeTeam, setHuitiemeTeam] = useState({
    gagnantTeam: [],
    perdantTeam: [],
  });
  const [equipeDemi, setEquipeDemi] = useState([]);

  // Récupère les équipes des huitièmes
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

  // Récupère les équipes qualifiées en demi
  useEffect(() => {
    try {
      axios.get("http://localhost:5000/getDemiTeam").then((res) =>
        setEquipeDemi(res.data)
      );
    } catch (error) {
      console.log(error);
    }
  }, []);

  return (
    <div className="relative mt-[-50px] min-h-screen bg-gradient-to-r from-[#010c06] via-[#031a0f] to-[#062513] text-white overflow-hidden">
      {/* Décors lumineux animés */}
      <motion.div
        className="absolute top-0 left-0 w-80 h-80 bg-green-500/20 rounded-full blur-3xl"
        animate={{ x: [0, 60, 0], y: [0, 50, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl"
        animate={{ x: [0, -70, 0], y: [0, -60, 0], scale: [1, 1.3, 1] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      {/* Titre principal */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-5xl font-extrabold text-center pt-28 mb-10 drop-shadow-lg text-green-400"
      >
         Demi-Finales
      </motion.h1>

      {/* Équipes qualifiées */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="max-w-6xl mx-auto px-6"
      >
        <QualifiedTeam huitiemeTeam={huitiemeTeam} equipe={equipeDemi} />
      </motion.div>

      {/* Bracket */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="max-w-6xl mx-auto mt-14 px-6"
      >
        <Bracket
          matchs={[
            { equipe1: "Vainqueur Quart 1", equipe2: "Vainqueur Quart 2", date: "28 Sept 2025" },
            { equipe1: "Vainqueur Quart 3", equipe2: "Vainqueur Quart 4", date: "29 Sept 2025" },
          ]}
        />
      </motion.div>

      {/* Footer teasing */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-400"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      >
        <p className="text-sm">🏆 La grande finale approche...</p>
      </motion.div>
    </div>
  );
}

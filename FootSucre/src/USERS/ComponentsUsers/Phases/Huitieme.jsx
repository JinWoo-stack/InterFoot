import axios from "axios";
import React, { useEffect, useState } from "react";
import Bracket from "./Bracket";
import QualifiedTeam from "../Autres/QualifiedTeam";
import { motion } from "framer-motion";

export default function Huitieme() {
  const [huitiemeTeam, setHuitiemeTeam] = useState({
    gagnantTeam: [],
    perdantTeam: [],
  });

  useEffect(() => {
    try {
      axios
        .get("http://localhost:5000/huitiemeTeam")
        .then((res) =>
          setHuitiemeTeam({
            gagnantTeam: res.data.huitiemeTeam,
            perdantTeam: res.data.perdantTeam,
          })
        );
    } catch (error) {
      console.log(error);
    }
  }, []);

  return (
    <div className="relative mt-[-50px] min-h-screen bg-gradient-to-r from-[#010c06] via-[#031a0f] to-[#062513] text-white overflow-hidden">
      {/* Effet décoratif animé en fond */}
      <motion.div
        className="absolute top-0 left-0 w-72 h-72 bg-green-500/20 rounded-full blur-3xl"
        animate={{ x: [0, 50, 0], y: [0, 50, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl"
        animate={{ x: [0, -60, 0], y: [0, -60, 0], scale: [1, 1.3, 1] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      {/* Titre principal */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-5xl font-extrabold text-center pt-32 mb-8 drop-shadow-lg text-green-400"
      >
         Huitièmes de Finale
      </motion.h1>

      {/* Section équipes qualifiées */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="max-w-5xl mx-auto px-4"
      >
        <QualifiedTeam
          huitiemeTeam={huitiemeTeam}
          equipe={huitiemeTeam.gagnantTeam}
        />
      </motion.div>

      {/* Bracket */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.5 }}
        className="max-w-6xl mx-auto mt-12 px-4"
      >
        <Bracket
          matchs={[
            { equipe1: "ISPM A", equipe2: "ISPM B", date: "20 Sept 2025" },
            { equipe1: "ISPM C", equipe2: "ISPM D", date: "21 Sept 2025" },
            { equipe1: "ISPM E", equipe2: "ISPM F", date: "22 Sept 2025" },
            { equipe1: "ISPM G", equipe2: "ISPM H", date: "23 Sept 2025" },
          ]}
        />
      </motion.div>

      {/* Effet bas de page */}
      <motion.div
        className="absolute bottom-16 left-1/2 -translate-x-1/2 text-gray-400"
        animate={{ y: [0, 4, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <p className="text-sm">⬇️ Les quarts de finale de finales arrivent bientôt...</p>
      </motion.div>
    </div>
  );
}

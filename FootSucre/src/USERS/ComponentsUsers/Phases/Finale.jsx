import axios from "axios";
import React, { useEffect, useState } from "react";
import Bracket from "./Bracket";
import QualifiedTeam from "../Autres/QualifiedTeam";
import { motion } from "framer-motion";
import { TrophyIcon } from "@heroicons/react/24/solid";

export default function Finale() {
  const [huitiemeTeam, setHuitiemeTeam] = useState({
    gagnantTeam: [],
    perdantTeam: [],
  });
  const [equipeFinale, setEquipeFinale] = useState([]);

  // Récupération équipes qualifiées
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

  // Récupération équipes de la finale
  useEffect(() => {
    try {
      axios
        .get("http://localhost:5000/getFinaleTeam")
        .then((res) => setEquipeFinale(res.data));
    } catch (error) {
      console.log(error);
    }
  }, []);

  return (
    <div className="relative mt-[-50px] min-h-screen bg-gradient-to-r from-[#010c06] via-[#031a0f] to-[#062513]s text-white overflow-hidden">
      {/* Décors lumineux spéciaux */}
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-yellow-500/10 rounded-full blur-3xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-green-500/20 rounded-full blur-3xl"
        animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* Titre principal */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center pt-28"
      >
        <div className="flex justify-center items-center gap-4">
          <TrophyIcon className="w-12 h-12 text-yellow-400 drop-shadow-lg" />
          <h1 className="text-5xl md:text-6xl font-extrabold text-yellow-400 drop-shadow-xl">
            Grande Finale
          </h1>
          <TrophyIcon className="w-12 h-12 text-yellow-400 drop-shadow-lg" />
        </div>
        <p className="text-gray-400 text-lg mt-2 italic">
          Le moment de vérité ⚡
        </p>
      </motion.div>

      {/* Équipes qualifiées */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="max-w-5xl mx-auto px-6 mt-10"
      >
        <QualifiedTeam huitiemeTeam={huitiemeTeam} equipe={equipeFinale} />
      </motion.div>

      {/* Bracket - uniquement la finale */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="max-w-4xl mx-auto mt-16 px-6"
      >
        <Bracket
          matchs={[
            {
              equipe1: "Vainqueur Demi 1",
              equipe2: "Vainqueur Demi 2",
              date: "05 Octobre 2025",
            },
          ]}
        />
      </motion.div>

      {/* Zone vainqueur teaser */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-500 text-black px-8 py-4 rounded-2xl shadow-2xl"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <p className="text-xl font-bold flex items-center gap-2">
          🏆 Qui soulèvera la coupe ?
        </p>
      </motion.div>
    </div>
  );
}

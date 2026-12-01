import axios from "axios";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Footer from "./Autres/Footer";

export default function CalendrierPro() {
  const [matchs, setMatchs] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/programMatch")
      .then((res) => setMatchs(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="min-h-screen pt-[150px] bg-gradient-to-r from-[#010c06] via-[#031a0f] to-[#062513] drop-shadow-[0_0_0px_rgba(0,255,100,0.4)]">
      {/* SECTION TEXTE EN HAUT */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto mb-10 p-8  bg-gradient-to-r from-gray-300 via-white to-gray-300  rounded-3xl shadow-2xl border border-white/10 relative overflow-hidden"
      >
        <motion.div
        className="absolute -top-10 -left-10 w-40 h-40 bg-lime-700 rounded-full opacity-20 animate-pulse-slow"
        initial={{ scale: 0 }}
        animate={{ scale: 1.2 }}
        transition={{ repeat: Infinity, duration: 6, repeatType: "mirror" }}
      />
      <motion.div
        className="absolute -bottom-10 -right-10 w-56 h-56 bg-green-900 rounded-full opacity-20 animate-pulse-slow"
        initial={{ scale: 0 }}
        animate={{ scale: 1.1 }}
        transition={{ repeat: Infinity, duration: 8, repeatType: "mirror" }}
      />
        <motion.h2
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-extrabold text-gray-500 mb-4 drop-shadow-lg text-center"
        >
          Programme des Matchs à Venir
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-black text-sm md:text-base leading-relaxed text-center"
        >
          Retrouvez ici tous les matchs programmés pour le tournoi en cours. 
          Chaque carte vous montre les équipes, la date et l’heure du match, ainsi que le score lorsqu'il est disponible.
        </motion.p>
      </motion.div>
      

      {/* LISTE DES MATCHS */}
      {matchs.length > 0 ? (
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="flex flex-col items-center pt-[70px] gap-20 pb-5"
        >
          {matchs.map((m, i) => (
            <MatchCard key={i} match={m} />
          ))}
        </motion.div>
      ) : (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-white text-lg md:text-xl my-16"
        >
          Pas encore de match prévu pour le moment. Revenez plus tard.
        </motion.p>
      )}

      <Footer/>
    </div>
  );
}

// COMPOSANT CARTE MATCH 
function MatchCard({ match }) {
  const { equipe1, equipe2, date_match, score1, score2 } = match;

  const style1 = score1 > score2 ? { color: "#11e24c" } : score1 < score2 ? { color: "red" } : {};
  const style2 = score2 > score1 ? { color: "#11e24c" } : score2 < score1 ? { color: "red" } : {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, boxShadow: "0px 0px 25px rgba(0,255,255,0.4)" }}
      transition={{ duration: 0.5 }}
      className="flex flex-col md:flex-row items-center mt-[-60px] justify-between bg-gradient-to-r from-[#130d1f] via-[#084427] to-[#130d1f] drop-shadow-[0_0_0px_rgba(0,255,100,0.4) rounded-2xl p-6  hover:shadow-cyan-500/50  w-full md:w-[700px]"
    >
      {/* ÉQUIPE 1 */}
      <div className="flex flex-col items-center w-1/3">
        <div className=" rounded-full w-16 h-16 flex items-center justify-center font-bold text-xl text-gray-900">
          <img src="IspmClash.png" alt="" className=" mx-auto rounded-full shadow-lg border-4 border-orange-400 bg-black object-cover mb-3"/>
        </div>
        <p className="text-white font-semibold mt-2">{equipe1}</p>
      </div>

      {/* SCORE */}
      <div className="flex flex-col items-center w-1/3">
        <div className="flex items-center justify-center gap-4 mb-2 text-2xl md:text-3xl font-bold text-white">
          <p style={style1}>{score1 ?? "-"}</p>
          <span>:</span>
          <p style={style2}>{score2 ?? "-"}</p>
        </div>
        <p className="text-gray-300 text-sm">{new Date(date_match).toLocaleDateString()}</p>
      </div>

      {/* ÉQUIPE 2 */}
      <div className="flex flex-col items-center w-1/3">
      <div className=" rounded-full w-16 h-16 flex items-center justify-center font-bold text-xl text-gray-900">
          <img src="IspmClash.png" alt="" className=" mx-auto rounded-full shadow-lg border-4 border-orange-400 bg-black object-cover mb-3"/>
        </div>
        <p className="text-white font-semibold mt-2">{equipe2}</p>
      </div>
    </motion.div>
  );
}

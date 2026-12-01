import axios from "axios";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Classement() {
  const [rankStats, setRankStat] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [tournois, setTournois] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/getTournois').then(res => setTournois(res.data));
  }, [])

  const fetchData = async (page) => {
    setLoading(true);
    try {
      const { data } = await axios.get(`http://localhost:5000/getClassement?page=${page}`);
      setRankStat((prevData) => [...prevData, ...data]);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(page);
  }, [page]);

  const loadMore = () => setPage((p) => p + 1);

  return (
    <div className="min-h-screen relative bg-gradient-to-r from-[#1f4e21] via-[#031a0f] to-[#1f4e21] drop-shadow-[0_0_0px_rgba(0,255,100,0.4)  mt-[-40px] pt-[150px] overflow-hidden">
      {/* BACKGROUND ANIMÉ GRADIENT */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl  mx-auto mb-12 p-8 bg-gradient-to-r from-gray-300 via-white to-gray-300 rounded-3xl shadow-2xl relative overflow-hidden"
      >
        <motion.div
          className="absolute -top-10 -left-10 w-40 h-40 bg-lime-700 rounded-full opacity-20 animate-pulse"
          initial={{ scale: 0 }}
          animate={{ scale: 1.2 }}
          transition={{ repeat: Infinity, duration: 6, repeatType: "mirror" }}
        />
        <motion.div
          className="absolute -bottom-10 -right-10 w-56 h-56 bg-green-900 rounded-full opacity-20 animate-pulse overflow-hidden"
          initial={{ scale: 0 }}
          animate={{ scale: 1.1 }}
          transition={{ repeat: Infinity, duration: 8, repeatType: "mirror" }}
        />

        <motion.h2
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-extrabold text-gray-500 mb-4 drop-shadow-lg  text-center"
        >
          Classement général !
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-black text-sm md:text-base leading-relaxed"
        >

          Découvrez le classement complet des équipes du tournoi en cours. Les trois premières équipes
          sont mises en avant avec un badge spécial. Suivez les performances et points de chaque équipe.
        </motion.p>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "60%" }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="h-1 bg-white/50 rounded-full mt-6 mx-auto"
        />
      </motion.div>
      {tournois.length > 0 ?
        <>
          {/* TABLEAU DES ÉQUIPES */}
          {rankStats.length > 0 ? (
            <div className="max-w-6xl overflow-x-auto mx-auto my-10 ">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.1 } },
                }}
                className="min-w-[850px] p-6 bg-slate-900 bg-opacity-80 backdrop-blur-md rounded-3xl shadow-2xl"
              >
                <Entete />
                {rankStats.map((stat, i) => (
                  <StatEquip key={i} rank={i + 1} data={stat} />
                ))}

                {loading && (
                  <p className="text-center text-gray-300 mt-4 animate-pulse">Chargement...</p>
                )}

                <div className="text-center mt-6">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={loadMore}
                    className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg shadow-md transition-all"
                  >
                    Voir plus
                  </motion.button>
                </div>
              </motion.div>
            </div>
          ) : (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-xl font-semibold text-white mt-20"
            >
              Pas encore de tournois en cours pour le moment. Revenir plus tard.
            </motion.p>
          )}
        </>
        :
        <p className=" font-semibold w-1/2 mx-auto text-2xl px-10 py-5 bg-slate-500 rounded text-center">Aucun tournois en cours ou créé pour l'instant</p>

      }
    </div>
  );
}

// LIGNE DE CLASSEMENT AVEC ANIMATION
export function StatEquip({ rank, data }) {
  const { nom_equipe, match_joue, gagne, defaite, draw, but_pour, but_contre, diff, points } = data;
  const badgeColors = ["bg-yellow-400", "bg-gray-400", "bg-orange-500"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ scale: 1.02, boxShadow: "0px 0px 20px rgba(0,255,255,0.3)" }}
      transition={{ duration: 0.4 }}
      className="flex items-center justify-between text-white bg-slate-800 rounded-xl my-2 px-5 py-3 shadow-md hover:bg-slate-700 transition-all"
    >
      <div
        className={`w-12 h-12 flex items-center justify-center font-bold text-lg rounded-full mr-4 ${rank <= 3 ? badgeColors[rank - 1] : "bg-slate-700"}`}
      >
        {rank}
      </div>
      <div className="w-16 text-[14px] text-center font-semibold">{nom_equipe}</div>
      <div className="w-12 text-center">{match_joue}</div>
      <div className="w-12 text-center">{gagne}</div>
      <div className="w-12 text-center">{defaite}</div>
      <div className="w-12 text-center">{draw}</div>
      <div className="w-12 text-center">{but_pour}</div>
      <div className="w-12 text-center">{but_contre}</div>
      <div className="w-12 text-center">{diff}</div>
      <div className="w-12 text-center font-bold">{points}</div>
    </motion.div>
  );
}

// EN-TÊTE DU TABLEAU
export function Entete() {
  const headers = ["#", "Équipe", "MJ", "G", "D", "N", "BP", "BC", "Diff.", "PTS"];
  return (
    <div className="flex text-white font-bold mb-4">
      {headers.map((h, i) => (
        <div key={i} className={`flex-1 text-center ${i === 1 ? "text-left pl-4" : ""}`}>
          {h}
        </div>
      ))}
    </div>
  );
}
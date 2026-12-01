import axios from "axios";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaFutbol } from "react-icons/fa";
import Footer from "./Autres/Footer";
export default function Resultats() {
  const [result, setResult] = useState([]);


  const [filtre, setFiltre] = useState('')
  const handleFilter = (e) => {
    setFiltre(e.target.value)
  }
  useEffect(() => {
    try {
      axios.get('http://localhost:5000/getFilterResult', { params: { filtre: filtre } })
        .then(res => setResult(res.data))
      } catch (error) {
        console.log(error)
      }
    }, [filtre])
  console.log(filtre)
  const [phase, setPhase] = useState()
  useEffect(() => {
    try {
      axios.get('http://localhost:5000/getPhaseTournois')
        .then(res => setPhase(res.data))
    } catch (error) {
      console.log(error)
    }
  }, [])
  const filtreTab = ['classement', 'huitieme', 'quart', 'demi', 'finale']
  const indexPhase = filtreTab.indexOf(phase)

  const goals = []
  result.map(r => {
    goals.push(r.buteur)
  })
  console.log(goals)


  // useEffect(() => {
  //   axios.get("http://localhost:5000/results").then((res) => setResult(res.data)).catch(console.log);
  // }, []);

  return (
    <div className="min-h-screen  pt-[150px]  bg-gradient-to-r from-[#030c01] via-[#031a0f] to-[#062513] drop-shadow-[0_0_0px_rgba(0,255,100,0.4)]  space-y-12">

      {/* TITRE */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl  mx-auto mb-12 p-8 bg-gradient-to-r from-gray-300 via-white to-gray-300 rounded-3xl shadow-2xl relative overflow-hidden"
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
          className="text-3xl md:text-4xl font-extrabold text-gray-500 mb-4 drop-shadow-lg  text-center"
        >
          Bienvenue dans la page résultats !
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-black text-sm md:text-base leading-relaxed"
        >
          Retrouvez ici tous les résultats et classements de vos équipes favorites.
          Abonnez-vous à notre newsletter pour ne rien manquer des matchs et des tournois !
        </motion.p>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "60%" }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="h-1 bg-white/50 rounded-full mt-6 mx-auto"
        />
      </motion.div>
      <div className="w-full text-center laptop:text-start">
        <select className="laptop:ml-8 text-sm laptop:text-[15px] w-[130px] laptop:w-[170px] bg-black/10 border rounded" name="filtre" value={filtre} onChange={handleFilter}>
          <option className="text-black text-sm laptop:text-[15px] font-semibold px-3" value="Tous">Tous</option>
          <option className="text-black text-sm laptop:text-[15px] font-semibold px-3" name="0" value="classement">Classement</option>
          <option className={`text-black text-sm laptop:text-[15px] font-semibold px-3 ${1 > indexPhase && 'text-gray-700'}`} name="1" disabled={1 > indexPhase} value="huitieme">Huitieme</option>
          <option className={`text-black text-sm laptop:text-[15px] font-semibold px-3 ${2 > indexPhase && 'text-gray-700'}`} name="2" disabled={2 > indexPhase} value="quart">Quart</option>
          <option className={`text-black text-sm laptop:text-[15px] font-semibold px-3 ${3 > indexPhase && 'text-gray-700'}`} name="3" disabled={3 > indexPhase} value="demi">Demi</option>
          <option className={`text-black text-sm laptop:text-[15px] font-semibold px-3 ${4 > indexPhase && 'text-gray-700'}`} name="4" disabled={4 > indexPhase} value="finale">Finale</option>
        </select>
      </div>
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-extrabold text-white text-center drop-shadow-lg"
      >
        Résultats des Matchs
      </motion.h1>

      {/* TIMELINE */}
      <div className="relative max-w-4xl mx-auto">
        {/* Ligne verticale */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-white/20 h-full"></div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="flex flex-col gap-8"
        >
          {result.length > 0 ? result.map((r, i) => <TimelineMatch key={i} data={r} />)
            : <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-white text-lg mt-20">
              Pas encore de match terminé. Revenez plus tard.
            </motion.p>}
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}

function TimelineMatch({ data }) {
  const { phases, date_match, equipe1, equipe2, score1, score2, buteur } = data;

  const style1 = score1 > score2 ? { color: "#11e24c" } : score1 < score2 ? { color: "#ff4c4c" } : {};
  const style2 = score2 > score1 ? { color: "#11e24c" } : score2 < score1 ? { color: "#ff4c4c" } : {};

  const buteurs1 = buteur.filter((b) => b.equipe === equipe1);
  const buteurs2 = buteur.filter((b) => b.equipe === equipe2);

  return (


    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.5 }}
      className="relative bg-gradient-to-r from-[#130d1f] via-[#084427] to-[#130d1f] drop-shadow-[0_0_0px_rgba(0,255,100,0.4) rounded-2xl p-6 shadow-2xl hover:shadow-cyan-500/50 w-full md:w-3/4 mx-auto"
    >
      {/* Cercle sur la timeline */}
      <div className="absolute left-1/2 transform -translate-x-1/2 -top-4 w-8 h-8 bg-cyan-500 rounded-full shadow-lg flex items-center justify-center">
        <FaFutbol className="text-white" />
      </div>

      {/* Match */}
      <div className="flex flex-row items-center justify-between gap-4 md:gap-6 mt-4">
        <TeamColumn name={equipe1} buteurs={buteurs1} score={score1} style={style1} />
        <div className="text-gray-400 font-bold text-[10px] md:text-sm">{phases.toUpperCase()} {phases === 'classement' ? "GENERALE" : ""}</div>
        <TeamColumn name={equipe2} buteurs={buteurs2} score={score2} style={style2} />
      </div>

      {/* Date */}
      <p className="text-gray-300 text-xs md:text-sm text-center mt-3">Date : {date_match.split("T")[0]}</p>
    </motion.div>
  );
}

function TeamColumn({ name, buteurs, score, style }) {
  return (
    <div className="flex flex-col items-center relative">
      <p className="text-white font-semibold">{name}</p>
      <p className="text-white font-bold text-lg md:text-xl" style={style}>{score}</p>
      {buteurs.length > 0 && (
        <div className="relative group mt-1">
          <span className="text-xs text-cyan-400 p-2 underline cursor-pointer">Buteurs</span>
          <motion.div
            whileHover={{ opacity: 1, y: 0 }}
            className="absolute hidden group-hover:block text-center bg-gray-800 text-white text-xs rounded p-2 -right-10 mt-1 z-50 min-w-[120px] shadow-lg"
          >
            {buteurs.map((b, i) => <p key={i}>{b.minute}' {b.nom_joueur}</p>)}
          </motion.div>
        </div>
      )}
    </div>
  );
}

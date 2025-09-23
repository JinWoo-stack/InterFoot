import { useEffect, useState } from "react";
import { ArrowRightIcon } from '@heroicons/react/20/solid';
import { StatEquip, Entete } from "./Phases/Classement";
import axios from "axios";
import ScrollToTopButton from "./Autres/ScrollToTopButton";
import Footer from "./Autres/Footer";
import { useNavigate } from 'react-router-dom';
import { motion } from "framer-motion";

export default function Home() {
  const [bestRank, setBestRank] = useState([]);
  const [result, setResult] = useState([]);
  const [tournois, setTournois] = useState([]);
  const [match, setMatch] = useState([]);
  const [phase, setPhase] = useState();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:5000/matchCree').then(res => setMatch(res.data));
    axios.get('http://localhost:5000/getBestClassement').then(res => setBestRank(res.data));
    axios.get('http://localhost:5000/results').then(res => setResult(res.data));
    axios.get('http://localhost:5000/getTournois').then(res => setTournois(res.data));
    axios.get('http://localhost:5000/getPhaseTournois').then(res => setPhase(res.data));
  }, []);

  const lastResult = result.length > 0 ? result.slice(-5) : [];
  const voirMatchs = () => navigate('/calendrier');

  return (
    <div className="w-full font-sans text-gray-800">

      {/* HEADER ANIME */}
      <header className="relative h-[750px] overflow-hidden font-sans">
        <motion.img
          src="ter1.jpg"
          alt="Header Background"
          className="absolute inset-0 w-full h-full object-cover brightness-75"
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 25, repeat: Infinity, repeatType: "reverse" }}
        />

        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              "linear-gradient(135deg, rgba(0,0,0,0.8), rgba(0,0,0,0.5))",
              "linear-gradient(135deg, rgba(0,0,0,0.6), rgba(0,0,0,0.7))",
            ],
          }}
          transition={{ duration: 12, repeat: Infinity, repeatType: "mirror" }}
        />

        <div className="relative z-10 flex flex-col justify-center items-center h-full text-center px-6">
          <motion.h1
            className="text-5xl  md:text-7xl font-extrabold text-white drop-shadow-xl"
          >
            ISPM {"Clash".split("").map((letter, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: i * 0.08,
                  type: "spring",
                  stiffness: 100,
                }}
                className="inline-block bg-gradient-to-r from-orange-300 to-orange-700 bg-clip-text text-transparent"
              >
                {letter}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-6 text-lg md:text-2xl text-gray-200 max-w-2xl"
          >
            Suivez les{" "}
            <motion.span whileHover={{ scale: 1.2, color: "#84cc16" }} className="font-semibold">
              matchs
            </motion.span>
            , les{" "}
            <motion.span whileHover={{ scale: 1.2, color: "#84cc16" }} className="font-semibold">
              résultats
            </motion.span>{" "}
            et les{" "}
            <motion.span whileHover={{ scale: 1.2, color: "#84cc16" }} className="font-semibold">
              équipes
            </motion.span>{" "}
            de football de l’ISPM ⚽
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.1, boxShadow: "0 0 25px #84cc16" }}
            whileTap={{ scale: 0.95 }}
            onClick={voirMatchs}
            className="mt-10 px-10 py-4 rounded-full text-lg font-bold text-black
                       bg-gradient-to-r from-lime-400 via-green-500 to-lime-600
                       shadow-xl hover:shadow-2xl transition-all"
          >
            Voir les matchs <ArrowRightIcon className="w-6 h-6 inline ml-2" />
          </motion.button>
        </div>
      </header>

      {/* Podium */}
      {phase === 'classement' &&
        <div className="relative flex flex-col md:flex-row justify-center items-center gap-6 mb-20 z-20">
          {bestRank.slice(0, 3).map((rank, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 80, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ scale: 1.08, rotate: 1 }}
              transition={{ delay: i * 0.2, type: "spring", stiffness: 80 }}
              className={`relative bg-white/20 backdrop-blur-xl shadow-2xl rounded-3xl px-8 py-10 w-[260px] text-center cursor-pointer ${i === 0
                ? "order-2 md:order-2 scale-110 border-4 border-yellow-400 z-20"
                : i === 1
                  ? "order-1 md:order-1 border-2 border-gray-300"
                  : "order-3 md:order-3 border-2 border-orange-400"
                }`}
            >
              {/* Badge position */}
              <motion.div
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ repeat: Infinity, duration: 1.8 }}
                className={`absolute -top-6 left-1/2 -translate-x-1/2 px-6 py-2 rounded-full text-black font-bold text-lg shadow-lg ${i === 0 ? "bg-yellow-400" : i === 1 ? "bg-gray-300" : "bg-orange-400"
                  }`}
              >
                {i + 1}ᵉ
              </motion.div>

              {/* Logo équipe */}
              <motion.img
                src={rank.logo || "IspmClash.png"}
                alt={rank.nom_equipe}
                className="w-24 h-24 mx-auto rounded-full shadow-lg border-4 border-orange-400 bg-black object-cover mb-3"
                whileHover={{ scale: 1.15, rotate: 5 }}
                transition={{ type: "spring", stiffness: 120 }}
              />

              {/* Nom équipe */}
              <h3 className="text-2xl font-bold text-white mt-2 drop-shadow-lg">{rank.nom_equipe}</h3>

              {/* Points */}
              <motion.p
                className="text-3xl font-extrabold text-green-400 mt-2"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.8 }}
              >
                {rank.points} pts
              </motion.p>

              {/* Mini stats */}
              <p className="text-sm text-gray-200 mt-1">
                {rank.gagne}V • {rank.draw}N • {rank.defaite}D
              </p>
            </motion.div>
          ))}
        </div>
      }

      {/* CLASSEMENT */}
      {tournois.length > 0 && phase === "classement" && (
        <section className="relative my-28 overflow-hidden overflow-x-auto ">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative text-3xl md:text-6xl font-extrabold text-center mb-16 text-white drop-shadow-2xl"
          >
            🏆 Classement Général
          </motion.h2>

          <div className="relative max-w-6xl mx-5 min-w-[800px] md:mx-auto bg-white/10 backdrop-blur-xl rounded-xl shadow-2xl z-20 overflow-hidden">
            <table className="w-full text-sm md:text-base text-gray-100">
              <thead className="sticky top-0 bg-gradient-to-r from-green-900 to-bl-500 text-white z-10">
                <tr>
                  {["#", "Équipe", "MJ", "V", "N", "D", "BP", "BC", "Diff", "Pts"].map((th, idx) => (
                    <th key={idx} className="p-4 text-center md:text-left font-semibold">{th}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bestRank.map((rank, i) => (
                  <motion.tr
                    key={i}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07, type: "spring", stiffness: 130 }}
                    className="relative cursor-pointer border-b last:border-none transition-transform duration-300 hover:scale-105 hover:shadow-xl rounded-lg bg-white/20 text-gray-800"
                  >
                    <td className="p-4 font-bold">{i + 1}</td>
                    <td className="p-4 flex items-center gap-3">
                      <motion.img
                        src={rank.logo || "IspmClash.png"}
                        alt={rank.nom_equipe}
                        className="w-10 h-10 rounded-full bg-black border-2 border-orange-400 shadow-md object-cover"
                      />
                      <span className="font-semibold text-lg md:text-base">{rank.nom_equipe}</span>
                    </td>
                    <td className="p-4">{rank.match_joue}</td>
                    <td className="p-4">{rank.gagne}</td>
                    <td className="p-4">{rank.draw}</td>
                    <td className="p-4">{rank.defaite}</td>
                    <td className="p-4">{rank.but_pour}</td>
                    <td className="p-4">{rank.but_contre}</td>
                    <td className="p-4">{rank.diff}</td>
                    <td className="p-4 text-green-500 font-bold">{rank.points}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <motion.p
            className="text-blue-500 font-bold py-2 px-6 rounded-full cursor-pointer"
            onClick={() => navigate('/phase')}
          >
            Voir plus
          </motion.p>
        </section>
      )}

      {/* PROCHAINS MATCHS */}
      {match.length > 0 &&
        <>
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl pt-10 font-bold text-center bg-gray-100"
          >
            Prochain Match
          </motion.h2>

          <div className="flex justify-center bg-gray-100 gap-10 overflow-x-auto px-6 md:px-20 snap-x snap-mandatory py-8">
            {match.map((m, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ scale: 1.05, boxShadow: "0 25px 50px rgba(0,0,0,0.6)" }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="relative flex-none w-[28rem] md:w-[32rem] h-[18rem] rounded-3xl shadow-2xl cursor-pointer snap-center overflow-hidden"
              >
                <motion.img
                  src={m.image || "at.jpg"}
                  alt="match background"
                  className="absolute inset-0 w-full h-full object-cover rounded-3xl"
                  initial={{ scale: 1.05 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 4, repeat: Infinity, repeatType: "mirror" }}
                />
                <p className="absolute w-full flex justify-center text-gray-400 z-50">Phase : {m.phases.toUpperCase()}</p>
                <div className="absolute inset-0 bg-black/50 rounded-3xl"></div>
                <div className="relative z-10 flex h-full items-center justify-between px-6">
                  <div className="flex flex-col items-center w-1/3">
                    <motion.img
                      src={m.logo1 || "IspmClash.png"}
                      alt={m.equipe1}
                      className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-black border-2 border-orange-400 shadow-lg"
                    />
                    <p className="mt-2 font-bold text-white text-lg">{m.equipe1}</p>
                  </div>
                  <div className="flex flex-col items-center justify-center w-1/3 text-center text-white">
                    <p className="text-2xl md:text-7xl font-extrabold bg-gradient-to-r from-orange-400 via-orange-300 to-orange-500 text-transparent bg-clip-text my-2">VS</p>
                    <div className="bg-black p-2 rounded">
                      <p className="text-xs font-bold">{m.date_match.split("T")[0]}</p>
                      <p className="text-xs">à {m.heure || "12:30"}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-center w-1/3">
                    <motion.img
                      src={m.logo2 || "IspmClash.png"}
                      alt={m.equipe2}
                      className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-black border-2 border-orange-400 shadow-lg"
                    />
                    <p className="mt-2 font-bold text-white text-lg">{m.equipe2}</p>
                  </div>
                </div>
                <motion.p
                  whileHover={{ scale: 1.05 }}
                  className="absolute bottom-4 text-blue-500 font-bold py-2 px-6 rounded-full z-10"
                  onClick={() => voirMatchs()}
                >
                  Voir plus
                </motion.p>
              </motion.div>
            ))}
          </div>
        </>}

      {/* DERNIERS MATCHS */}
      {lastResult.length > 0 &&
        <>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl text-gray-800 bg-gray-100 py-10 font-bold text-center"
          >
            Derniers Résultats
          </motion.h2>
          <section className="pb-10 bg-gray-100 relative flex flex-col justify-center overflow-x-auto overflow-y-hidden ">
            <div className="flex gap-4 px-6 md:px-16 snap-x snap-mandatory scroll-smooth">
              {lastResult.map((r, i) => (
                <>
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: i * 0.15 }}
                    className="relative flex-none w-72 md:w-80 h-36 bg-gradient-to-br border border-black from-white/90 to-gray-200 rounded-2xl shadow-lg p-4 flex items-center justify-between snap-center overflow-hidden"
                  >
                    <div className="flex flex-col items-center justify-center w-1/3">
                      <img
                        src="IspmClash.png"
                        alt={r.equipe1}
                        className="w-10 h-10 md:w-12 md:h-12 bg-black rounded-full border-2 border-orange-400"
                      />
                      <p className="mt-1 text-xs md:text-sm font-bold text-center">{r.equipe1}</p>
                    </div>
                    <div className="flex flex-col items-center justify-center w-1/3">
                      <p className="w-full flex justify-center text-gray-700 text-[10px] font-semibold">{r.phases.toUpperCase()}</p>
                      <p className="text-xs text-gray-500">{r.date_match.split("T")[0]}</p>
                      <p className="text-xl md:text-2xl font-bold my-1">{r.score1} - {r.score2}</p>
                    </div>
                    <div className="flex flex-col items-center justify-center w-1/3">
                      <img
                        src="IspmClash.png"
                        alt={r.equipe2}
                        className="w-10 h-10 md:w-12 md:h-12 bg-black rounded-full border-2 border-orange-400"
                      />
                      <p className="mt-1 text-xs md:text-sm font-bold text-center">{r.equipe2}</p>
                    </div>
                  </motion.div>
                </>
              ))}
            </div>
            <motion.p
              whileHover={{ scale: 1.05 }}
              className="absolute -bottom-1 text-blue-500 font-bold cursor-pointer py-4 px-6 rounded-full z-10"
              onClick={() => navigate('/resultat')}
            >
              Voir plus
            </motion.p>
          </section>
        </>}

      <ScrollToTopButton />
      <Footer />
    </div>
  );
}

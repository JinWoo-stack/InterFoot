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
          {tournois.length > 0 ?
          <>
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
                        <th key={idx} className="p-4 text-center font-semibold">{th}</th>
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
                        <td className="p-4 font-bold text-center">{i + 1}</td>
                        <td className="p-4 flex items-center justify-center gap-3">
                          <motion.img
                            src={rank.logo || "IspmClash.png"}
                            alt={rank.nom_equipe}
                            className="w-10 h-10 rounded-full bg-black border-2 border-orange-400 shadow-md object-cover"
                          />
                          <span className="font-semibold text-lg md:text-base">{rank.nom_equipe}</span>
                        </td>
                        <td className="p-4 text-center">{rank.match_joue}</td>
                        <td className="p-4 text-center">{rank.gagne}</td>
                        <td className="p-4 text-center">{rank.draw}</td>
                        <td className="p-4 text-center">{rank.defaite}</td>
                        <td className="p-4 text-center">{rank.but_pour}</td>
                        <td className="p-4 text-center">{rank.but_contre}</td>
                        <td className="p-4 text-center">{rank.diff}</td>
                        <td className="p-4 text-center text-green-500 font-bold">{rank.points}</td>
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

          <div className="bg-gradient-to-r from-[#010c06] via-[#031a0f] to-[#062513] drop-shadow-[0_0_0px_rgba(0,255,100,0.4)]">
            {/* PROCHAINS MATCHS */}
            {match.length > 0 && (
              <>


                <div className="flex flex-col justify-center items-center gap-10 overflow-x-auto px-6 md:px-20 snap-x snap-mandatory py-14">
                  <motion.h2
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-3xl font-extrabold text-center text-white tracking-widest pt-12 pb-6 uppercase drop-shadow-[0_0_25px_rgba(0,255,120,0.5)]"
                  >
                    Prochains Matchs
                  </motion.h2>

                  {match.map((m, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 100, scale: 0.9 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      whileHover={{
                        scale: 1.04,
                        boxShadow: "0 0 50px rgba(0,255,120,0.3)",
                      }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: index * 0.2 }}
                      className="relative flex-none w-[35rem] md:w-[50rem] h-[26rem] rounded-[2rem] shadow-[0_0_30px_rgba(0,255,120,0.2)] cursor-pointer snap-center overflow-hidden border border-green-800/50 backdrop-blur-md transform hover:scale-[1.02] transition-all duration-700"
                    >
                      {/* IMAGE DE FOND */}
                      <motion.img
                        src={m.image || "at.jpg"}
                        alt="match background"
                        className="absolute inset-0 w-full h-full object-cover rounded-[2rem] brightness-[0.35] saturate-125"
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{
                          duration: 8,
                          repeat: Infinity,
                          repeatType: "mirror",
                        }}
                      />

                      {/* GRADIENT OVERLAY */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent rounded-[2rem]" />

                      {/* PHASE DU MATCH */}
                      <p className="absolute top-6 left-1/2 -translate-x-1/2 text-center text-white text-sm uppercase tracking-[4px] font-semibold z-50">
                        Phase : {m.phases.toUpperCase()}
                      </p>

                      {/* CONTENU PRINCIPAL */}
                      <div className="relative z-10 flex h-full items-center justify-between px-10">
                        {/* ÉQUIPE 1 */}
                        <div className="flex flex-col items-center w-1/3">
                          <motion.img
                            src={m.logo1 || "IspmClash.png"}
                            alt={m.equipe1}
                            className="w-28 h-28 md:w-40 md:h-40 rounded-full border-4 border-orange-400 shadow-[0_0_40px_rgba(0,255,100,0.4)] bg-black/60"
                            whileHover={{ rotate: 8, scale: 1.05 }}
                            transition={{ duration: 0.3 }}
                          />
                          <p className="mt-4 font-bold text-white text-xl md:text-2xl uppercase tracking-wide text-center">
                            {m.equipe1}
                          </p>
                        </div>

                        {/* CENTRE VS */}
                        <div className="flex flex-col items-center justify-center w-1/3 text-center text-white">
                          <motion.p
                            className="text-4xl md:text-8xl font-extrabold bg-gradient-to-r from-green-400 via-lime-300 to-green-500 text-transparent bg-clip-text my-4 drop-shadow-[0_0_25px_rgba(0,255,100,0.3)]"
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              repeatType: "mirror",
                            }}
                          >
                            VS
                          </motion.p>
                          <div className="bg-black/70 border border-green-700 px-4 py-3 rounded-lg shadow-inner shadow-green-700/40 backdrop-blur-sm">
                            <p className="text-sm font-semibold text-gray-400">
                              {m.date_match.split("T")[0]}
                            </p>
                            <p className="text-sm text-gray-300 mt-1">
                              ⏰ {m.heure || "12:30"}
                            </p>
                          </div>
                        </div>

                        {/* ÉQUIPE 2 */}
                        <div className="flex flex-col items-center w-1/3">
                          <motion.img
                            src={m.logo2 || "IspmClash.png"}
                            alt={m.equipe2}
                            className="w-28 h-28 md:w-40 md:h-40 rounded-full border-4 border-orange-400 shadow-[0_0_40px_rgba(0,255,100,0.4)] bg-black/60"
                            whileHover={{ rotate: -8, scale: 1.05 }}
                            transition={{ duration: 0.3 }}
                          />
                          <p className="mt-4 font-bold text-white text-xl md:text-2xl uppercase tracking-wide text-center">
                            {m.equipe2}
                          </p>
                        </div>
                      </div>

                      {/* BOUTON VOIR PLUS */}
                      <motion.button
                        whileHover={{
                          scale: 1.1,
                          boxShadow: "0 0 30px rgba(34,197,94,0.7)",
                          y: -3,
                        }}
                        onClick={() => voirMatchs()}
                        className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-gradient-to-r from-green-500 to-lime-400 text-black font-extrabold py-3 px-10 rounded-full tracking-wider uppercase shadow-[0_0_25px_rgba(0,255,120,0.4)] transition-all duration-300"
                      >
                        Voir plus
                      </motion.button>
                    </motion.div>
                  ))}
                </div>
              </>
            )}


            {/* DERNIERS MATCHS */}
            {lastResult.length > 0 && (
              <>
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-3xl md:text-4xl text-white py-10 font-extrabold text-center uppercase tracking-wide]"
                >
                  Derniers Résultats
                </motion.h2>

                <section className="pb-10 bg-gradient-to-b from-[#010c06] via-[#031a0f] to-[#062513] relative flex flex-col justify-center overflow-x-auto overflow-y-hidden">
                  <div className="flex justify-center w-[90%] mx-auto gap-6 px-6 md:px-16 snap-x snap-mandatory overflow-x-auto scroll-smooth">
                    {lastResult.map((r, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 30, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.15 }}
                        whileHover={{
                          scale: 1.03,
                          boxShadow: "0 0 25px rgba(0,255,100,0.3)",
                          background:
                            "linear-gradient(135deg, rgba(10,40,20,0.95), rgba(0,0,0,0.8))",
                        }}
                        className="relative flex-none w-72 md:w-80 h-36 
              bg-gradient-to-br from-black/80 to-[#0a1f14] border border-green-700/40 
              rounded-2xl shadow-lg shadow-green-800/20 p-4 
              flex items-center justify-between snap-center 
              backdrop-blur-sm transition-all duration-500 overflow-hidden"
                      >
                        {/* Équipe 1 */}
                        <div className="flex flex-col items-center justify-center w-1/3">
                          <img
                            src={r.logo1 || "IspmClash.png"}
                            alt={r.equipe1}
                            className="w-10 h-10 md:w-12 md:h-12 bg-black rounded-full border-2 border-orange-400 shadow-[0_0_15px_rgba(0,255,100,0.4)]"
                          />
                          <p className="mt-1 text-[11px] md:text-sm font-bold text-white text-center uppercase">
                            {r.equipe1}
                          </p>
                        </div>

                        {/* Score et infos */}
                        <div className="flex flex-col items-center justify-center w-1/3">
                          <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">
                            {r.phases.toUpperCase()}
                          </p>
                          <p className="text-[10px] text-gray-500">
                            {r.date_match.split("T")[0]}
                          </p>
                          <div
                            className={`text-2xl md:text-3xl font-extrabold my-1 tracking-wider text-lime-500`}
                          >
                            {r.score1} - {r.score2}
                          </div>
                        </div>

                        {/* Équipe 2 */}
                        <div className="flex flex-col items-center justify-center w-1/3">
                          <img
                            src={r.logo2 || "IspmClash.png"}
                            alt={r.equipe2}
                            className="w-10 h-10 md:w-12 md:h-12 bg-black rounded-full border-2 border-orange-400 shadow-[0_0_15px_rgba(0,255,100,0.4)]"
                          />
                          <p className="mt-1 text-[11px] md:text-sm font-bold text-white text-center uppercase">
                            {r.equipe2}
                          </p>
                        </div>

                        {/* Effet Glow */}
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-green-500/10 via-transparent to-transparent pointer-events-none"></div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Bouton Voir plus */}
                  <motion.button
                    whileHover={{
                      scale: 1.08,
                      boxShadow: "0 0 30px rgba(0,255,120,0.6)",
                      y: -2,
                    }}
                    transition={{ duration: 0.3 }}
                    onClick={() => navigate("/resultats")}
                    className="mx-auto mt-8 bg-gradient-to-r from-green-500 to-lime-400 text-black font-extrabold py-2 px-8 rounded-full tracking-wider uppercase shadow-[0_0_25px_rgba(0,255,120,0.4)] transition-all duration-300"
                  >
                    Voir plus
                  </motion.button>
                </section>
              </>
            )}
          </div>
          </>
         : 
         <p className="font-semibold text-2xl px-10 py-5 bg-slate-500 rounded text-center">Aucun tournois en cours ou créé pour l'instant</p>
         }
         
      <ScrollToTopButton />
      <Footer />
    </div>
  );
}

import axios from "axios";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Carte Match avec style pro + logique originale
function MatchCard({ equipe1, equipe2, score }) {
  // Logique de détermination du gagnant du bracket original
  const isEquipe1Winner = score && (
    (score.score1 > score.score2) || 
    (score.score1 === score.score2 && score.score_tab1 > score.score_tab2)
  );
  const isEquipe2Winner = score && (
    (score.score2 > score.score1) || 
    (score.score1 === score.score2 && score.score_tab2 > score.score_tab1)
  );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(34,197,94,0.6)" }}
      className="relative bg-gradient-to-br from-slate-900 to-slate-800 text-white 
                 rounded-xl shadow-lg p-3 w-44 border border-green-600/30"
    >
      {/* Équipe 1 */}
      <p
        className={`font-semibold text-center ${
          isEquipe2Winner ? "text-gray-400" : "text-white"
        }`}
      >
        {equipe1}
      </p>

      {/* Score - logique du bracket original */}
      {score && score.status === 'terminé' ? (
        score.score1 !== score.score2 ? (
          <div className="flex justify-center items-center gap-2 text-sm mt-1">
            <span>{score.score1}</span>
            <span className="font-bold">-</span>
            <span>{score.score2}</span>
          </div>
        ) : (
          <div className="flex justify-center items-center gap-2 text-sm mt-1">
            <div className="flex gap-1 justify-center items-center">
              <span>{score.score1}</span>
              <span className="font-bold">-</span>
              <span>{score.score2}</span>
            </div>
            <div className="flex gap-1 justify-center items-center ml-2">
              <span className="text-xs text-lime-400 font-bold">TAB:</span>
              <span className="text-xs text-lime-400">{score.score_tab1}</span>
              <span className="text-xs text-lime-400">-</span>
              <span className="text-xs text-lime-400">{score.score_tab2}</span>
            </div>
          </div>
        )
      ) : score ? (
        <p className="text-gray-400 text-xs py-1 text-center">En cours...</p>
      ) : (
        <p className="text-gray-500 text-xs py-1 text-center">vs</p>
      )}

      {/* Équipe 2 */}
      <p
        className={`font-semibold text-center ${
          isEquipe1Winner ? "text-gray-400" : "text-white"
        }`}
      >
        {equipe2}
      </p>
    </motion.div>
  );
}

// Round avec style moderne
function Round({ title, matches, scores, gapY, className = "", line = "" }) {
  return (
    <div className="relative pl-6">
      <motion.h3
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-lg font-bold mb-6 text-center text-green-400 uppercase"
      >
        {title}
      </motion.h3>
      <div className={`flex flex-col gap-${gapY} ${className}`}>
        {matches.map((match, index) => {
          const score = scores.find((s) => s.id_match === match.id_match);
          return (
            <div key={index} className="flex flex-col items-center relative">
              {index % 2 === 1 && (
                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.8 }}
                  className={`${line} bg-gradient-to-b from-green-400 to-emerald-700`}
                />
              )}
              <MatchCard
                equipe1={match.equipe1}
                equipe2={match.equipe2}
                score={score}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Bracket() {
  const [matchs, setMatchs] = useState({
    huitieme: [],
    quart: [],
    demi: [],
    finale: []
  });
  const [scores, setScores] = useState([]);
  
  // Logique des gagnants du bracket original
  const [winner, setWinner] = useState({
    huitieme: [],
    quart: [],
    demi: [],
    finale: []
  });
  
  // Logique du champion du bracket original
  const [champion, setChampion] = useState([]);

  useEffect(() => {
    // Récupération des matchs
    axios.get('http://localhost:5000/matchBracket')
      .then(res => setMatchs({
        huitieme: res.data.huitieme,
        quart: res.data.quart,
        demi: res.data.demi,
        finale: res.data.finale
      }))
      .catch(err => console.log(err));

    // Récupération des scores
    axios.get('http://localhost:5000/getScoreForBracket')
      .then(res => setScores(res.data))
      .catch(err => console.log(err));

    // Récupération des gagnants
    axios.get('http://localhost:5000/getGagnant')
      .then(res => setWinner({
        huitieme: res.data.huitieme,
        quart: res.data.quart,
        demi: res.data.demi,
        finale: res.data.finale
      }))
      .catch(err => console.log(err));

    // Récupération du champion
    axios.get('http://localhost:5000/getChampion')
      .then(res => setChampion(res.data))
      .catch(err => console.log(err));
  }, []);

  // Logique emptyMatchTab du bracket original
  let huitieme = [];
  winner.huitieme.map(m => huitieme.push(m.nom_equipe));
  
  let quart = [];
  winner.quart.map(m => quart.push(m.nom_equipe));
  
  let demi = [];
  winner.demi.map(m => demi.push(m.nom_equipe));

  const emptyMatchTab = (n, phase) => {
    let matchs = [];
    for(let i = 0; i < n * 2; i += 2){
      matchs.push({
        id_match: `${i}`,
        equipe1: phase[i] || 'À venir',
        equipe2: phase[i + 1] || 'À venir'
      });
    }
    return matchs;
  };

  return (
    <div className="overflow-auto py-10 px-4 bg-gradient-to-b from-gray-900 mb-8 via-black to-gray-800 rounded-2xl">
      <div className="flex justify-center items-center gap-12 w-max">
        <Round
          title="Huitièmes"
          matches={matchs.huitieme}
          scores={scores}
          gapY="6"
          line="h-[131px] w-[3px] absolute -top-[75px] left-[180px]"
        />
        <Round
          title="Quarts"
          matches={matchs.quart.length ? matchs.quart : emptyMatchTab(4, huitieme)}
          scores={scores}
          gapY="12"
          className="space-y-28"
          line="h-[265px] w-[3px] absolute -top-[212px] left-[180px]"
        />
        <Round
          title="Demi-finales"
          matches={matchs.demi.length ? matchs.demi : emptyMatchTab(2, quart)}
          scores={scores}
          gapY="24"
          className="space-y-[420px]"
          line="h-[529px] w-[3px] absolute -top-[475px] left-[180px]"
        />
        <Round
          title="Finale"
          matches={matchs.finale.length ? matchs.finale : emptyMatchTab(1, demi)}
          scores={scores}
          gapY="48"
          line="h-[105px] w-[3px] absolute -top-[50px] left-[180px]"
        />
        
        {/* Section Champion avec style moderne */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col justify-center items-center gap-4 ml-8"
        >
          <motion.img 
            src="trophy.png" 
            alt="trophée" 
            width={100} 
            height={100}
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="filter drop-shadow-lg"
          />
          {champion.length > 0 ? (
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-bold text-lg text-yellow-400 text-center bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent"
            >
              {champion[0].champion}
            </motion.p>
          ) : (
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-bold text-lg text-gray-400"
            >
              CHAMPION
            </motion.p>
          )}
        </motion.div>
      </div>
    </div>
  );
}
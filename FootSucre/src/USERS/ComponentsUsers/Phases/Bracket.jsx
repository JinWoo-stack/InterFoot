import axios from "axios";
import { useEffect, useState } from "react";

function MatchCard({ equipe1, equipe2, score }) {
  return (
    <div className="relative bracket-line bg-white p-2 rounded shadow text-center w-40 my-2">
      <p className={`font-semibold ${score && (score.score1 < score.score2 || score.score_tab1 < score.score_tab2) ? 'text-gray-500' : 'text-black'}`}>
        {equipe1}
      </p>

      {(score && score.status === 'terminé' && score.score1 !== score.score2) ? (
        <div className="flex gap-1 justify-center items-center">
          <p className="text-sm text-black">{score.score1}</p>
          <p className="text-lg text-black">-</p>
          <p className="text-sm text-black">{score.score2}</p>
        </div>
      ) :
        (score && score.status === 'terminé' && score.score1 === score.score2) ? (
          <div className="flex justify-center items-center gap-2">
            <div className="flex gap-1 justify-center items-center">
              <p className="text-sm text-black">{score.score1}</p>
              <p className="text-lg text-black">-</p>
              <p className="text-sm text-black">{score.score2}</p>
            </div>
            <div className="flex gap-1 justify-center items-center">
              <p className="text-[10px] text-black font-bold">TAB :</p>
              <p className="text-sm text-black">{score.score_tab1}</p>
              <p className="text-lg text-black">-</p>
              <p className="text-sm text-black">{score.score_tab2}</p>
            </div>
          </div>
        )
          : (
            <p className="text-sm py-[4px]  text-gray-500">vs</p>
          )}

      <p className={`font-semibold ${score && (score.score1 > score.score2 || score.score_tab1 > score.score_tab2) ? 'text-gray-500' : 'text-black'}`}>
        {equipe2}
      </p>
    </div>
  );
}

function Round({ title, matches, scores, gapY, className = '', line = '' }) {
  return (
    <div className="relative pl-6">
      <h3 className="text-lg font-bold mb-4 text-center">{title}</h3>
      <div className={`flex flex-col gap-${gapY} ${className}`}>
        {matches.map((match, index) => {
          const score = scores.find(
            s =>
              s.id_match === match.id_match
          );

          return (
            <div key={index} className="flex flex-col items-center relative">
              {index % 2 === 1 && <div className={`${line}`}></div>}
              <MatchCard equipe1={match.equipe1} equipe2={match.equipe2} score={score} />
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

  useEffect(() => {
    axios.get('http://localhost:5000/matchBracket')
      .then(res => setMatchs({
        huitieme: res.data.huitieme,
        quart: res.data.quart,
        demi: res.data.demi,
        finale: res.data.finale
      }))
      .catch(err => console.log(err));

    axios.get('http://localhost:5000/getScoreForBracket')
      .then(res => setScores(res.data))
      .catch(err => console.log(err));

    axios.get('http://localhost:5000/getGagnant').then(res => setWinner({
      huitieme: res.data.huitieme,
      quart: res.data.quart,
      demi: res.data.demi,
      finale: res.data.finale
    }))
  }, []);

  // Utiliser la colonne gagnant si disponible
  const [winner, setWinner] = useState({
    huitieme: [],
    quart: [],
    demi: [],
    finale: []
  });
  let huitieme = []
  winner.huitieme.map(m => huitieme.push(m.nom_equipe))
  console.log(huitieme)
  let quart = []
  winner.quart.map(m => quart.push(m.nom_equipe))
  let demi = []
  winner.demi.map(m => demi.push(m.nom_equipe))
  const emptyMatchTab = (n, phase ) => {
    let matchs = []
    for(let i = 0; i < n * 2; i += 2){
      matchs.push({
        id_match: `${i}`,
        equipe1: phase[i] || 'A venir',
        equipe2: phase[i + 1] || 'A venir'
      })
    }
    return matchs
  }
  const [champion, setChampion] = useState([])
  useEffect(() => {
    try {
      axios.get('http://localhost:5000/getChampion').then(res => setChampion(res.data))
    } catch (error) {
      console.log(error)
    }
  }, [])
  console.log(champion)


  return (
    <div className="overflow-auto py-6 px-2">
      <div className="flex justify-center items-center gap-10 w-max">
        <Round title="Huitièmes" matches={matchs.huitieme} scores={scores} gapY="6" line="h-[131px] w-[2px] bg-green-700 absolute -top-[75px] left-[180px] " />
        <Round title="Quarts" matches={matchs.quart.length ? matchs.quart : emptyMatchTab(4, huitieme)}
          scores={scores}
          gapY="12"
          className="space-y-28"
          line="h-[265px] w-[2px] bg-green-700 absolute -top-[212px] left-[180px] " />
        <Round title="Demi-finales" matches={matchs.demi.length ? matchs.demi : emptyMatchTab(2, quart)} scores={scores} gapY="24" className="space-y-[420px]" line="h-[529px] w-[2px] bg-green-700 absolute -top-[475px] left-[180px] " />
        <Round title="Finale" matches={matchs.finale.length ? matchs.finale : emptyMatchTab(1, demi)} scores={scores} gapY="48" line="h-[105px] w-[2px] bg-green-700 absolute -top-[50px] left-[180px] " />
        <div className="flex flex-col justify-center items-center gap-2">
          <img src="trophy.png" alt="trophé" width={100} height={100}/>
          {champion.length > 0 ?
            <p className="font-bold text-lg">{champion[0].champion}</p>
            :
            <p>"CHAMPION"</p>
          }
        </div>
      </div>
    </div>
  );
}
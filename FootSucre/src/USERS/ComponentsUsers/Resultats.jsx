import axios from "axios"
import { useEffect, useState } from "react"
import SearchBar from "./Autres/SearchBar"
import Footer from "./Autres/Footer"


export default function Resultats() {

  const [result, setResult] = useState([])
  useEffect(() => {
    try {
      axios.get('http://localhost:5000/results')
        .then(res => setResult(res.data))
    } catch (error) {
      console.log(error)
    }
  }, [])

  return (
    <>
      {result.length > 0 ?
        <div className="my-4 h-full">
          <div className=" h-auto pb-10 ">
            <h1 className="font-bold text-center py-[20px]">Voici les résultats</h1>
            <table className="w-full border overflow-auto">
              <thead className="bg-gray-700 ">
                <th className="tablet:text-lg py-3">Date</th>
                <th className="tablet:text-lg py-3">Equipe1</th>
                <th className="tablet:text-lg py-3">Scores</th>
                <th className="tablet:text-lg py-3">Equipe2</th>
              </thead>
              <tbody>
                {result.map((result, i) => (
                  <ScoreResultat
                    key={i}
                    date={result.date_match.split('T')[0]}
                    equipe1={result.equipe1}
                    equipe2={result.equipe2}
                    scoreEquipe1={result.score1}
                    scoreEquipe2={result.score2}
                    buteurs={result.buteur}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div> :
        <div className="min-h-screen">
          <p className="w-1/2 mx-auto text-xl font-semibold font-sans">Pas encore de match terminer pour le moment. Nous vous suggerons de revenir plus tard</p>
        </div>
      }
      <Footer />
    </>
  )
}

export function ScoreResultat({ date, equipe1, equipe2, scoreEquipe1, scoreEquipe2, buteurs = [] }) {
  const style1 = scoreEquipe1 > scoreEquipe2 ? { color: '#11e24c' } : scoreEquipe1 < scoreEquipe2 ? { color: 'red' } : undefined;
  const style2 = scoreEquipe1 < scoreEquipe2 ? { color: '#11e24c' } : scoreEquipe1 > scoreEquipe2 ? { color: 'red' } : undefined;

  const buteurs1 = buteurs.filter(b => b.equipe === equipe1);
  const buteurs2 = buteurs.filter(b => b.equipe === equipe2);

  return (
    <tr className="bg-gray-500 my-1 border-b border-x-2 hover:bg-slate-400">
      <td className="text-[12px]   tablet:text-sm laptop:text-lg py-2 text-center font-semibold">{date}</td>
      <td className="text-[12px] tablet:text-sm  py-2 text-center font-semibold ">{equipe1}
        {buteurs1.length > 0 &&
          <div className="relative group">
            <span className="text-[9px] text-black underline cursor-pointer">Buteurs</span>
            <div className="absolute hidden w-[60%] group-hover:block bg-gray-800 text-white  text-[9px] tablet:text-xs rounded p-1 top-full left-[20%] mt-1 z-10">
              {buteurs1.map((b, i) => (
                <p key={i} >{b.minute}' {b.nom_joueur}</p>
              ))}
            </div>
          </div>
        }
      </td>

      <td className="flex py-2 gap-2 justify-center">
        <p className="tablet:text-[20px]" style={style1}>{scoreEquipe1}</p>
        <p className="tablet:text-[20px]">-</p>
        <p className="tablet:text-[20px]" style={style2}>{scoreEquipe2}</p>
      </td>
      <td className="text-[12px] tablet:text-sm py-2 text-center font-semibold">{equipe2}
        {buteurs2.length > 0 &&
          <div className="relative group">
            <span className="text-[9px] text-black underline cursor-pointer">Buteurs</span>
            <div className="absolute hidden w-[60%] group-hover:block bg-gray-800 text-white  text-[9px] tablet:text-xs rounded p-1 top-full left-[20%] mt-1 z-10">
              {buteurs2.map((b, i) => (
                <p key={i}  >{b.minute}' {b.nom_joueur}</p>
              ))}
            </div>
          </div>
        }
      </td>
    </tr>
  );
}
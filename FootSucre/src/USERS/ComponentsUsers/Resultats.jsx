import axios from "axios"
import { useEffect, useState } from "react"
import SearchBar from "./Autres/SearchBar"
import Footer from "./Autres/Footer"
import Notif from "../../ADMIN/ComponentsAdmin/Autres/Notif"


export default function Resultats() {

  const [result, setResult] = useState([])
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

  return (
    <>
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
      {result.length > 0 ?
        <div className="my-4 min-h-screen">
          <div className=" h-auto pb-10 ">
            <h1 className="font-bold text-center py-[20px]">Voici les résultats</h1>
            <table className="w-full border overflow-auto">
              <thead className="bg-blue-950">
                <th className="tablet:text-lg py-3">Phase</th>
                <th className="tablet:text-lg py-3">Date</th>
                <th className="tablet:text-lg py-3">Equipe1</th>
                <th className="tablet:text-lg py-3">Scores</th>
                <th className="tablet:text-lg py-3">Equipe2</th>
              </thead>
              <tbody>
                {result.map((result, i) => (
                  <ScoreResultat
                    className={`${i % 2 === 0 ? 'bg-gray-500 h-[60px]' : 'bg-gray-600 h-[60px]'} my-1 border-b border-x-2`}
                    key={i}
                    phase={result.phases.toUpperCase()}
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

export function ScoreResultat({ className, phase, date, equipe1, equipe2, scoreEquipe1, scoreEquipe2, scoreTab1, scoreTab2, buteurs = [] }) {
  const style1 = scoreEquipe1 > scoreEquipe2 ? { color: '#11e24c' } : scoreEquipe1 < scoreEquipe2 ? { color: 'red' } : undefined;
  const style2 = scoreEquipe1 < scoreEquipe2 ? { color: '#11e24c' } : scoreEquipe1 > scoreEquipe2 ? { color: 'red' } : undefined;

  const buteurs1 = buteurs.filter(b => b.equipe === equipe1);
  const buteurs2 = buteurs.filter(b => b.equipe === equipe2);

  return (
    <tr className={className}>
      <td className="text-[10px] laptop:text-[13px] text-blue-950 text-center font-semibold">{phase}</td>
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

      <td className={(scoreTab1 != null && scoreTab2 != null) && "flex flex-col justify-center items-center"}>
        <div className="flex gap-2 justify-center items-center">
          <p className="tablet:text-[20px]" style={style1}>{scoreEquipe1}</p>
          <p className="tablet:text-[20px]">-</p>
          <p className="tablet:text-[20px]" style={style2}>{scoreEquipe2}</p>
        </div>
        {(scoreTab1 != null && scoreTab2 != null) &&
          <div className="flex gap-2 justify-center">
            <p className="text-[10px]">TAB :</p>
            <p className="text-[10px]">{scoreTab1}</p>
            <p className="text-[10px]">-</p>
            <p className="text-[10px]">{scoreTab2}</p>
          </div>
        }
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

const personne = {nom : 'Mahery', age : 24}
const people = [{nom : 'Mahery', age : 23}, {nom : 'Nomena', age : 6},{nom : 'Din', age : 21}]
let inclus = false
for(let i = 0; i < people.length; i++){
  if(personne.nom === people[i].nom && personne.age === people[i].age){
    inclus = true
    break
  }
}
if(inclus){
  console.log('Oui, elle y est')
} else {
  console.log('Non')
}
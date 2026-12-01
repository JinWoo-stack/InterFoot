import { useEffect, useRef, useState } from "react"
import axios from 'axios'
import CreerMatch from "../Matchs/CreerMatch"
import '../../../index.css'
import Matchcreé from "../Matchs/Matchcreé"
import Notif from "../Autres/Notif"


export default function ManageMatch() {

  // //Onglet pour les matchs :
  // const [ongletVisible, setOngletVisible] = useState(0)
  // const onglets = ['Créer un match', 'Match creé']
  // const [active, setActive] = useState(false)
  // const ongletContent = [
  //   <CreerMatch />,
  //   <Matchcreé />
  // ]
  // const handleVisible = (i) => {
  //   setOngletVisible(i)
  // }
  // const [enCours, setEncours] = useState(true)
  // useEffect(() => {
  //   axios.get('http://localhost:5000/getTournoiEnCours').then(res => {
  //     if (res.data === 'ok') {
  //       setEncours(false)
  //     }
  //   })
  // }, [])

  // return (
  //   <>
  //     <div>
  //     <img className='w-[140px] h-[100px] mx-auto' src="../../public/IspmClash.png" alt="Logo de footsucré" />
  //       <div className="mt-10 relative  py-10 mx-10 rounded-xl">
  //         <div className="text-sm laptop:text-lg flex laptop:gap-4 w-full laptop:w-[50%] mx-auto">
  //           {
  //             onglets.map((o, i) => (
  //               <div key={i} className=" w-1/2 ">
  //                 <div className={ongletVisible == i ? "w-40 mb-5 mx-auto text-center bg-slate-800 cursor-pointer rounded-md" : "w-40 mx-auto text-center bg-slate-700 cursor-pointer hover:bg-slate-800 rounded-md"} onClick={() => handleVisible(i)} key={i} >{o}</div>
  //               </div>
  //             ))
  //           }
  //         </div>
  //         {ongletContent[ongletVisible]}
  //         {enCours &&
  //           <div className="absolute top-0 min-h-screen bg-black/50 w-full h-full"></div>
  //         }
  //       </div>
  //     </div>
  //   </>
  //)
  const [seedAssigned, setSeedAssigned] = useState(false)
  const [matchsGenerated, setMatchsGenerated] = useState(false)
  const [seeds, setSeeds] = useState([])
  const [rankingMatchs, setRankingMatchs] = useState([])
  const [date, setDate] = useState('')
  const [tournoiEnCour, setTournoiEnCour] = useState([]);
  const [error, setError] = useState(false)
  const [notif, setNotif] = useState(false)
  const [alert, setAlert] = useState('')


  //Les matchs pour la phase du classement 

  useEffect(() => {
    try {
      axios.get("http://localhost:5000/getTournois").then((res) => setTournoiEnCour(res.data));
    } catch (error) {
      console.log(error);
    }
  }, []);

  useEffect(() => {
    axios.get('http://localhost:5000/isSeedsAndMatchsGenerated')
      .then(res => {
        setSeeds(res.data.seeds);
        setRankingMatchs(res.data.rankingMatchs)
      })
  }, [])
  useEffect(() => {
    if (seeds.length > 0) {
      console.log('first')
      setSeedAssigned(true)
    }
    if (rankingMatchs.length > 0) {
      console.log('first')
      setMatchsGenerated(true)
    }
  })
  console.log(seeds, rankingMatchs)
  const [matchs, setMatchs] = useState([])
  useEffect(() => {
    try {
      axios.get('http://localhost:5000/getMatchsClassement')
        .then(res => setMatchs(res.data))
    } catch (error) {
      console.log(error)
    }
  }, [])

  const assignerSeeds = () => {
    try {
      axios.post('http://localhost:5000/assign-seeds')
        .then(res => {
          setSeedAssigned(true)
          alert(res.data.message)
        })

    } catch (error) {
      console.log(error)
    }
  }
  const genererMatchs = () => {
    try {
      axios.post('http://localhost:5000/generer-matchs')
        .then(res => {
          setMatchsGenerated(true)
          alert(res.data.message)
        })

    } catch (error) {
      console.log(error)
    }
  }
  const handleDate = (e) => {
    setDate(e.target.value)
  }
  const afficherMatch = (match) => {
    if (date != '') {
      try {
        axios.put(`http://localhost:5000/huitiemeDateMatch/${match.id_match}`, { date: date }).then(res => setAlert(res.data))
        setNotif(true)
      } catch (error) {
        console.log(error)
      }
    } else {
      setAlert('Il faut mettre la date du match')
      setNotif(true)
      setError(true)
    }
  }

  return (
    <div className=" flex flex-col justify-center items-center gap-10">
      <Notif notif={notif} alert={alert} setNotif={setNotif} error={error} />
      <img className='w-[160px] h-[120px] rounded-[85%] p-4' src="/IspmClash.png" alt="Logo de IspmClash" />
      {tournoiEnCour.length === 0 ?
        <p className="text-2xl font-semibold text-center mt-10 text-green-600">Veuillez créer un nouveau tournoi dans le menu "Tournois" à gauche</p>
        :
        <>
          <div className="flex justify-between gap-10 mt-[30px]">
            <div><button disabled={seedAssigned} onClick={assignerSeeds} className={seedAssigned ? 'text-center font-semibold px-3 py-1 rounded bg-gray-700 text-gray-500 cursor-not-allowed' : "text-center font-semibold px-3 py-1 rounded bg-green-700"}>Assigner les SEEDS</button></div>
            <div><button disabled={matchsGenerated} onClick={genererMatchs} className={matchsGenerated ? 'text-center font-semibold px-3 py-1 rounded bg-gray-700 text-gray-500 cursor-not-allowed' : 'text-center font-semibold px-3 py-1 rounded bg-orange-600'}>Generer les matchs</button></div>
          </div>
          <div>
            {matchs.length > 0 &&
              <>
                <h1 className="text-center my-2">Les matchs générés pour la phase de classement : <span className="text-green-700 font-bold">{matchs.length}</span> matchs restants</h1>
                {matchs.map((match, index) => (
                  <div key={index} className='flex gap-5 mb-4 laptop:mb-2 justify-center items-center bg-black/45 py-8 px-5 rounded'>
                    <div className='flex flex-col laptop:flex-row laptop:gap-5'>
                      <div className=' text-center rounded w-28 text-lg font-bold'>{match.equipe1}</div>
                      <div className='text-center'>vs</div>
                      <div className=' text-center rounded w-28 text-lg font-bold'>{match.equipe2}</div>
                    </div>
                    <div><input className='bg-transparent border-b-2 border-black text-gray-200' type="date" onChange={handleDate} /></div>
                    <div>
                      <button className={`text-blue-800 font-bold bg-white px-2 rounded`} onClick={(e) => { e.preventDefault(); afficherMatch(match) }}>Afficher</button>
                    </div>
                  </div>
                ))
                }
              </>
            }
          </div>
        </>}
    </div>
  );
}








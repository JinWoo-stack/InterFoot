import axios from "axios"
import { useEffect, useState } from "react"

export default function ManageTournament() {

//TOURNOIS:
const [date, setDate] = useState({
  debut: ''
})

const handleChangeDate = (e) => {
  setDate(prev => ({...prev, [e.target.id] : e.target.value}))
}
const handleClickTournoi = (e) => {
  e.preventDefault()
  try {
    axios.post('http://localhost:5000/tournois', date).then(res => alert(res.data))
  } catch (error) {
    console.log(error)
  }
}

//SELECTIONNER LES NIVEAUX
const [levelTab, setLevelTab] = useState([])
const handleChange = (e) => {
  const { id, checked } = e.target
  if(checked){
    setLevelTab(prev => [...prev, parseInt(id)]) 
  } 
}
const handleClick = (e) => {
  e.preventDefault()
    try {
      axios.post('http://localhost:5000/selectLevel', { niveau: levelTab }).then(res => alert(res.data))
      axios.post('http://localhost:5000/equipeParticipante', { level: levelTab })
    } catch (error) {
      console.log(error)
    }
console.log(levelTab)
}
const [tournoiEnCour, setTournoiEnCour] = useState([])
useEffect(() => {
  try {
      axios.get('http://localhost:5000/getTournois')
          .then(res => setTournoiEnCour(res.data))
  } catch (error) {
      console.log(error)
  } 
}, [])
console.log(tournoiEnCour)

const tournoiBegin = (e) => {
  e.preventDefault()
  try{
    axios.post('http://localhost:5000/classement', {})
  } catch (error) {
    console.log(error)
  }
  setDate({
    debut: ''
  })
  setLevelTab([])
}

/*const [tournoi, setTournoi] = useState([])
const [handleVisible, setHandleVisible] = useState(true)
useEffect(() => {
    axios.get('http://localhost:5000/getTournoi').then(res => setTournoi(res.data))
      console.log(tournoi)
 }, [])*/


  return (
    <> 
    <div className="w-full relative">
      <form className="w-auto laptop:w-[50%] text-center tablet:mx-auto text-sm tablet:text-xl font-mono">
        <div className="mb-10 mt-5 bg-black/50 pb-10">
          <h1 className="bg-green-950 text-cyan-600 py-2 w-full mx-1 text-center tablet:mx-auto text-lg tablet:text-xl font-serif mb-3">Créer un nouveau Tournois</h1>
          <div><label htmlFor="debut">Date de début:</label><br/><input className="my-3 bg-gray-400 px-3 rounded-sm" type="date" id="debut" onChange={handleChangeDate} /></div>
          <button onClick={handleClickTournoi} className="font-semibold bg-orange-400 px-2 rounded-sm">Créer le tournoi</button>
        </div>
        <div className="mb-5 mt-5 bg-black/50 pb-10">
          <h2 className="bg-green-950 text-cyan-600 py-2 w-full mx-1  text-center tablet:mx-auto text-lg tablet:text-xl font-serif mb-3">Séléctionner les niveaux participants</h2>
          <div><input onChange={handleChange} type="checkbox" id="1"/> <label htmlFor="1">1ère année</label></div>
          <div><input onChange={handleChange} type="checkbox" id="2"/> <label htmlFor="2">2ème année</label></div>
          <div><input onChange={handleChange} type="checkbox" id="3"/> <label htmlFor="3">3ème année</label></div>
          <div><input onChange={handleChange} type="checkbox" id="4"/> <label htmlFor="4">4ème année</label></div>
          <div><input onChange={handleChange} type="checkbox" id="5"/> <label htmlFor="5">5ème année</label></div>
          <div><button onClick={handleClick} className="font-semibold bg-orange-400 px-2 rounded-sm">Terminer</button></div>
        </div>
      </form>
      <button onClick={tournoiBegin} className="block text-lg tablet:text-2xl font-bold font-sans bg-blue-800 px-2 my-3 rounded-lg w-auto tablet:w-[300px] mx-auto">Commencer le tournois</button>
      {tournoiEnCour.length > 0 && 
        <div className="absolute top-0 bg-black/85 z-10 w-full h-full rounded-sm mx-auto text-[25px] font-bold text-red-900 flex justify-center items-center">
          Un tournoi en cours
        </div>
      }
    </div>
    
    </>
  )
}

    


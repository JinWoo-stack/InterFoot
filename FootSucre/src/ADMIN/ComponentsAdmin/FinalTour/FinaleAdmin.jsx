import axios from 'axios'
import { useEffect, useState } from 'react'
import ResultMatch from '../RankTour/ResultMatch'
import Notif from '../Autres/Notif'

export default function FinaleAdmin() {
  const [matchFinale, setMatchFinale] = useState([])
  useEffect(() => {
    try {
      axios.get('http://localhost:5000/getMatchfinale')
        .then(res => setMatchFinale(res.data))
    } catch (error) {
      console.log(error.message)
    }
  }, [])

  const [endMatch, setEndMatch] = useState([])
  useEffect(() => {
    axios.get('http://localhost:5000/peutPasserAufinale')
      .then(res => setEndMatch(res.data))
  }, [])
  console.log(endMatch.length)

  const [date, setDate] = useState('')
  const handleDate = (e) => {
    setDate(e.target.value)
  }
  const [notif, setNotif] = useState(false)  
  const [alert, setAlert] = useState('')
  const [error, setError] = useState(false)
  const afficherMatch = (match) => {
    if (date != '') {
      try {
        axios.put(`http://localhost:5000/finaleDateMatch/${match.id_match}`, { date: date }).then(res => setAlert(res.data))
        setNotif(true)
      } catch (error) {
        console.log(error)
      }
    } else {
      setNotif(true)
      setError(true)
      setAlert('Veuillez entrer la date du match')
    }
  }
  console.log(matchFinale)
  const AfficherChampion = () => {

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
  const [statusFinale, setStatusFinale] = useState('')
  const [errorFinal, setErrorFinal] = useState('')
  useEffect(() => {
      axios.get('http://localhost:5000/finaleTerminer')
        .then(res => setStatusFinale(res.data))
        .catch(err => setErrorFinal(err.response.data))
  }, [])
  console.log(errorFinal, ', ' + statusFinale)

  const tournoiEnd = (e) => {
    e.preventDefault()
    if(statusFinale !== '' && errorFinal === ''){
      axios.delete('http://localhost:5000/tournoiEnd')
      setTournoiEnCour([])
    } else {
      setNotif(true)
      setError(true)
      setAlert(errorFinal)
    }
  }
  return (

    <div className='admin h-screen p-10 flex flex-col justify-center items-center'>
      <Notif notif={notif} alert={alert} setNotif={setNotif} error={error}/>
      <h1 className='text-xl font-bold mb-5'>Finale</h1>
      {matchFinale.length > 0 &&
        matchFinale.map((match, index) => (
          <div key={index} className='flex flex-col laptop:flex-row gap-5 mb-2 justify-center items-center'>
            <div className='flex gap-4'>
              <div className=' text-center rounded w-28 bg-green-900'>{match.equipe1}</div>
              <div>vs</div>
              <div className=' text-center rounded w-28 bg-green-900'>{match.equipe2}</div>
            </div>
            <div><input className='bg-transparent border-b-2 border-black text-gray-500' type="date" onChange={handleDate} /></div>
            <div>
              <button className={`text-blue-800 font-bold bg-white px-2 rounded`} onClick={(e) => { e.preventDefault(); afficherMatch(match) }}>Afficher</button>
            </div>
            {console.log(match.id_match)}
          </div>))}
      <ResultMatch />
      <button className='px-4 py-1 bg-orange-600 rounded-lg hover:bg-orange-700 mt-4' onClick={AfficherChampion}>Enregistrer le champion</button>
      <div className='mt-20'>
        <button className='bg-slate-700 px-2 rounded hover:bg-slate-600' onClick={tournoiEnd}>TERMINER LE TOURNOI</button>
      </div>
    </div>
  )
}

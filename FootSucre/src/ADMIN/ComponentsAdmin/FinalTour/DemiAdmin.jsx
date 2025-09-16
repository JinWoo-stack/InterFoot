import axios from 'axios'
import React, { useEffect, useState } from 'react'
import ResultMatch from '../RankTour/ResultMatch'
import Notif from '../Autres/Notif'
import Entete from './Entete/Entete.jsx'

export default function DemiAdmin() {


  const [matchDemi, setMatchDemi] = useState([])
  useEffect(() => {
    try {
      axios.get('http://localhost:5000/getMatchDemi')
        .then(res => setMatchDemi(res.data))
    } catch (error) {
      console.log(error.message)
    }
  }, [])

  const [endMatch, setEndMatch] = useState([])
  useEffect(() => {
    axios.get('http://localhost:5000/peutPasserAufinale')
      .then(res => setEndMatch(res.data))
  }, [])
  const [notif, setNotif] = useState(false)
  const [alert, setAlert] = useState('')
  const [error, setError] = useState(false)

  console.log(endMatch.length)
  const passerAuFinale = () => {
    if (endMatch.length == 0) {
      try {
        axios.put('http://localhost:5000/passerAuFinale').then(res => setAlert(res.data))
        axios.post('http://localhost:5000/matchFinale')
        setNotif(true)
      } catch (error) {
        console.log(error)
      }
    } else {
      setAlert('Les matchs de la quart ne sont pas tous terminé')
      setNotif(true)
      setError(true)
    }
  }
  const [date, setDate] = useState('')
  const handleDate = (e) => {
    setDate(e.target.value)
  }
  const afficherMatch = (match) => {
    if (date != '') {
      try {
        axios.put(`http://localhost:5000/demiDateMatch/${match.id_match}`, { date: date }).then(res => setAlert(res.data))
        setNotif(true)
      } catch (error) {
        console.log(error)
      }
    } else {
      setAlert('Veuillez entrer la date du match')
      setNotif(true)
      setError(true)
    }
  }
  console.log(matchDemi)

  return (

    <div className='admin h-screen p-10 flex flex-col justify-center items-center'>
      <Notif notif={notif} alert={alert} setNotif={setNotif} error={error} />
      <Entete />
      <h1 className='text-xl font-bold mb-5 text-center'>Demi finale</h1>
      {matchDemi.length > 0 &&
        matchDemi.map((match, index) => (
          <div key={index} className='flex gap-5 mb-4 laptop:mb-2 justify-center items-center bg-black/45 py-8 px-5 rounded'>
            <div className='flex flex-col laptop:flex-row laptop:gap-5'>
              <div className=' text-center rounded w-28 text-lg font-bold'>{match.equipe1}</div>
              <div className='text-center'>vs</div>
              <div className=' text-center rounded w-28 text-lg font-bold'>{match.equipe2}</div>
            </div>
            <div><input className='bg-transparent border-b-2 border-black text-gray-500' type="date" onChange={handleDate} /></div>
            <div>
              <button className={`text-blue-800 font-bold bg-white px-2 rounded`} onClick={(e) => { e.preventDefault(); afficherMatch(match) }}>Afficher</button>
            </div>
            {console.log(match.id_match)}
          </div>))}

      <ResultMatch />

      <button className='px-4 py-1 bg-orange-600 rounded-lg hover:bg-orange-700 mt-4' onClick={passerAuFinale}>Passer à la finale</button>
    </div>
  )
}

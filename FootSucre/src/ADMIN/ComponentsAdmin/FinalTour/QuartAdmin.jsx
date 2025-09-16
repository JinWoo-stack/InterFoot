import axios from 'axios'
import React, { useEffect, useState } from 'react'
import ResultMatch from '../RankTour/ResultMatch'
import Notif from '../Autres/Notif'
import Entete from './Entete/Entete'

export default function QuartAdmin() {

  const [matchQuart, setMatchQuart] = useState([])
  useEffect(() => {
    try {
      axios.get('http://localhost:5000/getMatchQuart')
        .then(res => setMatchQuart(res.data))
    } catch (error) {
      console.log(error.message)
    }
  }, [])

  const [endMatch, setEndMatch] = useState([])
  useEffect(() => {
    axios.get('http://localhost:5000/peutPasserAuDemi')
      .then(res => setEndMatch(res.data))
  }, [])
  console.log(endMatch.length)
  const [error, setError] = useState(false)
  const passerAuDemi = () => {
    if (endMatch.length === 0) {
      try {
        axios.put('http://localhost:5000/passerAuDemi').then(res => alert(res.data))
        axios.post('http://localhost:5000/matchDemi')
        location.reload()
      } catch (error) {
        console.log(error)
      }
    } else {
      setAlert('Les matchs de la quart de finale ne sont pas tous terminé')
      setNotif(true)
      setError(true)
    }
  }
  const [date, setDate] = useState('')
  const handleDate = (e) => {
    setDate(e.target.value)
  }
  const [notif, setNotif] = useState(false)
  const [alert, setAlert] = useState('')
  const afficherMatch = (match) => {
    if (date != '') {
      try {
        axios.put(`http://localhost:5000/quartDateMatch/${match.id_match}`, { date: date }).then(res => setAlert(res.data))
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
  console.log(matchQuart)

  return (
    <div className='admin min-h-screen pt-10 flex flex-col justify-center items-center'>
      <Entete />
      <Notif notif={notif} alert={alert} setNotif={setNotif} error={error} />
      <h1 className='text-xl font-bold mb-5 text-center'>Quart de finale</h1>
      {matchQuart.length > 0 &&
        matchQuart.map((match, index) => (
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
            {console.log(match.id_match)}
          </div>))}

      <ResultMatch />

      <div>
        <button className='px-4 py-1 bg-orange-600 rounded-lg hover:bg-orange-700 mt-4 mb-20' onClick={passerAuDemi}>Passer à la demi finale</button>
      </div>
    </div>
  )
}

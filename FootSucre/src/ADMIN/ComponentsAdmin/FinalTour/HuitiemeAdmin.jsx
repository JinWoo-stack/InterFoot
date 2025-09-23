import axios from 'axios'
import { useEffect, useState } from 'react'
import ResultMatch from '../RankTour/ResultMatch'
import Notif from '../Autres/Notif'
import Entete from './Entete/Entete.jsx'

export default function HuitiemeAdmin() {

  useEffect(() => {
    try {
      axios.get('http://localhost:5000/getMatchHuitieme')
        .then(res => setMatchHuitieme(res.data))
    } catch (error) {
      console.log(error.message)
    }
  }, [])

  const generateMatch = (e) => {
    e.preventDefault()
    try {
      axios.post('http://localhost:5000/matchHuitieme').then(res => alert(res.data))
      location.reload()
    } catch (error) {
      console.log(error)
    }
  }

  const [matchHuitieme, setMatchHuitieme] = useState([])
  useEffect(() => {
    try {
      axios.get('http://localhost:5000/getMatchHuitieme')
        .then(res => setMatchHuitieme(res.data))
    } catch (error) {
      console.log(error.message)
    }
  }, [])
  console.log(matchHuitieme)

  const [endMatch, setEndMatch] = useState([])
  useEffect(() => {
    axios.get('http://localhost:5000/peutPasserAuQuart')
      .then(res => setEndMatch(res.data))
  }, [])
  console.log(endMatch.length)
  const [error, setError] = useState(false)
  const [notif, setNotif] = useState(false)
  const passerAuQuart = () => {
    if (endMatch.length == 0) {
      try {
        axios.put('http://localhost:5000/passerAuQuart').then(res => alert(res.data))
        axios.post('http://localhost:5000/matchQuart')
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
  const [alert, setAlert] = useState('')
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
  const [IsMatchHuitieme, setIsmatchHuitieme] = useState([])
  useEffect(() => {
    try {
      axios.get('http://localhost:5000/IsMatchHuitieme')
        .then(res => setIsmatchHuitieme(res.data))
    } catch (error) {
      console.log(error)
    }
  }, [])
  return (
    <div className='admin min-h-screen pt-10 flex flex-col justify-center items-center bg-white'>
      <Notif notif={notif} alert={alert} setNotif={setNotif} error={error}/>
      <Entete />
      <h1 className='text-xl laptop:text-2xl font-bold mb-5'>Huitième de finale</h1>
      {matchHuitieme.length > 0 ?
        matchHuitieme.map((match, index) => (<>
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
          </div>
        </>
        )) :
        (IsMatchHuitieme.length == 0) ?
          <div className={`px-2 rounded bg-green-600`}>
            <button onClick={generateMatch}>Generer les matchs</button>
          </div>
          : ''
      }

      <ResultMatch />

      <button className='px-4 py-1 bg-orange-600 rounded-lg hover:bg-orange-700 mt-4 mb-20' onClick={passerAuQuart}>Passer à la quart de finale</button>
    </div>
  )
}

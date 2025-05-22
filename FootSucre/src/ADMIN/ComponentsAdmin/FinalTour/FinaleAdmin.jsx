import axios from 'axios'
import { useEffect, useState } from 'react'
import ResultMatch from '../RankTour/ResultMatch'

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
  const afficherMatch = (match) => {
    if(date != ''){
      try {
        axios.put(`http://localhost:5000/finaleDateMatch/${match.id_match}`, {date : date})
      } catch (error) {
        console.log(error)
      }
    } else {
      return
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

  const tournoiEnd = (e) => {
    e.preventDefault()
    axios.delete('http://localhost:5000/tournoiEnd')
    setTournoiEnCour([])
  }
  return (

    <div className='admin h-screen'>
      { matchFinale.length > 0 &&
      matchFinale.map((match, index) => (
      <div key={index} className='flex gap-5 mb-2 justify-center'>
        <div className=' text-center rounded w-28 bg-green-900'>{match.equipe1}</div>
        <div>vs</div>
        <div className=' text-center rounded w-28 bg-green-900'>{match.equipe2}</div>
        <div><input type="date" onChange={handleDate}/></div>
        <div>
          <button className={`text-red-400 font-bold bg-slate-600 px-2 rounded`} onClick={(e) =>{e.preventDefault(); afficherMatch(match)}}>Afficher</button>
        </div>
        {console.log(match.id_match)}
      </div>))}

      <ResultMatch />

    <div className='admin h-screen'>
      <button onClick={AfficherChampion}>Afficher le champion</button>
    </div>
    
    <div>
      <button onClick={tournoiEnd}>TERMINER LE TOURNOI</button>
    </div>
    </div>
  )
}

import axios from 'axios'
import React, { useEffect, useState } from 'react'
import ResultMatch from '../RankTour/ResultMatch'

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
  const passerAuDemi = () => {
    if(endMatch.length == 0){
      try {
        axios.put('http://localhost:5000/passerAuDemi').then(res => alert(res.data))
        axios.post('http://localhost:5000/matchDemi')
      } catch (error) {
        console.log(error)
      }
    } else {
      return alert('Les matchs de la quart ne sont pas tous terminé')
    }
  }
  const [date, setDate] = useState('')
  const handleDate = (e) => {
    setDate(e.target.value)
  }
  const afficherMatch = (match) => {
    if(date != ''){
      try {
        axios.put(`http://localhost:5000/quartDateMatch/${match.id_match}`, {date : date}).then(res => alert(res.data))
      } catch (error) {
        console.log(error)
      }
    } else {
      return
    }
  }
  console.log(matchQuart)

  return (
    <div className='admin h-screen'>
      { matchQuart.length > 0 &&
      matchQuart.map((match, index) => (
      <div key={index} className='flex gap-5 mb-2 justify-center'>
        <div className=' text-center rounded w-28 bg-green-900'>{match.equipe1}</div>
        <div>vs</div>
        <div className=' text-center rounded w-28 bg-green-900'>{match.equipe2}</div>
        <div><input className='bg-transparent border-b-2 border-black text-gray-500' type="date" onChange={handleDate}/></div>
        <div>
          <button className={`text-red-400 font-bold bg-slate-600 px-2 rounded`} onClick={(e) =>{e.preventDefault(); afficherMatch(match)}}>Afficher</button>
        </div>
        {console.log(match.id_match)}
      </div>))}

      <ResultMatch />

      <div>
        <button onClick={passerAuDemi}>Passer à la demi finale</button>
      </div>
    </div>
  )
}

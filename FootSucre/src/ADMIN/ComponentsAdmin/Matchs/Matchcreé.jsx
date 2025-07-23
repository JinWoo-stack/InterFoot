import axios from 'axios'
import { useEffect, useState } from 'react'

export default function Matchcreé() {
  const [match, setMatch] = useState([])
  useEffect(() => {
    try {
      axios.get('http://localhost:5000/createdMatch')
        .then(res => setMatch(res.data))
    } catch (error) {
      alert(error.message)
    } 
  }, [])
  
  console.log(match)

  const deleteMatch = (match) => {
    try {
      axios.delete(`http://localhost:5000/deleteMatch/${match.id_match}`)
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <div className='mb-10 mt-10 w-full mx-auto'>
      { match.length > 0 ? match.map((v, i) => (
          <div key={i} className='flex gap-5 mb-2 justify-center'>
              <div className=' text-center rounded w-24 bg-green-900'>{v.date_match.split('T')[0]}</div>
              <div className=' text-center rounded w-28 bg-green-900'>{v.equipe1}</div>
              <div>vs</div>
              <div className=' text-center rounded w-28 bg-green-900'>{v.equipe2}</div>
              <div>
                <button className='text-red-600 font-bold bg-slate-900 px-2 rounded' onClick={(e) =>{e.preventDefault(); deleteMatch(v)}}>Annuler</button>
              </div>
          </div> 
      )) : <div className='w-[200px] mx-auto text-black font-semibold text-center'>AUCUN MATCH CREER</div>} 
    </div>
  )
}


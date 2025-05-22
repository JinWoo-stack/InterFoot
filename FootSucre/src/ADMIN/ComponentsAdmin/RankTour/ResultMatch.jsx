import axios from 'axios'
import { useEffect, useState } from 'react'

export default function Matchcreé() {
  const [match, setMatch] = useState([])
  useEffect(() => {
    axios.get('http://localhost:5000/createdMatch')
      .then(res => setMatch(res.data)) 
  }, [])
   
  return (
    <div className='mt-10'>
      { match.length > 0 ? match.map((v, i) => (
        <>
          <div key={i} className='flex flex-col justify-center items-center mx-auto laptop2:flex laptop2:flex-row laptop2:gap-5 mb-2 '>
              <div className=' text-center rounded w-24 bg-green-900 mb-2'>{v.date_match.split('T')[0]}</div>
              <div className='flex gap-6 mb-2'>
                <div className=' text-center rounded w-28 bg-green-900'>{v.equipe1}</div>
                <div>vs</div>
                <div className=' text-center rounded w-28 bg-green-900'>{v.equipe2}</div>
              </div>
              <MatchScore match={v} equipe1={v.equipe1} equipe2={v.equipe2}/>
          </div> 
        </>
      )) : <div>AUCUN MATCH CREER</div>}
    </div>
  )
}
const MatchScore = ({ match, equipe1, equipe2 }) => {
  const [scroreEquipe1, setScoreEquipe1] = useState('')
  const [scroreEquipe2, setScoreEquipe2] = useState('')
  const handleScore1 = (value) => {
      setScoreEquipe1(value)
  }
  const handleScore2 = (value) => {
      setScoreEquipe2(value)
  }
  const url = {
    'classement' : `http://localhost:5000/scoreMatch/${match.id_match}`,
    'huitieme' : `http://localhost:5000/matchHuitiemeTerminer`,
    'quart' : `http://localhost:5000/matchHuitiemeTerminer`,
    'demi' : `http://localhost:5000/matchHuitiemeTerminer`,
    'finale' : `http://localhost:5000/matchHuitiemeTerminer`
  }
  
  const [phase, setPhase] = useState()
    useEffect(() => {
        try {
            axios.get('http://localhost:5000/getPhaseTournois')
                .then(res => setPhase(res.data))
        } catch (error) {
            console.log(error)
        }
  }, [])
  
  const [scoreTabEquipe1, setScoreTabEquipe1] = useState('')
  const [scoreTabEquipe2, setScoreTabEquipe2] = useState('')
  const handleScoreTab1 = (value) => {
    setScoreTabEquipe1(value)
  }
  const handleScoreTab2 = (value) => {
    setScoreTabEquipe2(value)
  }
  const handleResult = (e) => {
    e.preventDefault()
    if(scroreEquipe1 === '' || scroreEquipe2 === ''){
      console.log('ERREUR')
    }else{
      try {
        axios.put(url[phase], { matchId : match.id_match,scroreEquipe1 : scroreEquipe1, scroreEquipe2 : scroreEquipe2, scoreTabEquipe1 : scoreTabEquipe1, scoreTabEquipe2 : scoreTabEquipe2}).then(res => alert(res.data))
      } catch (error) {
        console.log(error)
      }
      setScoreEquipe1('')
      setScoreEquipe2('')
      setScoreTabEquipe1('')
      setScoreTabEquipe2('')
    }
  }

  const [buteurs, setButeurs] = useState({
    joueur : '',
    minute : '',
    equipe : ''
  })
  const handleChange = (e) => {
    setButeurs(prev => ({...prev, [e.target.name] : e.target.value}))
  }
  const AddButeur = () => {
    try {
      axios.post('http://localhost:5000/AddButeur', {matchId : match.id_match, joueur : buteurs.joueur, minute : buteurs.minute, equipe : buteurs.equipe})
      setButeurs({
        joueur : '',
        minute : '',
        equipe : ''
      })
    } catch (error) {
      console.log(error)
    }
  }

  console.log(buteurs)
  return (
    <>
      <div className='flex gap-10'>
        <div><input className='text-black w-[100px]' type="text" placeholder='ScoreEquipe1' value={scroreEquipe1} onChange={(e) => handleScore1(e.target.value)}/></div>
        <div><input className='text-black w-[100px]' type="text" placeholder='ScoreEquipe2' value={scroreEquipe2} onChange={(e) => handleScore2(e.target.value)}/></div>
      </div>
      {((scroreEquipe1 != 0 || scroreEquipe2 != 0) && (scroreEquipe1 !== '' || scroreEquipe2 !== '')) &&
        <div className='flex flex-col gap-1 mt-2 laptop:mt-0'>
          <div><input className='text-black' type="text" placeholder='joueur' name='joueur' value={buteurs.joueur} onChange={handleChange}/></div>
          <div><input className='text-black' type="text" placeholder='minute' name='minute' value={buteurs.minute} onChange={handleChange}/></div>
          <select className='text-black' name='equipe' value="" onChange={handleChange}>
            <option className='text-black' value="">Equipe</option>
            <option className='text-black' value={equipe1}>{equipe1}</option>
            <option className='text-black' value={equipe2}>{equipe2}</option>
          </select>
          <div><button onClick={AddButeur}>Ajouter un buteur</button></div>
        </div>
      }
      {(scroreEquipe1 === scroreEquipe2 && scroreEquipe1 != '' && scroreEquipe2 != '' && phase != 'classement') && 
        <div className='flex gap-10'>
          <div><input className='text-black w-[100px]' type="text" placeholder='scoreTabEquipe1' value={scoreTabEquipe1} onChange={(e) => handleScoreTab1(e.target.value)}/></div>
          <div><input className='text-black w-[100px]' type="text" placeholder='scoreTabEquipe2' value={scoreTabEquipe2} onChange={(e) => handleScoreTab2(e.target.value)}/></div>
        </div>
      }
      <button className='mt-3 laptop2:mt-0' onClick={handleResult}>Terminé</button>
    </>
  )
}


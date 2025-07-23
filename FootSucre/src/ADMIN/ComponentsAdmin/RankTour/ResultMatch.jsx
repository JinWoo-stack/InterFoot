import axios from 'axios'
import { useEffect, useState } from 'react'
import { PencilIcon, XCircleIcon } from '@heroicons/react/20/solid'


export default function Matchcreé() {
  const [match, setMatch] = useState([])
  useEffect(() => {
    axios.get('http://localhost:5000/createdMatch')
      .then(res => setMatch(res.data)) 
  }, [])
  const [edit, setEdit] = useState(false)
  const [newDate, setNewDate] = useState('')
  const [editActif, setEditActif] = useState(null)
  const [phase, setPhase] = useState()
  useEffect(() => {
      try {
          axios.get('http://localhost:5000/getPhaseTournois')
              .then(res => setPhase(res.data))
      } catch (error) {
          console.log(error)
      }
  }, [])
  const changeDateMatch = (id) => {
    try {
      axios.put('http://localhost:5000/changeDateMatch', {id : id, date : newDate})
      location.reload()
    } catch (error) {
      console.log(error)
    }
  } 
  const [modif, setModif] = useState(false)
   
  return (
    <div className='mt-40'>
      <h1 className='text-xl font-bold mb-5 text-center'>Matchs créée</h1>
      { match.length > 0 ? match.map((v, i) => (
        <>
          <div key={i} className='relative flex flex-col justify-center items-center mx-auto laptop2:flex laptop2:flex-row laptop2:gap-5 mb-2 '>
          <div className={`absolute ${(edit && editActif === v.id_match) ? 'flex justify-center items-center bg-black/80 h-full w-full rounded-lg' : 'hidden'}`}>
            <input onChange={(e) => setNewDate(e.target.value)} value={newDate} className='bg-transparent border-2 rounded mr-2' type="date" />
            <XCircleIcon onClick={() => setEdit(false)} className='cursor-pointer absolute right-1 top-1 w-5 h-5'/>
            <button className='text-green-700 font-bold' onClick={() => changeDateMatch(v.id_match)}>Terminé</button>
          </div>
          <button className='relative' onMouseEnter={() => {setModif(true); setEditActif(v.id_match)}} onMouseLeave={() => setModif(false)} onClick={() => {setEdit(!edit);setEditActif(v.id_match)}}><PencilIcon className='w-6 h-6 mt-[-5px] bg-black p-1 rounded-full'/>
            </button>
              {(modif && editActif === v.id_match) && <p className='text-sm absolute top-0 right-5 laptop:top-6 laptop:-left-2 laptop:right-0'>Modifier la date</p>}
            <div className=' text-center rounded w-24 bg-green-900 mb-2 '>{v.date_match.split('T')[0]}</div>
              <div className='flex gap-6 mb-2'>
                <div className=' text-center rounded w-28 bg-green-900'>{v.equipe1}</div>
                <div>vs</div>
                <div className=' text-center rounded w-28 bg-green-900'>{v.equipe2}</div>
              </div>
              <MatchScore match={v} equipe1={v.equipe1} equipe2={v.equipe2}/>
          </div> 
        </>
      )) : <div className='font-bold text-center'>AUCUN MATCH CREER POUR L'INSTANT</div>}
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


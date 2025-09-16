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
    if (newDate) {
      try {
        axios.put('http://localhost:5000/changeDateMatch', { id: id, date: newDate })
        location.reload()
      } catch (error) {
        console.log(error)
      }
    } else {

    }
  }
  const [modif, setModif] = useState(false)

  return (
    <div className='mt-20'>
      <h1 className='text-xl laptop:text-2xl font-bold mb-5 text-center'>Matchs créée</h1>
      {match.length > 0 ? match.map((v, i) => (
        <>
          <div key={i} className='relative flex flex-col justify-center items-center mx-auto laptop2:flex laptop2:flex-row laptop2:gap-5 mb-2 py-8 px-5 bg-gray-800 rounded'>
            <div className={`absolute ${(edit && editActif === v.id_match) ? 'flex justify-center items-center bg-black/80 h-full w-full rounded-lg' : 'hidden'}`}>
              <input onChange={(e) => setNewDate(e.target.value)} value={newDate} className='bg-white text-blue-800 font-semibold border-2 rounded mr-2' type="date" required />
              <XCircleIcon onClick={() => setEdit(false)} className='cursor-pointer absolute right-1 top-1 w-5 h-5' />
              <button className='text-green-700 font-bold bg-gray-400 rounded px-3 hover:bg-white' onClick={() => changeDateMatch(v.id_match)}>Terminé</button>
            </div>
            <button className='relative' onMouseEnter={() => { setModif(true); setEditActif(v.id_match) }} onMouseLeave={() => setModif(false)} onClick={() => { setEdit(!edit); setEditActif(v.id_match) }}><PencilIcon className='w-6 h-6 mt-[-5px] bg-black p-1 rounded-full' />
            </button>
            {(modif && editActif === v.id_match) && <p className='text-sm absolute top-0 right-5 laptop:top-6 laptop:-left-2 laptop:right-0'>Modifier la date</p>}
            <div className=' text-center rounded w-24 bg-green-900 mb-2 '>{v.date_match.split('T')[0]}</div>
            <div className='flex gap-6 mb-2'>
              <div className=' text-center rounded w-28 bg-green-900'>{v.equipe1}</div>
              <div>vs</div>
              <div className=' text-center rounded w-28 bg-green-900'>{v.equipe2}</div>
            </div>
            <MatchScore match={v} equipe1={v.equipe1} equipe2={v.equipe2} />
          </div>
        </>
      )) : <div className='font-bold text-center'>AUCUN MATCH CREER POUR L'INSTANT</div>}
    </div>
  )
}
const MatchScore = ({ match, equipe1, equipe2 }) => {
  const [scroreEquipe1, setScoreEquipe1] = useState('')
  const [scroreEquipe2, setScoreEquipe2] = useState('')
  const [erreur1, setErreur1] = useState(false)
  const [erreur2, setErreur2] = useState(false)
  const handleScore1 = (value) => {
    if (!isNaN(value)) {
      setErreur1(false)
      setScoreEquipe1(value)
    } else {
      setErreur1(true)
    }
  }
  const handleScore2 = (value) => {
    if (!isNaN(value)) {
      setErreur2(false)
      setScoreEquipe2(value)
    } else {
      setErreur2(true)
    }
  }
  const url = {
    'classement': `http://localhost:5000/scoreMatch/${match.id_match}`,
    'huitieme': `http://localhost:5000/matchHuitiemeTerminer`,
    'quart': `http://localhost:5000/matchHuitiemeTerminer`,
    'demi': `http://localhost:5000/matchHuitiemeTerminer`,
    'finale': `http://localhost:5000/matchHuitiemeTerminer`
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
    if (scroreEquipe1 === '' || scroreEquipe2 === '' || erreur1 || erreur2) {
      alert('Veullez verifier les données entrées')
    }
    else if (scroreEquipe1 === scroreEquipe2 && (scoreTabEquipe1 === '' || scoreTabEquipe2 === '')) {
      alert('Veullez verifier les données entrées')
    }
    else {
      try {
        axios.put(url[phase], { matchId: match.id_match, scroreEquipe1: scroreEquipe1, scroreEquipe2: scroreEquipe2, scoreTabEquipe1: scoreTabEquipe1, scoreTabEquipe2: scoreTabEquipe2 }).then(res => alert(res.data))
        axios.post('http://localhost:5000/AddButeur', { matchId: match.id_match, buteurs: buteurEquipe })
        location.reload()
        setButeurEquipe([])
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
    joueur: '',
    minute: '',
    equipe: ''
  })
  const handleChange = (e) => {
    setButeurs(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }
  // const [buteurAdded1, setButeurAdded1] = useState()
  // const [buteurAdded2, setButeurAdded2] = useState()
  let [buteurAdded1, setButeurAdded1] = useState(0)
  let [buteurAdded2, setButeurAdded2] = useState(0)
  useEffect(() => {
    setButeurAdded1(parseInt(scroreEquipe1))
  }, [scroreEquipe1])
  useEffect(() => {
    setButeurAdded2(parseInt(scroreEquipe2))
  }, [scroreEquipe2])

  let [buteurEquipe, setButeurEquipe] = useState([])
  const [goalsScorer, setGoalScorer] = useState([])
  useEffect(() => {
    try {
      axios.get('http://localhost:5000/getAllButeur').then(res => setGoalScorer(res.data))
    } catch (error) {
      console.log(error)
    }
  }, [])
  let inclus1 = false
  const AddButeur1 = () => {
    for (let i = 0; i < goalsScorer.length; i++) {
      if (buteurs.joueur === goalsScorer[i].joueur && buteurs.equipe !== goalsScorer[i].equipe) {
        inclus1 = false
        break
      } else {
        inclus1 = true
      }
    }
    if (inclus1) {
      try {
        //axios.post('http://localhost:5000/AddButeur', { matchId: match.id_match, joueur: buteurs.joueur, minute: buteurs.minute, equipe: buteurs.equipe })
        setButeurEquipe(prev => [...prev, buteurs])
        setButeurs({
          joueur: '',
          minute: '',
          equipe: ''
        })
        setButeurAdded1(buteurAdded1 - 1)
      } catch (error) {
        console.log(error)
      }
    } else {
      alert('Le nom du joueur que vous avez entré appartient à une autre équipe')
    }
  }
  let inclus2 = false
  const AddButeur2 = () => {
    for (let i = 0; i < goalsScorer.length; i++) {
      if (buteurs.joueur === goalsScorer[i].joueur && buteurs.equipe !== goalsScorer[i].equipe) {
        inclus2 = false
        break
      } else {
        inclus2 = true
      }
    }
    if (inclus2) {
      try {
        //axios.post('http://localhost:5000/AddButeur', { matchId: match.id_match, joueur: buteurs.joueur, minute: buteurs.minute, equipe: buteurs.equipe })
        setButeurEquipe(prev => [...prev, buteurs])
        setButeurs({
          joueur: '',
          minute: '',
          equipe: ''
        })
        setButeurAdded2(buteurAdded2 - 1)

      } catch (error) {
        console.log(error)
      }
    } else {
      alert('Le nom du joueur que vous avez entré appartient déjà à une autre équipe')
    }
  }
  console.log(inclus1)

  return (
    <>
      <div className='flex gap-10 laptop:mb-[10px]'>
        <div className='flex flex-col'>
          <input className='text-black w-[100px] placeholder-black/80 px-2 text-sm rounded' type="text" placeholder='ScoreEquipe1' value={scroreEquipe1} onChange={(e) => handleScore1(e.target.value)} />
          {erreur1 && <p className='text-[10px] text-red-600 font font-semibold text-center '>Score invalide</p>}
        </div>
        {(buteurAdded1 > 0) &&
          <div className='flex flex-col gap-1 mt-2 laptop:mt-0'>
            <div><input className='text-black' type="text" placeholder='joueur' name='joueur' value={buteurs.joueur} onChange={handleChange} /></div>
            <div><input className='text-black' type="text" placeholder='minute' name='minute' value={buteurs.minute} onChange={handleChange} /></div>
            <select className='text-black' name='equipe' value="" onChange={handleChange}>
              <option className='text-black' value="">Equipe</option>
              <option className='text-black' value={equipe1}>{equipe1}</option>
              <option className='text-black' value={equipe2}>{equipe2}</option>
            </select>
            <div><button className='px-2 rounded bg-blue-800' onClick={AddButeur1}>Ajouter</button></div>
          </div>
        }
        <div className='flex flex-col'>
          <input className='text-black w-[100px] placeholder-black/80 px-2 text-sm rounded' type="text" placeholder='ScoreEquipe2' value={scroreEquipe2} onChange={(e) => handleScore2(e.target.value)} />
          {erreur2 && <p className='text-[10px] text-red-600 font font-semibold text-center '>Score invalide</p>}
        </div>
      </div>
      {(buteurAdded2 > 0) &&
        <div className='flex flex-col gap-1 mt-2 laptop:mt-0'>
          <div><input className='text-black' type="text" placeholder='joueur' name='joueur' value={buteurs.joueur} onChange={handleChange} /></div>
          <div><input className='text-black' type="text" placeholder='minute' name='minute' value={buteurs.minute} onChange={handleChange} /></div>
          <select className='text-black' name='equipe' value="" onChange={handleChange}>
            <option className='text-black' value="">Equipe</option>
            <option className='text-black' value={equipe1}>{equipe1}</option>
            <option className='text-black' value={equipe2}>{equipe2}</option>
          </select>
          <div><button className='px-2 rounded bg-blue-800' onClick={AddButeur2}>Ajouter</button></div>
        </div>
      }

      {(scroreEquipe1 === scroreEquipe2 && scroreEquipe1 != '' && scroreEquipe2 != '' && phase != 'classement') &&
        <div className='flex gap-10'>
          <div><input className='text-black w-[100px] mb-3 placeholder-black/80 px-2 text-sm rounded' type="text" placeholder='scoreTabEquipe1' value={scoreTabEquipe1} onChange={(e) => handleScoreTab1(e.target.value)} /></div>
          <div><input className='text-black w-[100px] mb-3 placeholder-black/80 px-2 text-sm rounded' type="text" placeholder='scoreTabEquipe2' value={scoreTabEquipe2} onChange={(e) => handleScoreTab2(e.target.value)} /></div>
        </div>
      }
      <button className='mt-3 laptop2:mt-0 laptop:mb-[10px] bg-blue-800 px-3 rounded font-bold hover:bg-blue-700' onClick={handleResult}>Enregistrer</button>
    </>
  )
}


import axios from 'axios'
import { useEffect, useState } from 'react'
import Notif from '../Autres/Notif'

export default function CreerMatch() {

  //SAUVEGARDE DES EQUIPES : 
  const [ekipa, setEkipa] = useState([])
  useEffect(() => {
    axios.get('http://localhost:5000/equipes')
      .then(res => setEkipa(res.data))
  }, [])

  //SUGGESTION :
  // Valeurs des inputs pour les nom des équipes et date :
  const [equipeInput1, SetEquipeInput1] = useState('')
  const [equipeInput2, SetEquipeInput2] = useState('')
  const [dateMatch, setDateMatch] = useState('')
  // Affichage des suggestion pour les noms des équipes :
  const [visible1, setVisible1] = useState(false)
  const [visible2, setVisible2] = useState(false)

  const handleEquipeInput1 = (e) => {
    SetEquipeInput1(e.target.value)
    setTimeout(() => {
      if (equipeInput1.length >= 3) {
        setVisible1(true)
      }
    }, 500)
  }
  const handleEquipeInput2 = (e) => {
    SetEquipeInput2(e.target.value)
    setTimeout(() => {
      if (equipeInput2.length >= 3) {
        setVisible2(true)
      }
    }, 500)
  }
  const [message, setMessage] = useState()
  const [message2, setMessage2] = useState()
  const handleSuggest1 = (value) => {
    SetEquipeInput1(value)
    setVisible1(false)
    setMessage('')
  }
  const handleSuggest2 = (value) => {
    SetEquipeInput2(value)
    setVisible2(false)
    setMessage2('')
  }
  const handleDateMatch = (e) => {
    setDateMatch(e.target.value)
  }
  //Les suggestions :                                              
  const suggest1 = ekipa.map(v => v.nom_equipe).filter(v => v.toLowerCase().includes(equipeInput1.toLowerCase()))
  const suggest2 = ekipa.map(v => v.nom_equipe).filter(v => v.toLowerCase().includes(equipeInput2.toLowerCase()))

  const handleBlur1 = () => {
    setVisible1(false)
    if (suggest1.includes(equipeInput1.toUpperCase())) {
      setMessage('')
      SetEquipeInput1(equipeInput1.toUpperCase())
      return
    } else if (equipeInput1 === '') {
      return
    } else {
      setMessage('L\' équipe que vous avez entrer ne participe pas au tournois')
    }
  }
  const handleBlur2 = () => {
    setVisible2(false)
    if (suggest2.includes(equipeInput2.toUpperCase())) {
      setMessage2('')
      SetEquipeInput2(equipeInput2.toUpperCase())
      return
    } else if (equipeInput1 === '') {
      return
    } else {
      setMessage('L\' équipe que vous avez entrer ne participe pas au tournois')
    }
  }
  //INSERTION DANS MATCH:
  const [notif, setNotif] = useState(false)
  const [alert, setAlert] = useState('')
  const [error, setError] = useState('')
  const addMatch = (e) => {
    e.preventDefault()
    setNotif(true)
    axios.post('http://localhost:5000/addMatch', { equipe1: equipeInput1, equipe2: equipeInput2, date: dateMatch }).then(res => setAlert(res.data))
    SetEquipeInput1('')
    SetEquipeInput2('')
    setDateMatch('')
  }
  return (
    <div className='text-sm laptop:text-xl w-full text-center'>
      <Notif notif={notif} alert={alert} setNotif={setNotif} error={error}/>
      <div className="mt-4 py-12">
        <h1 className='mb-5 text-black font-mono'>Creer un nouveau match</h1>
        <form className="flex flex-col justify-center gap-4 my-3">
          <div>
            <div><input className="w-[300px] text-black px-2 py-2 rounded bg-sky-900 text-center" type="text" placeholder="Equipe 1" onBlur={handleBlur1} value={equipeInput1} onChange={handleEquipeInput1} /></div>
            {equipeInput1 && visible1 &&
              <div className='absolute left-0 right-0 text-left ml-[-180px]'>
                {suggest1.map((s, i) => (
                  <li key={i} className="w-[120px] mx-auto text-black list-none  p-3 bg-slate-600 hover:bg-slate-400 cursor-pointer" onMouseDown={() => handleSuggest1(s)}>{s}</li>
                ))}
              </div>}
            {message ? <p className='text-sm text-red-800 font-sans font-semi4'>{message}</p> : ''}
          </div>
          <div className='font-bold text-sm text-green-800'>VS</div>
          <div>
            <div><input className="w-[300px] text-black px-2 py-2 b rounded bg-sky-900 text-center" type="text" placeholder="Equipe 2" onBlur={handleBlur2} value={equipeInput2} onChange={handleEquipeInput2} /></div>
            {equipeInput2 && visible2 &&
              <div className='absolute left-0 right-0 text-left ml-[-180px]'>
                {suggest2.map((s, i) => (
                  <li key={i} className="w-[120px] mx-auto text-black list-none  p-3 bg-slate-600 hover:bg-slate-400 cursor-pointer" onMouseDown={() => handleSuggest2(s)}>{s}</li>
                ))}
              </div>}
            {message2 ? <p className='text-sm text-red-800 font-sans font-semi4'>{message2}</p> : ''}
          </div>
          <div className='mt-2'>
            <label className='text-black font-bold' htmlFor="date">Date du match: </label>
            <input id='date' className="text-black rounded px-2 bg-transparent border-b-2 border-sky-900 ml-2 " type="date" onChange={handleDateMatch} />
          </div>
          {(equipeInput1 === equipeInput2) && equipeInput1 != '' && <p className="font-bold text-red-700">Les deux équipes ne devront pas être les mêmese</p>}
        </form>
        <div>
          <button className={'bg-green-700 rounded-md w-[100px] px-4'} disabled={(equipeInput1 !== equipeInput2) && ((equipeInput1 && equipeInput2) !== '') && (message == '' || message2 == '') ? false : true} onClick={addMatch}>Créer</button>
        </div>
      </div>
    </div>
  )
}

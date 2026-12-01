import axios from 'axios';
import { useEffect, useState } from 'react';
import { PencilIcon, XCircleIcon, TrashIcon } from '@heroicons/react/20/solid';

export default function MatchCree() {
  const [matchs, setMatchs] = useState([]);
  const [phase, setPhase] = useState('');

  useEffect(() => {
    fetchMatchs();
    fetchPhase();
  }, []);

  const fetchMatchs = async () => {
    try {
      const res = await axios.get('http://localhost:5000/createdMatch');
      setMatchs(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchPhase = async () => {
    try {
      const res = await axios.get('http://localhost:5000/getPhaseTournois');
      setPhase(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="mt-20">
      <h1 className="text-xl laptop:text-2xl font-bold mb-5 text-center">
        Matchs créés
      </h1>
      {matchs.length === 0 ? (
        <div className="font-bold text-center min-h-screen">AUCUN MATCH CRÉÉ POUR L'INSTANT</div>
      ) : (
        matchs.map((m) => (
          <MatchRow key={m.id_match} match={m} phase={phase} refresh={fetchMatchs} />
        ))
      )}
    </div>
  );
}

// ---------------- Match Row ----------------
const MatchRow = ({ match, phase, refresh }) => {
  const [edit, setEdit] = useState(false);
  const [newDate, setNewDate] = useState('');

  const handleEditDate = () => {
    if (!newDate) return;
    try {
      axios.put('http://localhost:5000/changeDateMatch', { id: match.id_match, date: newDate });
      location.reload() // met à jour automatiquement le state
      setEdit(false);
    } catch (error) {
      console.error(error);
    }
  };

  const cancelMatch = (id) => {
    try {
      axios.put('http://localhost:5000/cancelMatch', { id : id })
      location.reload()
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="h-auto relative flex flex-col gap-2 w-[90%] mx-auto laptop:flex-row laptop:gap-5 justify-center items-center mb-4 p-5 bg-gray-800 rounded">
      {edit && (
        <div className="absolute flex flex-col items-center justify-center bg-black/80 w-full h-full rounded-lg z-10 gap-2 p-2">
          <input
            type="date"
            className="bg-white text-blue-800 font-semibold border-2 rounded px-2 py-1"
            value={newDate}
            onChange={(e) => setNewDate(e.target.value)}
          />
          <div className="flex gap-2">
            <button className="bg-green-700 px-3 py-1 rounded hover:bg-green-600" onClick={handleEditDate}>
              Terminé
            </button>
            <XCircleIcon className="w-5 h-5 cursor-pointer text-red-500" onClick={() => setEdit(false)} />
          </div>
        </div>
      )}

      <button className="absolute top-2 right-2 laptop:relative laptop:top-0 laptop:right-0" onClick={() => setEdit(!edit)}>
        <PencilIcon className="w-6 h-6 p-1 rounded-full bg-black hover:bg-gray-700" />
      </button>
      <button onClick={() => cancelMatch(match.id_match)}>
        <TrashIcon className="w-6 h-6 p-1 bg-red-700 hover:bg-red-800"/>
      </button>

      <div className="text-center bg-green-900 rounded w-28 py-1">{match.date_match.split('T')[0]}</div>

      <div className="flex gap-6 items-center mb-2 laptop:mb-0">
        <div className="text-center rounded bg-green-900 w-28 py-1">{match.equipe1}</div>
        <div>vs</div>
        <div className="text-center rounded bg-green-900 w-28 py-1">{match.equipe2}</div>
      </div>

      <MatchScore match={match} equipe1={match.equipe1} equipe2={match.equipe2} />
    </div>
  );
};

// ---------------- Match Score ----------------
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
      alert('Le nom du joueur que vous avez entré appartient déjà à une autre équipe')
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
    <div className='flex flex-col laptop:flex-row gap-2 laptop:gap-10 laptop:items-center'>
      <div className='flex flex-col gap-2 items-center'>
        <div className='relative flex flex-col'>
          <input className='text-black w-[100px] placeholder-black/80 px-2 text-sm rounded' type="text" placeholder='ScoreEquipe1' value={scroreEquipe1} onChange={(e) => handleScore1(e.target.value)} />
          {erreur1 && <p className='text-[10px] text-red-600 font font-semibold text-center '>Score invalide</p>}
        </div>
        {(buteurAdded1 > 0) &&
          <div className='laptop2:bg-gray-600 laptop2:p-2 laptop2:rounded laptop2:absolute top-16 flex flex-col gap-1 mt-2 laptop:mt-0'>
            <div><input className='text-black rounded px-1' type="text" placeholder='joueur' name='joueur' value={buteurs.joueur} onChange={handleChange} /></div>
            <div><input className='text-black rounded px-1' type="text" placeholder='minute' name='minute' value={buteurs.minute} onChange={handleChange} /></div>
            <select className='text-black' name='equipe' value="" onChange={handleChange}>
              <option className='text-black' value="">Equipe</option>
              <option className='text-black' value={equipe1}>{equipe1}</option>
              <option className='text-black' value={equipe2}>{equipe2}</option>
            </select>
            <div><button className='px-2 rounded bg-blue-800' onClick={AddButeur1}>Ajouter</button></div>
          </div>
        }
      </div>
      <div className='flex flex-col gap-2 items-center'>
        <div className='relative flex flex-col'>
          <input className='text-black w-[100px] placeholder-black/80 px-2 text-sm rounded' type="text" placeholder='ScoreEquipe2' value={scroreEquipe2} onChange={(e) => handleScore2(e.target.value)} />
          {erreur2 && <p className='text-[10px] text-red-600 font font-semibold text-center '>Score invalide</p>}
        </div>
        {(buteurAdded2 > 0) &&
          <div className='laptop2:bg-gray-600 laptop2:p-2 laptop2:rounded laptop2:absolute top-16 flex flex-col gap-1 mt-2 laptop:mt-0'>
            <div><input className='text-black rounded px-1' type="text" placeholder='joueur' name='joueur' value={buteurs.joueur} onChange={handleChange} /></div>
            <div><input className='text-black rounded px-1' type="text" placeholder='minute' name='minute' value={buteurs.minute} onChange={handleChange} /></div>
            <select className='text-black' name='equipe' value="" onChange={handleChange}>
              <option className='text-black' value="">Equipe</option>
              <option className='text-black' value={equipe1}>{equipe1}</option>
              <option className='text-black' value={equipe2}>{equipe2}</option>
            </select>
            <div><button className='px-2 rounded bg-blue-800' onClick={AddButeur2}>Ajouter</button></div>
          </div>
        }
      </div>

      {(scroreEquipe1 === scroreEquipe2 && scroreEquipe1 != '' && scroreEquipe2 != '' && phase != 'classement') &&
        <div className='flex gap-10'>
          <div><input className='text-black w-[100px] mb-3 placeholder-black/80 px-2 text-sm rounded' type="text" placeholder='scoreTabEquipe1' value={scoreTabEquipe1} onChange={(e) => handleScoreTab1(e.target.value)} /></div>
          <div><input className='text-black w-[100px] mb-3 placeholder-black/80 px-2 text-sm rounded' type="text" placeholder='scoreTabEquipe2' value={scoreTabEquipe2} onChange={(e) => handleScoreTab2(e.target.value)} /></div>
        </div>
      }
      <button className='flex items-center mt-3 laptop2:mt-0 bg-blue-800 px-3 h-8 rounded font-bold hover:bg-blue-700' onClick={handleResult}>Enregistrer</button>
    </div>
  )
}
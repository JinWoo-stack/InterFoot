import axios from 'axios';
import { useEffect, useState } from 'react';
import Notif from '../Autres/Notif';

export default function CreerMatch() {
  const [ekipa, setEkipa] = useState([]);
  const [equipeInput1, SetEquipeInput1] = useState('');
  const [equipeInput2, SetEquipeInput2] = useState('');
  const [dateMatch, setDateMatch] = useState('');
  const [visible1, setVisible1] = useState(false);
  const [visible2, setVisible2] = useState(false);
  const [message, setMessage] = useState('');
  const [message2, setMessage2] = useState('');
  const [notif, setNotif] = useState(false);
  const [alert, setAlert] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('http://localhost:5000/equipes')
      .then(res => setEkipa(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleEquipeInput1 = (e) => {
    SetEquipeInput1(e.target.value);
    setVisible1(e.target.value.length >= 2);
  };

  const handleEquipeInput2 = (e) => {
    SetEquipeInput2(e.target.value);
    setVisible2(e.target.value.length >= 2);
  };

  const suggest1 = ekipa.map(v => v.nom_equipe).filter(v => v.toLowerCase().includes(equipeInput1.toLowerCase()));
  const suggest2 = ekipa.map(v => v.nom_equipe).filter(v => v.toLowerCase().includes(equipeInput2.toLowerCase()));

  const handleSuggest1 = (value) => {
    SetEquipeInput1(value);
    setVisible1(false);
    setMessage('');
  };

  const handleSuggest2 = (value) => {
    SetEquipeInput2(value);
    setVisible2(false);
    setMessage2('');
  };

  const handleBlur1 = () => {
    setVisible1(false);
    if (!suggest1.includes(equipeInput1.toUpperCase()) && equipeInput1 !== '') {
      setMessage("⚠️ L'équipe que vous avez entrée ne participe pas au tournoi");
    } else setMessage('');
  };

  const handleBlur2 = () => {
    setVisible2(false);
    if (!suggest2.includes(equipeInput2.toUpperCase()) && equipeInput2 !== '') {
      setMessage2("⚠️ L'équipe que vous avez entrée ne participe pas au tournoi");
    } else setMessage2('');
  };

  const handleDateMatch = (e) => setDateMatch(e.target.value);

  const addMatch = (e) => {
    e.preventDefault();
    setNotif(true);
    axios.post('http://localhost:5000/addMatch', {
      equipe1: equipeInput1,
      equipe2: equipeInput2,
      date: dateMatch
    })
      .then(res => setAlert(res.data))
      .catch(err => setError(err.message));
    SetEquipeInput1('');
    SetEquipeInput2('');
    setDateMatch('');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#04150a] via-[#082518] to-[#020f09] text-white">
      <Notif notif={notif} alert={alert} setNotif={setNotif} error={error} />

      <div className="backdrop-blur-lg bg-white/5 border border-green-700/30 shadow-[0_0_30px_rgba(0,255,100,0.15)] 
                      rounded-2xl px-10 py-12 w-[90%] sm:w-[500px] text-center">
        <h1 className="text-3xl font-bold text-green-400 drop-shadow-[0_0_10px_rgba(0,255,150,0.4)] mb-6">
           Créer un nouveau match
        </h1>

        <form className="flex flex-col items-center gap-6">
          {/* Équipe 1 */}
          <div className="relative w-full">
            <input
              className="w-full px-4 py-3 rounded-lg bg-green-900/40 border border-green-600/40 text-center 
                         text-white placeholder-green-200 focus:ring-2 focus:ring-green-400 outline-none transition-all"
              type="text"
              placeholder="Équipe 1"
              value={equipeInput1}
              onChange={handleEquipeInput1}
              onBlur={handleBlur1}
            />
            {visible1 && (
              <ul className="absolute left-0 right-0 mt-1 bg-[#0a1a12]/95 border border-green-800/40 rounded-lg shadow-lg max-h-40 overflow-y-auto z-20">
                {suggest1.map((s, i) => (
                  <li
                    key={i}
                    className="p-2 cursor-pointer hover:bg-green-700/60 transition"
                    onMouseDown={() => handleSuggest1(s)}
                  >
                    {s}
                  </li>
                ))}
              </ul>
            )}
            {message && <p className="text-red-400 text-sm mt-1">{message}</p>}
          </div>

          {/* VS */}
          <div className="font-bold text-lg text-green-300 tracking-widest">VS</div>

          {/* Équipe 2 */}
          <div className="relative w-full">
            <input
              className="w-full px-4 py-3 rounded-lg bg-green-900/40 border border-green-600/40 text-center 
                         text-white placeholder-green-200 focus:ring-2 focus:ring-green-400 outline-none transition-all"
              type="text"
              placeholder="Équipe 2"
              value={equipeInput2}
              onChange={handleEquipeInput2}
              onBlur={handleBlur2}
            />
            {visible2 && (
              <ul className="absolute left-0 right-0 mt-1 bg-[#0a1a12]/95 border border-green-800/40 rounded-lg shadow-lg max-h-40 overflow-y-auto z-20">
                {suggest2.map((s, i) => (
                  <li
                    key={i}
                    className="p-2 cursor-pointer hover:bg-green-700/60 transition"
                    onMouseDown={() => handleSuggest2(s)}
                  >
                    {s}
                  </li>
                ))}
              </ul>
            )}
            {message2 && <p className="text-red-400 text-sm mt-1">{message2}</p>}
          </div>

          {/* Date */}
          <div className="w-full">
            <label className="block text-green-300 font-semibold mb-1">📅 Date du match :</label>
            <input
              type="date"
              onChange={handleDateMatch}
              value={dateMatch}
              className="w-full bg-transparent border-b-2 border-green-600/60 text-center text-green-100 
                         focus:outline-none focus:border-green-400 py-1 transition-all"
            />
          </div>

          {/* Erreur équipes identiques */}
          {(equipeInput1 === equipeInput2 && equipeInput1 !== '') && (
            <p className="font-bold text-red-500 text-sm">⚠️ Les deux équipes ne peuvent pas être identiques</p>
          )}

          {/* Bouton */}
          <button
            disabled={
              !(
                equipeInput1 &&
                equipeInput2 &&
                dateMatch &&
                equipeInput1 !== equipeInput2 &&
                message === '' &&
                message2 === ''
              )
            }
            onClick={addMatch}
            className={`mt-4 px-6 py-2 rounded-lg font-semibold shadow-md transition-all duration-300 
                        ${(
              equipeInput1 &&
              equipeInput2 &&
              dateMatch &&
              equipeInput1 !== equipeInput2 &&
              message === '' &&
              message2 === ''
            )
              ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 shadow-[0_0_20px_rgba(0,255,100,0.3)]'
              : 'bg-gray-600 cursor-not-allowed text-gray-300'
              }`}
          >
            Créer
          </button>
        </form>
      </div>
    </div>
  );
}

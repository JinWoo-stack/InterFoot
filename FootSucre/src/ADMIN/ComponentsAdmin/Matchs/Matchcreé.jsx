import axios from 'axios';
import { useEffect, useState } from 'react';
import { TrashIcon } from '@heroicons/react/24/solid';

export default function Matchcreé() {
  const [match, setMatch] = useState([]);

  useEffect(() => {
    try {
      axios.get('http://localhost:5000/createdMatch')
        .then(res => setMatch(res.data));
    } catch (error) {
      alert(error.message);
    }
  }, []);

  const deleteMatch = async (matchItem) => {
    try {
      await axios.delete(`http://localhost:5000/deleteMatch/${matchItem.id_match}`);
      setMatch(prev => prev.filter(m => m.id_match !== matchItem.id_match));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className='py-10 px-4 w-full max-w-5xl mx-auto  bg-gradient-to-br from-green-900 via-green-900 to-green-900'>
      <h1 className='text-3xl font-bold text-center mb-8  text-green-400 drop-shadow-[0_0_15px_rgba(0,255,150,0.4)]'>Matchs Créés</h1>

      {match.length > 0 ? (
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {match.map((v, i) => (
            <div 
              key={i} 
              className='bg-gray-800 rounded-xl p-5 shadow-lg hover:scale-105 transition-transform duration-300 relative'
            >
              <div className='text-center mb-3 font-semibold text-green-400'>{v.date_match.split('T')[0]}</div>
              <div className='flex justify-between items-center gap-2 mb-3'>
                <span className='bg-green-900 rounded w-28 text-center py-1'>{v.equipe1}</span>
                <span className='font-bold text-white'>vs</span>
                <span className='bg-green-900 rounded w-28 text-center py-1'>{v.equipe2}</span>
              </div>
              <button 
                onClick={() => deleteMatch(v)} 
                className='absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-red-600 hover:bg-red-700 text-white rounded shadow-md transition'
              >
                <TrashIcon className='w-4 h-4' /> Annuler
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className='text-center text-gray-300 font-semibold text-lg mt-20'>
          Aucun match créé pour l'instant
        </div>
      )}
    </div>
  );
}

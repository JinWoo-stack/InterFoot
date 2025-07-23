import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Bracket from './Bracket'
import QualifiedTeam from '../Autres/QualifiedTeam'
import { FireIcon } from '@heroicons/react/20/solid'


export default function Finale() {
  const [huitiemeTeam, setHuitiemeTeam] = useState({gagnantTeam : [], perdantTeam : []})
  
  useEffect(() => {
    try {
      axios.get('http://localhost:5000/huitiemeTeam').then(res => setHuitiemeTeam({
        gagnantTeam : res.data.huitiemeTeam,
        perdantTeam : res.data.perdantTeam
      }))
    } catch (error) {
      console.log(error) 
    }
  }, [])
  const [equipeFinale, setEquipeFinale] = useState([])
  useEffect(() => {
    try {
      axios.get('http://localhost:5000/getFinaleTeam')
        .then(res => setEquipeFinale(res.data))
    } catch (error) {
      console.log(error)
    }
  }, [])
  console.log(equipeFinale)
  return (
    <div className='min-h-screen'>
      <div className='flex gap-2 justify-center'>
      <FireIcon className='w-8 h-10 text-orange-500'/>
        <h1 className='text-2xl font-semibold font-mono text-green-700'>Finale </h1>
        <FireIcon className='w-8 h-10 text-orange-500'/>
      </div>
      <QualifiedTeam huitiemeTeam={huitiemeTeam} equipe={equipeFinale}/>
      <div>
        <Bracket />
      </div>
    </div>
  )
}

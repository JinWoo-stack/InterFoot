import axios from 'axios'
import React, { useEffect, useState } from 'react'
import  Bracket from './Bracket'
import QualifiedTeam from '../Autres/QualifiedTeam'

export default function Huitieme() {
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
  console.log(parseInt(''))
  return (
    <div className='min-h-screen'>
      <h1 className='text-2xl font-semibold font-mono text-center text-green-700'>Huitieme de Finale</h1>
      <QualifiedTeam huitiemeTeam={huitiemeTeam} equipe={huitiemeTeam.gagnantTeam}/>
      <div>
        <Bracket />
      </div>
    </div>
  )
}



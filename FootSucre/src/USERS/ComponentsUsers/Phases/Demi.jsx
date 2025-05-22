import axios from 'axios'
import { useEffect, useState } from 'react'
import Bracket from './Bracket'
import QualifiedTeam from '../Autres/QualifiedTeam'

export default function Demi() {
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
    const [equipeDemi, setEquipeDemi] = useState([])
    useEffect(() => {
      try {
        axios.get('http://localhost:5000/getDemiTeam')
          .then(res => setEquipeDemi(res.data))
      } catch (error) {
        console.log(error)
      }
    }, [])
    console.log(equipeDemi)
    return (
      <div className='min-h-screen '>
        <h1 className='text-2xl font-semibold font-mono text-center text-green-700'>Demi Finale</h1>
        <QualifiedTeam huitiemeTeam={huitiemeTeam} equipe={equipeDemi}/>
        <div>
          <Bracket />
        </div>
      </div>
    )
  }

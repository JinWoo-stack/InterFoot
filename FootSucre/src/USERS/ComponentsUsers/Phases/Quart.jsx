import axios from 'axios'
import { useEffect, useState } from 'react'
import Bracket from './Bracket'
import QualifiedTeam from '../Autres/QualifiedTeam'

export default function Quart() {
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
    const [equipeQuart, setEquipeQuart] = useState([])
    useEffect(() => {
      try {
        axios.get('http://localhost:5000/getQuartTeam')
          .then(res => setEquipeQuart(res.data))
      } catch (error) {
        console.log(error)
      }
    }, [])
    return (
      <div className='min-h-screen '>
        <h1 className='text-2xl font-semibold font-mono text-center text-green-700'>Quart de Finale</h1>
        <QualifiedTeam huitiemeTeam={huitiemeTeam} equipe={equipeQuart}/>
        <div>
          <Bracket />
        </div>
      </div>
    )
  }

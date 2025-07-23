import { useEffect, useRef, useState } from "react"
import axios from 'axios'
import CreerMatch from "../Matchs/CreerMatch"
import '../../../index.css'
import Matchcreé from "../Matchs/Matchcreé"


export default function ManageMatch() {

  //Onglet pour les matchs :
  const [ongletVisible, setOngletVisible] = useState(0)
  const onglets = ['Créer un match', 'Match creé']
  const [active, setActive] = useState(false)
  const ongletContent = [
    <CreerMatch />,
    <Matchcreé />
  ]
  const handleVisible = (i) => {
    setOngletVisible(i)
  }
  const [enCours, setEncours] = useState(true)
  useEffect(() => {
    axios.get('http://localhost:5000/getTournoiEnCours').then(res => {
      if (res.data === 'ok') {
        setEncours(false)
      }
    })
  }, [])

  return (
    <>
      <div>
      <img className='w-[140px] h-[100px] mx-auto' src="../../public/IspmClash.png" alt="Logo de footsucré" />
        <div className="mt-10 relative bg-white py-10 mx-10 rounded-xl border-black border-2">
          <div className="text-sm laptop:text-lg flex laptop:gap-4 w-full laptop:w-[50%] mx-auto">
            {
              onglets.map((o, i) => (
                <div key={i} className=" w-1/2 ">
                  <div className={ongletVisible == i ? "w-40 mx-auto text-center bg-slate-800 cursor-pointer rounded-md" : "w-40 mx-auto text-center bg-slate-700 cursor-pointer hover:bg-slate-800 rounded-md"} onClick={() => handleVisible(i)} key={i} >{o}</div>
                </div>
              ))
            }
          </div>
          {ongletContent[ongletVisible]}
          {enCours &&
            <div className="absolute top-0 min-h-screen bg-black/50 w-full h-full"></div>
          }
        </div>
      </div>
    </>
  )
}








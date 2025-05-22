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

  return (
    <>
    <div>
      <div className="mt-10 ">
        <div className="text-sm laptop:text-lg flex laptop:gap-4 w-full laptop:w-[50%] mx-auto">
          {
            onglets.map((o, i) => (
                <div key={i} className=" w-1/2 ">
                  <div className={active ? "w-32 mx-auto text-center bg-slate-600 cursor-pointer rounded-md" : "w-32 mx-auto text-center bg-slate-800 cursor-pointer hover:bg-slate-600 rounded-md"} onClick={() => handleVisible(i)} key={i} >{o}</div>
                </div>
            ))
          }
        </div>
        {ongletContent[ongletVisible]}
      </div>
    </div>
    </>
  )
}








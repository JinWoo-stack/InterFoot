import React from 'react'
import { CheckIcon } from '@heroicons/react/20/solid'

export default function QualifiedTeam({huitiemeTeam, equipe}) {
  return (
    <div className='w-full flex flex-col justify-center items-center'>
        <h2 className='text-[18px] font-semibold font-serif my-5'>Les équipes qualifiées</h2>
        <ul className='grid grid-cols-3 tablet:grid-cols-4 gap-x-14 gap-y-2 bg-black p-10 rounded'>
          {huitiemeTeam.gagnantTeam.length > 0 && 
            huitiemeTeam.gagnantTeam.map((team, index) => {
              const estPerdant = huitiemeTeam.perdantTeam.some((perdant) => perdant.nom_equipe === team.nom_equipe)
              const participant = equipe.some((equipe) => equipe.equipe1 === team.nom_equipe || equipe.equipe2 === team.nom_equipe)
              return <li className={`text-center font-semibold font-mono text-sm laptop:text-xl ${estPerdant ? 'text-red-500 line-through font-semibold' : 'text-white'} ${participant ? 'rounded bg-green-800' : ''} `} key={index}>{team.nom_equipe}</li>
            })
          }
        </ul>
      </div>
  )
}

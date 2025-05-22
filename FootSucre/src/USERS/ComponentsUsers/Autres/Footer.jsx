import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Footer() {

    const obj = {
        "nom" : "Mahery",
        "age" : 23
    }
    console.log(obj.nom)
  return (
    <footer className="w-full bg-gray-950 text-gray-300 py-6 mt-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center px-4">
            <p className="text-sm">&copy; 2025 ISPM Clash. Tous droits réservés.</p>
            <div className="flex flex-col items-center tablet:flex-row tablet:space-x-4 mt-4 tablet:mt-0">
                <NavLink className='footer hover:underline' to='/'>Accueil</NavLink>
                <NavLink className='footer hover:underline' to='/phase'>Phases</NavLink>
                <NavLink className='footer hover:underline' to='/calendrier'>Matchs</NavLink>
                <NavLink className='footer hover:underline' to='/apropos'> À propos</NavLink>
            </div>
        </div>
    </footer>  )
}

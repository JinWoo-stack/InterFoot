import React from 'react'
import { NavLink } from 'react-router-dom'
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa'

export default function Footer() {
  const currentYear = new Date().getFullYear(); 

  return (
    <footer className="w-full bg-gray-900 text-gray-300 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Logo + Description */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <h2 className="text-xl font-bold text-white">ISPM <span className='text-orange-400'>Clash</span></h2>
          <p className="text-gray-400 text-sm text-center md:text-left">
            Suivez tous les scores et classements du football en temps réel.
          </p>

          {/* Réseaux sociaux */}
          <div className="flex gap-4 mt-2">
            <a href="https://facebook.com" target="_blank" className="hover:text-blue-600 transition">
              <FaFacebookF />
            </a>
            <a href="https://twitter.com" target="_blank" className="hover:text-blue-400 transition">
              <FaTwitter />
            </a>
            <a href="https://instagram.com" target="_blank" className="hover:text-pink-500 transition">
              <FaInstagram />
            </a>
          </div>
        </div>

        {/* Liens rapides */}
        <div className="flex gap-6 flex-wrap justify-center">
          <NavLink className="hover:text-lime-500 transition" to="/">Accueil</NavLink>
          <NavLink className="hover:text-lime-500 transition" to="/phases">Phases</NavLink>
          <NavLink className="hover:text-lime-500 transition" to="/calendrier">Matchs</NavLink>
          <NavLink className="hover:text-lime-500 transition" to="/apropos">À propos</NavLink>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-6 text-center text-gray-500 text-sm">
        &copy; {currentYear} ISPM Clash. Tous droits réservés.
      </div>
    </footer>
  )
}

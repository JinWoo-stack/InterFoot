import React, { useState } from "react";
import { ArrowLeftIcon } from '@heroicons/react/20/solid'
import { useNavigate } from "react-router-dom";

export default function About() {
  const [accueil, setAccueil] = useState(false)
  const navigate = useNavigate()
  const retour = () => {
    navigate('/')
  }
  return (
    <div >
      <ArrowLeftIcon onClick={retour} onMouseEnter={() => setAccueil(true)} onMouseLeave={() => setAccueil(false)} className="relative w-8 h-6 mt-4 ml-4 bg-gray-700 rounded px-[2px] cursor-pointer hover:scale-105" />
      {accueil && <p className="absolute text-sm left-14">Accueil</p>}
      <div className="max-w-4xl mx-auto px-4 py-10 text-gray-400">
        <div className="flex justify-between mb-5">
          <img className='w-[140px] h-[100px]' src="IspmClash.png" alt="Logo de footsucré" />
          <img className='w-[140px] h-[120px] rounded-[85%] ispm-logo' src="ispm-logo2.png" alt="logo-ispm" />
        </div>
        <h1 className="text-3xl font-bold text-center mb-6">À propos de ISPM Clash</h1>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Présentation du projet</h2>
          <p>
            <strong>ISPM <span className="text-[#f3a329]">Clash</span></strong> est une plateforme conçue pour suivre en temps réel les résultats
            des tournois de football inter-filière de l'ISPM. Elle permet de consulter les scores, les buteurs,
            les classements et d’accéder à un suivi complet du tournoi.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Objectifs</h2>
          <p>
            Le but est de centraliser toutes les informations liées aux tournois, de simplifier la gestion
            des résultats et de fournir une visibilité complète à tous les participants et supporters.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Fonctionnalités principales</h2>
          <ul className="list-disc pl-6">
            <li>Création et affichage des matchs</li>
            <li>Enregistrement des scores et buteurs</li>
            <li>Classement automatique des équipes</li>
            <li>Affichage des résultats et historique des matchs</li>
            <li>Bracket des phases finales</li>
          </ul>ieii
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Public concerné</h2>
          <p>
            L'application est destinée aux organisateurs de tournoi, joueurs, étudiants et toute personne
            souhaitant suivre les compétitions locales de manière simple et efficace.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Équipe de développement</h2>
          <p>
            Ce projet a été développé par <strong>[Ton nom]</strong>, passionné de développement web et de football,
            dans le cadre d’un projet universitaire.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">Technologies utilisées</h2>
          <p>
            React.js, Node.js, Express, MySQL, Tailwind CSS.
          </p>
        </section>
      </div>
    </div>
  );
}

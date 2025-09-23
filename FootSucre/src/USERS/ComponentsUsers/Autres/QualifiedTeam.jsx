import React from "react";
import { motion } from "framer-motion";
import { CheckCircleIcon, XCircleIcon, TrophyIcon } from "@heroicons/react/24/solid";

export default function QualifiedTeam({ huitiemeTeam, equipe }) {
  // Variants pour animation stagger
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    show: { opacity: 1, y: 0, scale: 1 },
  };

  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={containerVariants}
      className="w-full flex flex-col justify-center items-center rounded-lg bg-gradient-to-r from-[#0a3d62] via-[#079992] to-[#0a3d62] py-12 px-6"
    >
      {/* Titre */}
      <motion.h2
        variants={itemVariants}
        className="text-3xl font-extrabold text-white mb-10 tracking-wider uppercase drop-shadow-lg"
      >
        ⚽ Équipes qualifiées
      </motion.h2>

      {/* Liste des équipes */}
      <motion.ul
        variants={containerVariants}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 w-full max-w-6xl"
      >
        {huitiemeTeam.gagnantTeam.length > 0 &&
          huitiemeTeam.gagnantTeam.map((team, index) => {
            const estPerdant = huitiemeTeam.perdantTeam.some(
              (perdant) => perdant.nom_equipe === team.nom_equipe
            );
            const participant = equipe.some(
              (equipe) =>
                equipe.equipe1 === team.nom_equipe ||
                equipe.equipe2 === team.nom_equipe
            );

            return (
              <motion.li
                key={index}
                variants={itemVariants}
                whileHover={{
                  scale: 1.08,
                  boxShadow: "0px 0px 25px rgba(34,197,94,0.7)",
                }}
                className={`relative p-6 rounded-2xl backdrop-blur-lg text-center font-bold text-lg cursor-pointer transition-all duration-300 border
                  ${
                    estPerdant
                      ? "bg-white/20 border-red-400 text-red-300 line-through"
                      : "bg-white/10 border-green-400 text-white"
                  }
                  ${participant ? "ring-2 ring-yellow-400" : ""}
                `}
              >
                {/* Logo fictif (tu peux remplacer par un vrai logo/drapeau) */}
                <div className="flex justify-center mb-3">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-green-400 to-green-700 flex items-center justify-center shadow-lg">
                    <img src="IspmClash.png" alt="Logo de ISPM Clash" className="bg-gray-800 rounded-full" />
                  </div>
                </div>

                {/* Nom équipe */}
                <span className="block">{team.nom_equipe}</span>

                {/* Icônes statut */}
                <div className="absolute top-3 right-3">
                  {estPerdant ? (
                    <motion.div
                      initial={{ rotate: -20, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      transition={{ duration: 0.4 }}
                    >
                      <XCircleIcon className="h-7 w-7 text-red-500" />
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <CheckCircleIcon className="h-7 w-7 text-green-400" />
                    </motion.div>
                  )}
                </div>

                {/* Badge trophée pour qualifiés */}
                {!estPerdant && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 rounded-full p-1 shadow-md">
                    <TrophyIcon className="h-5 w-5 text-yellow-800" />
                  </div>
                )}
              </motion.li>
            );
          })}
      </motion.ul>
    </motion.div>
  );
}
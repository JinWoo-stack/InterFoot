import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { motion } from "framer-motion";
import { FaWindowClose } from "react-icons/fa";
import Footer from "./Autres/Footer";

// export default function Tirage() {

//     const [equipeSelectionner, setEquipeSelectionner] = useState([])
//     const [erreur, seterreur] = useState('')
//     useEffect(() => {
//         axios.get('http://localhost:5000/equipesAvantTirages')
//             .then(res => setEquipeSelectionner(res.data))
//             .catch(err => seterreur(err.response.data))
//     }, [])
//     console.log(Math.floor(Math.random() * 16))

//     const equipeTirer = []
//     function tirage(count, min = 1, max) {
//         while (equipeTirer.length < count) {
//             const randomEquipe = Math.floor(Math.random() * (max - min + 1) + min)
//             if (equipeTirer.includes(randomEquipe)) {
//                 continue
//             } else {
//                 equipeTirer.push(randomEquipe)
//             }
//         }
//     }
//     tirage(12, 1, 16)
//     console.log(equipeTirer.length, equipeSelectionner[1])

//     return (
//         <div className="min-h-screen  pt-[150px]  bg-gradient-to-r from-[#030c01] via-[#031a0f] to-[#062513] drop-shadow-[0_0_0px_rgba(0,255,100,0.4)]  space-y-12">
//             <h1 className='text-center'>Tirage au sort pour les équipes qui vont participer à la phases de clasement général</h1>
//             <h2 className='text-center text-xl font-semibold'>Liste des équipes séléctionnées</h2>
//             {erreur !== '' ?
//                 <p className='text-center text-red-700'>{erreur}</p>
//                 :
//                 <ul className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mx-auto max-w-6xl'>
//                     {equipeSelectionner.map((equipe, index) => (
//                         <li className='text-center' key={index}>{equipe.nom_equipe + equipeTirer.length}</li>
//                     ))}
//                 </ul>
//             }
//             {equipeTirer.length > 0 &&
//                 <>
//                     <h1 className='text-center text-2xl'>Les équipes participantes</h1>
//                     <ul>
//                         {equipeTirer.map((e, i) => (
//                             <li key={i}>{equipeSelectionner[e].nom_equipe}</li>
//                         ))}
//                     </ul>
//                 </>
//             }

//         </div>
//     )
// }



// import axios from 'axios'
// import React, { useEffect, useState } from 'react'

// export default function Tirage() {
//     const [equipeSelectionner, setEquipeSelectionner] = useState([])
//     const [equipeTirer, setEquipeTirer] = useState([]) // état pour les équipes tirées
//     const [erreur, setErreur] = useState('')
//     const [loading, setLoading] = useState(true)
//     const [tirageFait, setTirageFait] = useState(false)
//     const [listEquipe, setListEquipe] = useState([])
//     useEffect(() => {
//         axios.get('http://localhost:5000/equipesApresTirage')
//             .then(res => setListEquipe(res.data))
//     }, [])

//     useEffect(() => {
//         axios.get('http://localhost:5000/equipesAvantTirages')
//             .then(res => {
//                 setEquipeSelectionner(res.data)
//                 setLoading(false)
//             })
//             .catch(err => {
//                 setErreur(err.response?.data || 'Erreur de chargement')
//                 setLoading(false)
//             })
//     }, [])

//     // Fonction de tirage qui utilise les données réelles
//     const effectuerTirage = () => {
//         if (equipeSelectionner.length === 0 || tirageFait) return

//         const equipesTirees = []
//         const equipesDisponibles = [...equipeSelectionner] // Copie du tableau

//         const nombreATirer = 12

//         while (equipesTirees.length < nombreATirer && equipesDisponibles.length > 0) {
//             const indexAleatoire = Math.floor(Math.random() * equipesDisponibles.length)
//             const equipeTiree = equipesDisponibles.splice(indexAleatoire, 1)[0] // Retire et récupère l'équipe
//             equipesTirees.push(equipeTiree)
//         }

//         setEquipeTirer(equipesTirees)
//         setTirageFait(true)
//         sauvegarderTirage(equipesTirees)

//     }

//     const sauvegarderTirage = (equipesTirees) => {
//         axios.put('http://localhost:5000/equipesTirees', { equipesTirees: equipesTirees })
//             .then(res => console.log(res.data))
//             .catch(err => alert(err.response?.data))
//     }

//     // Appeler le tirage quand les données sont chargées

//     // useEffect(() => {
//     //     if (equipeSelectionner.length > 0) {
//     //         effectuerTirage()
//     //     }
//     // }, [equipeSelectionner])

//     function tirer() {
//         effectuerTirage() 
//     }

//     if (loading) {
//         return (
//             <div className="min-h-screen pt-[150px] bg-gradient-to-r from-[#030c01] via-[#031a0f] to-[#062513] flex justify-center items-center">
//                 <p className="text-white">Chargement...</p>
//             </div>
//         )
//     }



//     return (
//         <div className="min-h-screen pt-[150px] bg-gradient-to-r from-[#030c01] via-[#031a0f] to-[#062513] drop-shadow-[0_0_0px_rgba(0,255,100,0.4)] space-y-12 text-white">
//             <h1 className='text-center text-2xl font-bold'>
//                 Tirage au sort pour les équipes qui vont participer à la phase de classement général
//             </h1>

//             <div className='text-center'>
//                 <h2 className='text-xl font-semibold mb-4'>Liste de toutes les équipes disponibles</h2>
//                 {erreur !== '' ? (
//                     <p className='text-red-400'>{erreur}</p>
//                 ) : (
//                     <ul className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mx-auto max-w-6xl'>
//                         {equipeSelectionner.map((equipe, index) => (
//                             <li
//                                 className='text-center p-3 bg-green-900 rounded-lg border border-green-600'
//                                 key={equipe.id || index} 
//                             >
//                                 {equipe.nom_equipe}
//                             </li>
//                         ))}
//                     </ul>
//                 )}
//             </div>

//             {/*Affichage des équipes tirées */}
//             {/* {equipeTirer.length > 0 && (
//                 <div className='text-center'>
//                     <h1 className='text-2xl font-bold mb-6'>
//                         Les {equipeTirer.length} équipes sélectionnées pour la compétition
//                     </h1>
//                     <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mx-auto max-w-4xl'>
//                         {equipeTirer.map((equipe, index) => (
//                             <div
//                                 key={equipe.id || index}
//                                 className='p-4 bg-green-800 rounded-lg border-2 border-green-500 transform hover:scale-105 transition-transform duration-200'
//                             >
//                                 <h3 className='font-bold text-lg'>{index + 1}. {equipe.nom_equipe}</h3>
//                                 <p className='text-sm text-green-200'>Équipe sélectionnée</p>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             )} */}

//             {listEquipe.length > 0 &&
//                 <div className='text-center'>
//                     <h1 className='text-2xl font-bold mb-6'>
//                         Les {listEquipe.length} équipes sélectionnées pour la compétition
//                     </h1>
//                     <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mx-auto max-w-4xl'>
//                         {listEquipe.map((equipe, index) => (
//                             <div
//                                 key={equipe.id || index}
//                                 className='p-4 bg-green-800 rounded-lg border-2 border-green-500 transform hover:scale-105 transition-transform duration-200'
//                             >
//                                 <h3 className='font-bold text-lg'>{index + 1}. {equipe.nom_equipe}</h3>
//                                 <p className='text-sm text-green-200'>Équipe sélectionnée</p>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             }

//             <button onClick={() => tirer()}>Tirer</button>
//         </div>
//     )
// }

export default function Tirage() {

    const [teams, setTeams] = useState([])
    useEffect(() => {
        axios.get('http://localhost:5000/getAllTeams')
            .then(res => setTeams(res.data))
    }, [])

    const [seed, setSeed] = useState(false)
    const seedExplained = () => {
        setSeed(!seed)
    }
    console.log(seed)
    return (
        <>
            {/* EXPLICATION SEED */}
            {seed &&
                <div className='w-screen h-screen py-5 flex justify-center my-7 items-center bg-black/45 fixed top-0 left-0 right-0 z-200'>
                    <div className="w-[90%] laptop:h-auto h-screen p-6 max-w-2xl overflow-y-auto mx-auto bg-white rounded-2xl shadow-md border border-gray-200">
                        <FaWindowClose onClick={seedExplained} className='w-5 h-5 cursor-pointer text-red-600'/>
                        <h2 className="text-xl font-bold mb-4 text-gray-800">Qu’est-ce que le Seed ?</h2>

                        <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                            Le <strong>seed</strong> (ou tête de série) est un numéro attribué automatiquement à chaque
                            équipe lors du tirage. Il permet de répartir les équipes de manière équilibrée dans
                            <strong> quatre pots</strong>, afin d’assurer un tirage <strong>juste</strong> et
                            <strong> transparent</strong>.
                        </p>

                        <h3 className=" text-lg font-semibold mt-4 mb-2 text-gray-800">À quoi sert le seed ?</h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
                            <li className='text-sm'>Équilibrer le niveau global du tournoi.</li>
                            <li className='text-sm'>Éviter que des équipes fortes ou faibles se regroupent entre elles.</li>
                            <li className='text-sm'>Garantir que chaque équipe joue <strong>3 matchs</strong> contre des adversaires provenant de trois pots différents.</li>
                        </ul>

                        <h3 className="text-lg font-semibold mt-4 mb-2 text-gray-800">Exemple</h3>
                        <p className="text-gray-700 mb-2 text-sm">
                            - <strong>Seed 1</strong> : Pot 1<br />
                            - <strong>Seed 2</strong> : Pot 2<br />
                            - <strong>Seed 3</strong> : Pot 3<br />
                            - <strong>Seed 4</strong> : Pot 4
                        </p>

                        <p className="text-gray-700 leading-relaxed text-sm">
                            Chaque équipe affronte ainsi trois adversaires provenant chacun d’un pot différent,
                            assurant un déroulement <strong>équitable</strong> et conforme aux standards des
                            compétitions professionnelles.
                        </p>
                    </div>
                </div>
            }
            <div className="min-h-screen pt-[150px] bg-gradient-to-r from-[#010c06] via-[#031a0f] to-[#062513] drop-shadow-[0_0_0px_rgba(0,255,100,0.4)]">


                {/* TITRE */}
                <motion.div
                    initial={{ opacity: 0, y: -40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl  mx-auto mb-12 p-8 bg-gradient-to-r from-gray-300 via-white to-gray-300 rounded-3xl shadow-2xl relative overflow-hidden"
                >
                    <motion.div
                        className="absolute -top-10 -left-10 w-40 h-40 bg-lime-700 rounded-full opacity-20 animate-pulse-slow"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1.2 }}
                        transition={{ repeat: Infinity, duration: 6, repeatType: "mirror" }}
                    />
                    <motion.div
                        className="absolute -bottom-10 -right-10 w-56 h-56 bg-green-900 rounded-full opacity-20 animate-pulse-slow"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1.1 }}
                        transition={{ repeat: Infinity, duration: 8, repeatType: "mirror" }}
                    />

                    <motion.h2
                        initial={{ opacity: 0, y: -20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl md:text-4xl font-extrabold text-gray-500 mb-4 drop-shadow-lg  text-center"
                    >
                        Bienvenue dans la page de tirage !
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="text-black text-sm md:text-base text-center leading-relaxed"
                    >
                        Retrouvez ici les résultats du tirage pour voir les adversaires respectifs pour chaque equipe qui participeront dans ce tournoi !
                    </motion.p>

                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "60%" }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="h-1 bg-white/50 rounded-full mt-6 mx-auto"
                    />
                </motion.div>
                <p onClick={seedExplained} className='m-3 text-green-700 font-semibold underline cursor-pointer w-[170px] text-center'>Le seed c'est quoi?</p>
                {
                    teams.length > 0 ?
                        // <table>
                        //     <head>
                        //         <th>Equipes</th>
                        //         <th>Adversaires</th>
                        //     </head>
                        //     <body>
                        //         {teams.map((t, i) => (
                        //             <tr key={i}>
                        //                 <td>{t.nom_equipe}</td>
                        //                 <td>{t.adversaires}</td>
                        //             </tr>
                        //         ))}
                        //     </body>
                        // </table>
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            className="bg-gray-900/50 backdrop-blur-lg rounded-2xl border border-gray-700/50 shadow-2xl overflow-hidden mb-8"
                        >
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    {/* En-tête du tableau */}
                                    <thead>
                                        <tr className="border-b border-gray-700/50">
                                            <th className="py-6 px-6 text-center">
                                                <motion.div
                                                    whileHover={{ scale: 1.02 }}
                                                    className="flex items-center justify-center space-x-2"
                                                >
                                                    <div className="w-2 h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full" />
                                                    <span className="text-lg font-semibold text-white">Équipes</span>
                                                </motion.div>
                                            </th>
                                            <th className="py-6 px-6 text-center">
                                                <motion.div
                                                    whileHover={{ scale: 1.02 }}
                                                    className="flex items-center justify-center space-x-2"
                                                >
                                                    <div className="w-2 h-6 bg-gradient-to-b from-green-500 to-cyan-500 rounded-full" />
                                                    <span className="text-lg font-semibold text-white">Adversaires</span>
                                                </motion.div>
                                            </th>
                                            <th className="py-6 px-6 text-center">
                                                <motion.div
                                                    whileHover={{ scale: 1.02 }}
                                                    className="flex items-center justify-center space-x-2"
                                                >
                                                    <div className="w-2 h-6 bg-gradient-to-b from-green-500 to-cyan-500 rounded-full" />
                                                    <span className="text-lg font-semibold text-white">Seeds</span>
                                                </motion.div>
                                            </th>
                                        </tr>
                                    </thead>

                                    {/* Corps du tableau */}
                                    <tbody>
                                        {teams.map((team, index) => (
                                            <motion.tr
                                                key={team.id || index}
                                                whileHover={{
                                                    scale: 1.01,
                                                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                                                }}
                                                className="border-b border-gray-800/30 transition-colors duration-200"
                                            >
                                                {/* Colonne Équipe */}
                                                <td className="py-5 px-6">
                                                    <motion.div
                                                        whileHover={{ x: 5 }}
                                                        className="flex items-center space-x-3 justify-center"
                                                    >
                                                        <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full" />
                                                        <span className="text-white font-medium text-lg">
                                                            {team.nom_equipe}
                                                        </span>
                                                    </motion.div>
                                                </td>

                                                {/* Colonne Adversaires */}
                                                <td className="py-5 px-2">
                                                    <div className="flex text-center justify-center">
                                                        <motion.span
                                                            key={index}
                                                            initial="initial"
                                                            animate="animate"
                                                            whileHover="hover"
                                                            className="px-4 py-2 bg-gradient-to-r whitespace-nowrap from-gray-800 to-gray-700 
                                     border border-gray-600 rounded-full text-sm font-medium 
                                     text-gray-200 shadow-lg cursor-pointer"
                                                        >
                                                            {team.adversaires}
                                                        </motion.span>

                                                    </div>
                                                </td>

                                                {/* Colonne des seeds */}
                                                <td className="py-5 px-6">
                                                    <div className="flex justify-center">
                                                        <motion.span
                                                            key={index}
                                                            initial="initial"
                                                            animate="animate"
                                                            whileHover="hover"
                                                            className="px-4 py-2 bg-gradient-to-r from-gray-800 to-gray-700 
                                     border border-gray-600 rounded-full text-sm font-medium 
                                     text-gray-200 shadow-lg cursor-pointer"
                                                        >
                                                            {team.seed}
                                                        </motion.span>

                                                    </div>
                                                </td>
                                            </motion.tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                        </motion.div>
                        :
                        <p>Le tirage n'est pas encore fait</p>
                }
                <Footer />
            </div>
        </>
    );

}
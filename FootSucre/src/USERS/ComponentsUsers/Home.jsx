import { useEffect, useState } from "react"
import { ArrowRightIcon } from '@heroicons/react/20/solid'
import { StatEquip, Entete } from "./Phases/Classement"
import { ScoreResultat } from "./Resultats"
import axios from "axios"
import ScrollToTopButton from "./Autres/ScrollToTopButton"
import Footer from "./Autres/Footer"
import { useNavigate } from 'react-router-dom'
import { motion } from "framer-motion"

export default function Home() {
    const [bestRank, setBastRank] = useState([])
    const [result, setresult] = useState([])
    const [tournois, setTournois] = useState([])
    const [match, setMatch] = useState([])
    const [phase, setPhase] = useState()
    const navigate = useNavigate()

    useEffect(() => {
        axios.get('http://localhost:5000/matchCree')
            .then(res => setMatch(res.data))
    }, [])

    useEffect(() => {
        try {
            axios.get('http://localhost:5000/getBestClassement')
                .then(res => setBastRank(res.data))
        } catch (error) { console.log(error) }
        try {
            axios.get('http://localhost:5000/results')
                .then(res => setresult(res.data))
        } catch (error) { console.log(error) }
        try {
            axios.get('http://localhost:5000/getTournois')
                .then(res => setTournois(res.data))
        } catch (error) { console.log(error) }
        try {
            axios.get('http://localhost:5000/getPhaseTournois')
                .then(res => setPhase(res.data))
        } catch (error) { console.log(error) }
    }, [])

    let lastResult = null
    if (result.length > 0) {
        lastResult = result.slice(-5)
    }

    const voirMatchs = () => {
        navigate('/calendrier')
    }

    return (
        <div className="w-full font-sans text-gray-800">

            {/* HEADER animé */}
            <header className="relative h-[750px] overflow-hidden font-sans">
                <motion.img
                    src="Hero.jpg"
                    alt="Header Background"
                    className="absolute inset-0 w-full h-full object-cover brightness-75"
                    initial={{ scale: 1.2 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 25, repeat: Infinity, repeatType: "reverse" }}
                />

                <div className="relative z-10 flex flex-col justify-center items-center h-full text-center px-6">
                    <motion.h1
                        className="text-5xl md:text-7xl font-extrabold text-white drop-shadow-xl"
                    >
                        ISPM <span className="bg-gradient-to-r from-orange-300 to-orange-700 bg-clip-text text-transparent">Clash</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 1 }}
                        className="mt-6 text-lg md:text-2xl text-gray-200 max-w-2xl"
                    >
                        Suivez les <span className="font-semibold text-lime-400">matchs</span>, les <span className="font-semibold text-lime-400">résultats</span> et les <span className="font-semibold text-lime-400">équipes</span> de l’ISPM ⚽
                    </motion.p>

                    <motion.button
                        whileHover={{ scale: 1.1, boxShadow: "0 0 25px #84cc16" }}
                        whileTap={{ scale: 0.95 }}
                        onClick={voirMatchs}
                        className="mt-10 px-10 py-4 rounded-full text-lg font-bold text-black
                            bg-gradient-to-r from-lime-400 via-green-500 to-lime-600 shadow-xl hover:shadow-2xl transition-all"
                    >
                        Voir les matchs <ArrowRightIcon className="w-6 h-6 inline ml-2" />
                    </motion.button>
                </div>
            </header>

            {/* CLASSEMENT */}
            {(tournois.length > 0 && phase === 'classement' && bestRank.length > 3) &&
                (<section className="relative py-28 overflow-hidden">
                    <motion.h2
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative text-5xl md:text-6xl font-extrabold text-center mb-16 text-gray-900"
                    >
                        🏆 Classement Général
                    </motion.h2>

                    <div className="relative max-w-6xl mx-auto bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden z-20">
                        <table className="w-full text-sm md:text-base text-gray-800">
                            <Entete />
                            <tbody>
                                {bestRank.map((rank, i) => (
                                    <StatEquip
                                        key={i}
                                        rang={i + 1}
                                        equip={rank.nom_equipe}
                                        played={rank.match_joue}
                                        win={rank.gagne}
                                        lose={rank.defaite}
                                        draw={rank.draw}
                                        goalFor={rank.but_pour}
                                        goalContre={rank.but_contre}
                                        goalAverage={rank.diff}
                                        Point={rank.points}
                                    />
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>)
            }

            {/* PROCHAIN MATCH */}
            {match.length > 0 &&
                match.map((match, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 50, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.8, delay: index * 0.2 }}
                        className="mt-10 flex flex-col justify-center items-center w-full laptop:w-1/2 h-[150px] mx-auto rounded-xl bg-gray-600 shadow-lg"
                    >
                        <h1 className="text-[15px] laptop:text-2xl font-semibold mb-5 underline text-white">Prochain match</h1>
                        <div className="flex gap-10 justify-center items-center rounded py-1 bg-gray-900 px-4 text-white">
                            <div className="font-bold text-sm">{match.date_match.split('T')[0]}</div>
                            <div className="font-bold  text-sm laptop:text-lg">{match.equipe1}</div>
                            <div>VS</div>
                            <div className="font-bold text-sm laptop:text-lg">{match.equipe2}</div>
                        </div>
                    </motion.div>))
            }

            {/* DERNIERS RESULTATS */}
            {result.length > 0 && lastResult &&
                <section className="py-10 mt-10 bg-gray-100 relative overflow-x-auto overflow-y-hidden">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold text-center mb-8"
                    >
                        Derniers Résultats
                    </motion.h2>
                    <table className="w-full border shadow-lg rounded-lg overflow-hidden">
                        <thead className="bg-blue-950 text-white">
                            <tr>
                                <th className="text-sm py-2 tablet:text-lg">Phase</th>
                                <th className="text-sm py-2 tablet:text-lg">Date</th>
                                <th className="text-sm py-2 tablet:text-lg">Equipe1</th>
                                <th className="text-sm py-2 tablet:text-lg">Scores</th>
                                <th className="text-sm py-2 tablet:text-lg">Equipe2</th>
                            </tr>
                        </thead>
                        <tbody>
                            {lastResult.map((v, i) => (
                                <ScoreResultat
                                    className={`${i % 2 === 0 ? 'bg-gray-200' : 'bg-gray-300'} my-1 border-b`}
                                    key={i}
                                    phase={v.phases.toUpperCase()}
                                    date={v.date_match.split('T')[0]}
                                    equipe1={v.equipe1}
                                    equipe2={v.equipe2}
                                    scoreEquipe1={v.score1}
                                    scoreEquipe2={v.score2}
                                    buteurs={v.buteur} />
                            ))}
                        </tbody>
                    </table>
                </section>
            }

            <ScrollToTopButton />
            <Footer />
        </div>
    )
}

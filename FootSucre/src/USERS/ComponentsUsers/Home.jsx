import { useEffect, useState } from "react"
import { ArrowRightIcon, } from '@heroicons/react/20/solid'
import { StatEquip, Entete } from "./Phases/Classement"
import { ScoreResultat } from "./Resultats"
import axios from "axios"
import ScrollToTopButton from "./Autres/ScrollToTopButton"
import Footer from "./Autres/Footer"
import { useNavigate } from 'react-router-dom'
export default function Home() {

    const [bestRank, setBastRank] = useState([])
    const [result, setresult] = useState([])
    const [tournois, setTournois] = useState([])
    const [match, setMatch] = useState([])
    useEffect(() => {
        axios.get('http://localhost:5000/matchCree')
            .then(res => setMatch(res.data))
    }, [])

    useEffect(() => {
        try {
            axios.get('http://localhost:5000/getBestClassement')
                .then(res => setBastRank(res.data))
        } catch (error) {
            console.log(error)
        }
        try {
            axios.get('http://localhost:5000/results')
                .then(res => setresult(res.data))
        } catch (error) {
            console.log(error)
        }
        try {
            axios.get('http://localhost:5000/getTournois')
                .then(res => setTournois(res.data))
        } catch (error) {
            console.log(error)
        }
    }, [])

    let lastResult = null
    if (result.length > 0) {
        lastResult = result.slice(-5)
    }
    console.log(lastResult)
    const [phase, setPhase] = useState()
    useEffect(() => {
        try {
            axios.get('http://localhost:5000/getPhaseTournois')
                .then(res => setPhase(res.data))
        } catch (error) {
            console.log(error)
        }
    }, [])
    const navigate = useNavigate()
    const voirMatchs = () => {
        navigate('/calendrier')
    }

    return (
        <>
            <div className=" mb-8 w-full h-[50vh] tablet:[70vh] laptop:h-[90vh] gap-2 bg-cover bg-center flex flex-col justify-center items-center bg-[url('Hero.jpg')]">
                <h1 className="text-3xl tablet:text-4xl laptop:text-5xl font-bold nom">ISPM <span className="text-[#f3a329]">Clash</span></h1>
                <p className="text-sm tablet:text-lg laptop:text-xl text-center bg-black/80 px-2">Suivez les resultats, les équipes et ne manquez aucune action</p>
                <button onClick={voirMatchs} className="text-sm tablet:text-lg flex gap-2 bg-green-800 hover:bg-green-700 rounded mt-4 px-3 py-1 justify-center items-center font-semibold">Voir les matchs <ArrowRightIcon className="w-6 h-6" /></button>
            </div>
            <div className='block laptop2:flex my-14'>
                <div className='mb-4 bg-white w-full polygon'>
                    <div className='flex flex-col justify-center items-center w-full h-full py-10'>
                        <img src="logo_transparent.png" alt="Logo ISPM" className='w-[100px] h-[80px] laptop:w-[160px] laptop:h-[130px] logo rounded-full' />
                        <p className='text-[20px] laptop:text-[25px] text-gray-600 font-sans font-bold '>Bienvenue dans <span className="font-bold">ISPM </span><span className='font-sans font-bold text-orange-500'>Clash</span></p>
                        <p className='text-black text-sm laptop:text-lg font-semibold font-mono text-center w-[70%]'><span className="font-bold">ISPM </span><span className='font-sans font-bold text-orange-500'>Clash</span>, une application de match de football de l'<span className="text-green-800 font-semibold">ISPM</span> ! Suivez les résultats, les équipes et ne manquez aucune action sur les compétitions</p>
                    </div>
                </div>
            </div>
            {(tournois.length > 0) ?
                <>
                    {(phase === 'classement' && bestRank.length > 3) &&
                        (<div className="mt-14 mb-7 bestEquip overflow-x-auto ">
                            <p className="laptop:w-[600px] w-auto text-[15px] mx-auto bg-radial-title text-center mb-8 text-gray-900 laptop:text-[19px] font-sans font-semibold bg-white/55">Les trois premières équipes du classement</p>
                            <div className="laptop:mx-[10px] pb-5 min-w-[400px]">
                                <table className="laptop:mx-auto">
                                    <Entete />
                                    <div>
                                        {bestRank.map((rank, i) => (
                                            <StatEquip key={i} rang={i + 1} equip={rank.nom_equipe} played={rank.match_joue} win={rank.gagne} lose={rank.defaite} draw={rank.draw} goalFor={rank.but_pour} goalContre={rank.but_contre} goalAverage={rank.diff} Point={rank.points} />
                                        ))}
                                    </div>
                                </table>
                            </div>
                        </div>)}
                    {match.length > 0 &&
                        match.map((match, index) => (
                            <div key={index} className="mt-10 flex flex-col justify-center items-center w-full laptop:w-1/2 h-[150px] mx-auto laptop:rounded-xl bg-gray-600">
                                <h1 className="text-[15px] laptop:text-2xl font-semibold mb-5 underline">Prochain match</h1>
                                <div className="flex gap-10 justify-center items-center rounded py-1 bg-gray-900 px-4">
                                    <div className="font-bold text-sm">{match.date_match.split('T')[0]}</div>
                                    <div className="font-bold  text-sm laptop:text-lg">{match.equipe1}</div>
                                    <div>VS</div>
                                    <div className="font-bold text-sm laptop:text-lg">{match.equipe2}</div>
                                </div>
                            </div>))
                    }
                    {result.length > 0 &&
                        <>
                            <div className="my-12">
                                <p className="laptop:w-[600px] w-auto text-[15px] mx-auto text-center mb-5 text-white laptop:text-2xl font-sans font-semibold underline">Precedent(s) match(s)</p>
                                <table className="w-full border">
                                    <thead className="bg-blue-950">
                                        <th className="text-sm py-2 tablet:text-lg">Phase</th>
                                        <th className="text-sm py-2 tablet:text-lg">Date</th>
                                        <th className="text-sm py-2 tablet:text-lg">Equipe1</th>
                                        <th className="text-sm py-2 tablet:text-lg">Scores</th>
                                        <th className="text-sm py-2 tablet:text-lg">Equipe2</th>
                                    </thead>
                                    <tbody>
                                        {lastResult.map((v, i) => (
                                            <ScoreResultat
                                                className={`${i % 2 === 0 ? 'bg-gray-500' : 'bg-gray-600'} my-1 border-b border-x-2`}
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
                            </div>
                        </>
                    }
                </> :
                <p className="text-sm text-center text-gray-800 bg-gray-500 p-4 rounded w-1/2 mx-auto tablet:text-xl tablet:mt-14 font-semibold font-sans">Pas encore de tournois en cours pour le moment. Nous vous suggerons de revenir plus tard</p>
            }
            <ScrollToTopButton />
            <Footer />
        </>
    )
}
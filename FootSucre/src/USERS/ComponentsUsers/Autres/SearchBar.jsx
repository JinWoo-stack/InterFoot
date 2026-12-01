import axios from "axios"
import { useEffect, useState } from "react"
import { MagnifyingGlassIcon, XCircleIcon, FaceFrownIcon } from '@heroicons/react/20/solid'

export default function SearchBar() {

    const [phase, setPhase] = useState()
    const [champion, setChampion] = useState([])
    const [bestScorer, setBestScorer] = useState([])
    useEffect(() => {
        try {
            axios.get('http://localhost:5000/getPhaseTournois')
                .then(res => setPhase(res.data))
        } catch (error) {
            console.log(error)
        }
        try {
            axios.get('http://localhost:5000/champions')
                .then(res => setChampion(res.data))
        } catch (error) {
            console.log(error)
        }
        try {
            axios.get('http://localhost:5000/getMeilleurButeur')
                .then(res => setBestScorer(res.data))
        } catch (error) {
            console.log(error)
        }
    }, [])
    //Informations sur le meilleur buteur:
    const infoBestScorer = []
    for (let i of bestScorer) {
        const existingScorer = infoBestScorer.find(s => s.nom_joueur === i.nom_joueur)
        if (existingScorer) {
            existingScorer.NombreDeBut++
        } else {
            infoBestScorer.push({ ...i, NombreDeBut: 1 })
        }
    }
    // Compter les nombres de titres attribué achaque équipe :
    const nombreDeTitre = {}
    for (let i = 0; i < champion.length; i++) {
        if (nombreDeTitre[champion[i]]) {
            nombreDeTitre[champion[i]]++
        } else {
            nombreDeTitre[champion[i]] = 1
        }
    }
    console.log(champion)

    const [nomEquipe, setNomEquipe] = useState('')
    const handleNomEquipe = (e) => {
        setNomEquipe(e.target.value)
        if (e.target.value.length >= min_char) {
            setShowSuggest(true)
        } else if (e.target.value.length === 0) {
            setShowSuggest(false)
        }
    }
    const [teamInfo, setTeamInfo] = useState({ matchsTerminer: [], matchsAVenir: [] })
    const [showInfoTeam, setShowInfoTeam] = useState(false)
    const min_char = 3
    const [equipe, setEquipe] = useState([])
    const [showSuggest, setShowSuggest] = useState(false)
    const suggest = equipe.filter((equipe) => equipe.nom_equipe.toLowerCase().includes(nomEquipe.toLowerCase()))
    useEffect(() => {
        try {
            axios.get('http://localhost:5000/searchSuggest')
                .then(res => setEquipe(res.data))
        } catch (error) {
            console.log(error)
        }
    }, [])
    let ekipa = []
    equipe.map(e => ekipa.push(e.nom_equipe))
    const [errorSearch, setErrorSearch] = useState(false)
    const [rank, setRank] = useState([])
    const searchTeam = (nomEquipe) => {
        if (nomEquipe === '' || suggest.length === 0 || !ekipa.includes(nomEquipe.toUpperCase())) {
            setShowInfoTeam(false)
            setErrorSearch(true)
            return
        } else {
            try {
                axios.get('http://localhost:5000/searchTeam', { params: { nomEquipe: nomEquipe.toUpperCase() } })
                    .then(res => setTeamInfo({
                        matchsTerminer: res.data.matchsTerminer,
                        matchsAVenir: res.data.matchsAVenir
                    }))
                axios.get('http://localhost:5000/teamRank', { params: { nomEquipe: nomEquipe.toUpperCase() } })
                    .then(res => setRank(res.data))
                setErrorSearch(false)
                setShowInfoTeam(true)
                setShowSuggest(false)
            } catch (error) {
                console.log(error)
            }
        }
    }

    return (
        <>
            <div className="relative flex gap-2 mx-auto laptop:mr-5 items-center justify-center w-[200px]">
                <input onBlur={() => setShowSuggest(false)} onFocus={() => setErrorSearch(false)}
                    className="px-3 py-1 text-[10px] tablet:text-sm text-gray-800 placeholder:text-gray-600 bg-white rounded-xl border-gray-500 border-[1px] w-[65%] tablet:w-full"
                    value={nomEquipe} onChange={handleNomEquipe} type="text" placeholder="Rechercher une équipe" />
                <MagnifyingGlassIcon onClick={() => searchTeam(nomEquipe)} className="cursor-pointer hover:scale-110 w-4 h-4 tablet:w-5 tablet:h-5" />
                {errorSearch &&
                    <p className="text-sm text-red-700 font-semibold absolute top-[25px] left-10">Equipe invalide</p>
                }
                <ul className=" absolute top-[30px] z-100 ">
                    {showSuggest &&
                        suggest.map((s, i) => (
                            <li key={i}
                                onMouseDown={() => { setNomEquipe(s.nom_equipe); searchTeam(s.nom_equipe); setShowSuggest(false); }}
                                className="cursor-pointer ml-2 text-gray-400 hover:text-black font-bold py-1 bg-black text-center w-28 border-b border-green-700 hover:bg-gray-400">
                                {s.nom_equipe}
                            </li>
                        ))
                    }
                </ul>
            </div>
            {showInfoTeam &&
                <div className="h-screen w-screen absolute z-20 top-0 left-0 right-0 flex items-center bg-black/40">
                    <div className="relative w-[90%] px-0 laptop:w-[500px] py-10 h-auto bg-black rounded-2xl mx-auto border-gray-500 border info-team">
                        <span onClick={() => setShowInfoTeam(false)} className="absolute top-1 right-1 cursor-pointer"><XCircleIcon className="w-6 h-6 text-white" /></span>
                        <h1 className="text-2xl text-center font-bold ">{nomEquipe.toUpperCase()}</h1>
                        {nombreDeTitre[nomEquipe] &&
                            <p className="my-5 text-xl font-bold text-green-800 text-center">Champion : {nombreDeTitre[nomEquipe]} fois</p>
                        }
                        {(teamInfo.matchsTerminer.length === 0 && teamInfo.matchsAVenir.length === 0) &&
                            <div className="flex flex-col justify-center items-center gap-4">
                                <FaceFrownIcon className="w-10 h-10 text-green-800" />
                                <p className="text-sm font-mono font-semibold  text-center">Pas d'information à afficher pour le moment</p>
                            </div>}
                        {(phase === 'classement' && rank.length > 0) &&
                            <>
                                <h2 className="text-green-900 text-lg font-sans font-bold text-center">Classement actuel:</h2>
                                <table className="w-[90%] mx-auto border-separate border-spacing-0 mt-4">
                                    <>
                                        <thead className=" text-sm laptop:text-[16px] px-2">
                                            <th className=" text-center font-bold ">#</th>
                                            <th className=" w-[200px] text-left font-bold">Equipe</th>
                                            <th className=" text-center font-bold">MJ</th>
                                            <th className=" text-center font-bold">Diff.</th>
                                            <th className=" text-center font-bold">PTS</th>
                                        </thead>
                                        <tbody>
                                            {rank.map((stat, i) => (
                                                <tr key={i} className=' my-1 text-sm laptop:text-[16px] px-2 bg-gray-700'>
                                                    <td className="rounded-tl-lg rounded-bl-lg text-center py-[5px]">{stat.rang}</td>
                                                    <td className=" w-[200px] py-[5px] font-semibold">{stat.nom_equipe}</td>
                                                    <td className=" text-center text-gray-400 font-semibold  py-[5px] ">{stat.match_joue}</td>
                                                    <td className=" text-center text-gray-400 font-semibold  py-[5px]">{stat.diff}</td>
                                                    <td className="rounded-tr-lg rounded-br-lg text-center text-gray-400 font-semibold  py-[5px]">{stat.points}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </>
                                </table>
                            </>
                        }
                        {teamInfo.matchsTerminer.length ?
                            <div className="my-5 px-1 laptop:px-0">
                                <h2 className="text-green-900 text-lg font-sans font-bold text-center">Dernière rencontre:</h2>
                                <table className=" w-[90%] mx-auto laptop:w-[80%] tablet:mx-auto mt-4 border-separate border-spacing-0">
                                    <thead className="">
                                        <th className="text-[11px] tablet:text-sm laptop:text-lg font-semibold">Date</th>
                                        <th className="text-[11px] tablet:text-sm laptop:text-lg font-semibold">Equipe A</th>
                                        <th className="text-[11px] tablet:text-sm laptop:text-lg font-semibold">Scores</th>
                                        <th className="text-[11px] tablet:text-sm laptop:text-lg font-semibold">Equipe B</th>
                                    </thead>
                                    <tbody>
                                        {teamInfo.matchsTerminer.map((match, index) => (
                                            <>
                                                <tr key={index} className=" bg-gray-700 ">
                                                    <td className="rounded-tl-lg rounded-bl-lg py-1 text-center text-sm laptop:text-lg text-gray-950 font-semibold">{match.date_match.split('T')[0]}</td>
                                                    <td className="py-1 text-center text-sm laptop:text-lg">{match.equipe1}</td>
                                                    <td className="py-1 flex justify-center gap-2">
                                                        <p className="text-sm laptop:text-lg">{match.scrore_equipe1}</p>
                                                        <p className="text-sm laptop:text-lg">-</p>
                                                        <p className="text-sm laptop:text-lg">{match.scrore_equipe2}</p>
                                                    </td>
                                                    <td className="rounded-tr-lg rounded-br-lg py-1 text-center text-sm laptop:text-lg">{match.equipe2}</td>
                                                </tr>
                                                <tr className="h-1"></tr>
                                            </>
                                        ))
                                        }
                                    </tbody>
                                </table>
                            </div>
                            : ''}
                        {teamInfo.matchsAVenir.length ?
                            <>
                                <h2 className="text-green-900 text-lg font-sans font-bold text-center">Prochaine rencontre:</h2>
                                <table className="border-separate border-spacing-0 w-[80%] mx-auto border-y border-black mt-4">
                                    <thead className="">
                                        <th className="text-[11px] tablet:text-sm laptop:text-lg">Date</th>
                                        <th className="text-[11px] tablet:text-sm laptop:text-lg">Equipe A</th>
                                        <th className="text-[11px] tablet:text-sm laptop:text-lg">Equipe B</th>
                                    </thead>
                                    <tbody>
                                        {teamInfo.matchsAVenir.map((match, index) => (
                                            <tr key={index} className="bg-gray-700 border-y border-black">
                                                <td className="rounded-tl-lg rounded-bl-lg py-1 text-center text-sm laptop:text-lg text-gray-950 font-semibold">{match.date_match.split('T')[0]}</td>
                                                <td className="py-1 text-center text-sm laptop:text-lg">{match.equipe1}</td>
                                                <td className="rounded-tr-lg rounded-br-lg py-1 text-center text-sm laptop:text-lg">{match.equipe2}</td>
                                            </tr>
                                        ))
                                        }
                                    </tbody>
                                </table>
                            </>
                            : ''}
                        {infoBestScorer.length > 0 &&
                            <>
                                <hr />
                                {infoBestScorer.length > 1 ?
                                    <h1 className="text-center font-bold text-green-800 mt-5 mb-5">Les meilleurs buteurs actuel :</h1>
                                    :
                                    <h1 className="text-center font-bold text-green-800 mt-5 mb-5">Le meilleur buteur actuel :</h1>

                                }
                            </>
                        }
                        {infoBestScorer.map((b, i) => (
                            <p className="text-white text-justify ml-12" hidden={i <= 2 ? "" : "hidden"} key={i}><span className="font-semibold">{b.nom_joueur}</span> ({b.equipe}) : {b.NombreDeBut}</p>
                        ))}
                    </div>
                </div>}
        </>
    )
}
